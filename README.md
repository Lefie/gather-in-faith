
# Gather in Faith

## Overview
There is a decent amount of Christian students at NYU, and there are over 40 official and unofficial Christian clubs to serve these Christian students. The struggle comes when one Christian student wants to find out more about Christian events and activites on campus, but they have to follow every club on their instagram to know what events are happening. Another struggle comes when chaplains (leaders of Christian fellowships ) designed amazing flyers to post on instagram in hopes of more students to come to their events, but not many students show up because students simply are overwhelmed by the amount of instagram accounts they have to keep track of in order to know that an event is happening. So here is how Gather in Faith can help. 

Gather in Faith is a web app that serves as a centralized platform to manage and advertise Christian events and activities for the Christian community at NYU. Users can register as either a Christian club leader such as a chaplain/spiritual life advisor, or they can register as a Christian student. Once a club leader is logged in, the leader can register their Christain club and create events under their club. A leader can also choose students members to be the student leaders of their club. If a student is chosen, they can also help manage events. If a student is logged in, they can choose to be a member of a Christian club or skip this step. But they can view all the upcoming events from all Christian clubs and plan accordingly. 


## Data Model

The application will store Users based on their different roles (club leaders or students), Christian clubs, Events

* A user can have one Christian club 
* Each Christian club can have multiple users
* Each Christian club can have multiple events ( an event includes : event title ,date, time and contact info)


An Example user as a chaplain:

```javascript
{
  role: "Chaplain",
  username: {firstname: "Billy" , lastname: "Kim"},
  password : //hash,
  club: // a reference to Christian club object,
  canCreateEvent: true
}
```

An example of a Christian Club

```javascript
{
  club: "180 Fellowship",
  chaplain: //reference to user (via reference)
  studentLeader : //reference to user (via reference)
  studentMembers: [/*reference to user, reference to user*/], //via reference
  event:[{
  eventName: "Carepackage Event ", date: "November 14", time: "7-9pm", contactName : "Billy", contactEmail: "billy@gmail.com",club : //reference to club
}] //via embed
}
```


## [Link to Commented First Draft Schema](db.mjs) 


## Wireframes

/home - homepage for logging in or registering a new user
![home](documentation/home.png)

/register - page for registering a new user

![register](documentation/register.png)

/login - page for existing users to log in 

![login](documentation/login.png)

/register/club - page for registering a new Christian club

![register a club](documentation/registerclub.png)

/clubname/createevent - page for a club to create an event 
![event creation](documentation/createevent.png)

/clubname - homepage for a Christian club 
![club homepage](documentation/clubhome.png)

/clubname/editclub - page to edit info for a club
![edit club](documentation/editclub.png)

/view - page to view all clubs
![view all clubs](documentation/viewclubs.png)

/view/clubname - to view a specific club
![view one club](documentation/viewoneclub.png)

/clubname/myevents - to view events a Christian club has created 
![view my events](documentation/editmyevents.png)

/clubname/editevent - to edit one event
![edit an event](documentation/editoneevent.png)

## Site map
Site map 
![sitemap](documentation/sitemap.png)



## User Stories or Use Cases

1. as non-registered user, I can register a new account and choose a role
2. as a chaplain user, I can register my own club
3. as a chaplain user, I can create a new event
4. as a chaplain user, I can edit the event
5. as a chaplain user, I can cancel an event 
4. as a general user(both student and chaplain), I can view all upcoming events 
5. as a student user, I can join as a member of a Christian club 

## Research Topics


* (3 points) Configuration management 
    * I'm going to use dotenv to work with environment variables and store configuration information
   

* (6 points) React.js
    * used React.js as the frontend framework. I have used React only once before and still do not know much. I will assign it 6. 

* (2points) tailwind.css 
  * Adding this to my research topic because I found Daisy UI to be a good library to style the frontend 

* (1 point) Used a server-side js library JWT for authentication

* (1 point) Used a server-side js library validator to validate email. 

12 points total out of 10 required points 


## [Link to Initial Main Project File](app.mjs) 


## Annotations / References Used
1. [dotenv](https://www.npmjs.com/package/dotenv) 
2. [tutorial on react.js](https://reactjs.org/) 
3. [DaisyUI](https://daisyui.com/)
4. [MERN auth toturial](https://youtu.be/WsRBmwNkv3Q)

