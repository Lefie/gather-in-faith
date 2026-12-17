// Seed demo data: 3 clubs, a chaplain account for each, and several events per club.
//
// Usage (from backend/):  npm run seed
//
// Reads MG_URI from backend/.env. Chaplain accounts share one password, taken from
// SEED_PASSWORD in backend/.env; if it isn't set, a random one is generated and
// appended to backend/.env (which is gitignored), so it never lands in git.
//
// Safe to run more than once: clubs are matched by name, chaplains by email and
// events by name + club, so existing records are left alone instead of duplicated.

import { randomBytes } from 'crypto';
import { appendFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import * as dotenv from 'dotenv';
import mongoose from 'mongoose';
import '../models/dbs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env');
dotenv.config({ path: envPath });

if (!process.env.MG_URI) {
    console.error('MG_URI is not set in backend/.env');
    process.exit(1);
}

let password = process.env.SEED_PASSWORD;
if (!password) {
    password = randomBytes(9).toString('base64url'); // 12 characters
    appendFileSync(envPath, `\n# Password for the seeded chaplain accounts (npm run seed)\nSEED_PASSWORD=${password}\n`);
    console.log('Generated SEED_PASSWORD and saved it to backend/.env');
}

const Club = mongoose.model('Club');
const User = mongoose.model('User');
const Evt = mongoose.model('Event');

// Times are New York winter time (EST, UTC-5).
const at = (date, time) => new Date(`${date}T${time}:00-05:00`);

const data = [
    {
        club: {
            clubName: 'Washington Square Fellowship',
            clubDescription: 'A welcoming community for undergraduates to study the Bible, pray together and build friendships across campus.',
            clubDenomination: 'Non-denominational',
            clubAudience: 'undergraduate',
        },
        chaplain: { fullname: 'Grace Thompson', email: 'grace.thompson@gatherinfaith.example.com' },
        events: [
            ['Welcome Back Worship Night', 'Kick off the spring semester with worship, a short message and snacks.', '2027-01-22', '19:00', '21:00'],
            ['Weekly Bible Study: Gospel of John', 'Small-group study working through the Gospel of John. All levels welcome.', '2027-01-27', '18:30', '20:00'],
            ['Care Package Night', 'Assemble care packages for students during midterms. Supplies provided.', '2027-02-18', '19:00', '21:00'],
            ['Spring Retreat Info Session', 'Learn about the spring retreat upstate: schedule, costs and scholarships.', '2027-03-03', '18:00', '19:00'],
        ],
    },
    {
        club: {
            clubName: 'Graduate Christian Forum',
            clubDescription: 'Conversations on faith, vocation and research for graduate and professional students.',
            clubDenomination: 'Ecumenical',
            clubAudience: 'graduate',
        },
        chaplain: { fullname: 'Daniel Okafor', email: 'daniel.okafor@gatherinfaith.example.com' },
        events: [
            ['Faith & Research Dinner', 'Dinner and discussion on integrating faith with academic work.', '2027-01-29', '18:30', '20:30'],
            ['Panel: Faith in the Workplace', 'Alumni share how faith shapes their careers in tech, law and medicine.', '2027-02-11', '19:00', '20:30'],
            ['Lenten Reflection Evening', 'A quiet evening of scripture, reflection and prayer at the start of Lent.', '2027-02-10', '19:30', '21:00'],
            ['Thesis Writing Prayer Breakfast', 'Coffee, breakfast and prayer for students in the thick of writing.', '2027-03-12', '08:00', '09:30'],
        ],
    },
    {
        club: {
            clubName: 'Village Catholic Community',
            clubDescription: 'Mass, service and fellowship for undergraduate and graduate students.',
            clubDenomination: 'Catholic',
            clubAudience: 'undergrads and grads',
        },
        chaplain: { fullname: 'Maria Santos', email: 'maria.santos@gatherinfaith.example.com' },
        events: [
            ['Sunday Student Mass & Brunch', 'Student Mass followed by brunch together.', '2027-01-24', '11:00', '13:00'],
            ['Soup Kitchen Volunteering', 'Serve lunch with a local soup kitchen. Meet in the lobby 15 minutes early.', '2027-02-06', '10:00', '13:00'],
            ['Ash Wednesday Service', 'Ash Wednesday prayer service with distribution of ashes.', '2027-02-10', '12:00', '13:00'],
            ['Taizé Prayer Night', 'Candlelit evening of meditative Taizé songs and silence.', '2027-03-05', '20:00', '21:00'],
        ],
    },
];

const counts = { clubs: 0, chaplains: 0, events: 0, existing: 0 };

try {
    await mongoose.connect(process.env.MG_URI);

    for (const { club, chaplain, events } of data) {
        let clubDoc = await Club.findOne({ clubName: club.clubName });
        if (!clubDoc) { clubDoc = await Club.create(club); counts.clubs++; } else counts.existing++;

        if (!(await User.findOne({ email: chaplain.email }))) {
            // The User model's pre-save hook hashes the password.
            await User.create({ ...chaplain, userType: 'chaplain', password, club: clubDoc._id });
            counts.chaplains++;
        } else counts.existing++;

        for (const [eventName, eventDescription, date, start, end] of events) {
            if (await Evt.findOne({ eventName, club: clubDoc._id })) { counts.existing++; continue; }
            await Evt.create({
                eventName,
                eventDescription,
                startTime: at(date, start),
                endTime: at(date, end),
                contactName: chaplain.fullname,
                contactEmail: chaplain.email,
                club: clubDoc._id,
            });
            counts.events++;
        }
    }

    console.log(`Created ${counts.clubs} clubs, ${counts.chaplains} chaplains, ${counts.events} events (${counts.existing} already existed).`);
    console.log('Chaplain logins (password is SEED_PASSWORD in backend/.env):');
    for (const { chaplain, club } of data) console.log(`  ${chaplain.email}  →  ${club.clubName}`);
} catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
