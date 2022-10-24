
# Gather in Faith

## Overview
There is a decent amount of Christian students at NYU, and there are over 40 official and unofficial Christian clubs to serve these Christian students. The struggle comes when one Christian student wants to find out more about Christian events and activites on campus, but they have to follow every club on their instagram to know what events are happening. Another struggle comes when chaplains (leaders of Christian fellowships ) designed amazing flyers to post on instagram in hopes of more students to come to their events, but not many students show up because students simply are overwhelmed by the amount of instagram accounts they have to keep track of in order to know that an event is happening. So here is how Gather in Faith can help. 

Gather in Faith is a web app that serves as a centralized platform to manage and advertise Christian events and activities for the Christian community at NYU. Users can register as either a Christian club leader such as a chaplain/spiritual life advisor, or they can register as a Christian student. Once a club leader is logged in, the leader can register their Christain club and create events under their club. A leader can also choose students members to be the student leaders of their club. If a student is chosen, they can also help manage events. If a student is logged in, they can choose to be a member of a Christian club or skip this step. But they can view all the upcoming events from all Christian clubs and plan accordingly. 


## Data Model

The application will store Users based on their different roles (club leaders or students), Christian clubs, Events

* Chaplains can register one Christian club 
* Student can be in one Christian club 
* Christian club can have users with different roles, and a list of events
* Events can have event title ,date, time and point of contact person (user object)


An Example Chaplain:

```javascript
{
  role: "Chaplain",
  username: "Brendan M",
  password : //hash
  club: // a reference to Christian club object
}
```

An Example of Student 

```javascript
{
  role: "Student",
  username: "Rebekah Lee",
  password : //hash
  club: "Asian American Christian Fellowship"
}
```
An example of a Christian Club

```javascript
{
  club: "The Navigators",
  leader : [{chaplain object},{chaplain object}],
  studentMembers: [{student object},{student object}],
  event:[{event object},{event object}]
}
```

An example of an event 
```javascript
{
  eventName: "Carepackage Event ",
  date: "November 14",
  time: "7-9pm",
  contactPerson_name : // user object,
  contactEmail: "billy@gmail.com"

  
}
```


## [Link to Commented First Draft Schema](db.mjs) 

(__TODO__: create a first draft of your Schemas in db.mjs and link to it)

## Wireframes


/list/create - page for creating a new shopping list

![list create](documentation/list-create.png)

/list - page for showing all shopping lists

![list](documentation/list.png)

/list/slug - page for showing specific shopping list

![list](documentation/list-slug.png)

## Site map




## User Stories or Use Cases

1. as non-registered user, I can register a new account and choose a role
2. as a chaplain user, I can register my own club
3. as a chaplain user, I can create a new event
4. as a chaplain user, I can edit the event
5. as a chaplain user, I can cancel an event 
4. as a general user, I can view all upcoming events 
5. as a student user, I can join as a member of a Christian club 

## Research Topics


* (3 points) Configuration management 
    * I'm going to use dotenv to work with environment variables and store configuration information
   

* (6 points) React.js
    * used React.js as the frontend framework.

9 points total out of 8 required points 


## [Link to Initial Main Project File](app.mjs) 


## Annotations / References Used
1. [dotenv](https://www.npmjs.com/package/dotenv) 
2. [tutorial on react.js](https://reactjs.org/) 

