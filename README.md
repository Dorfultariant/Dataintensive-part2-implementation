## Description

Workers:

Teemu Hiltunen

Tuomas Lättilä

What:

Project work for Data intensive implementation.

Initial idea is to to have highly innovative ticket selling platform where users, organizer and event information is stored.

There should be a simple GUI to implement the small behavioural features and perhaps a simple backend.

We are trying to setup a Docker environment for easier local development process, where there are different services, so microservice arcitecture style is utilized.

- Frontend

- Backend (perhaps for routing)

- Database 1 

- Database 2 

- Database 3 


```
$ docker compose up [-d]

# Once atleast "backend" service is up:
$ docker compose exec backend npm run seed
## , which will create a mockdata with parameters defined in ./Backend/src/mock/constants.ts

Then, navigating to the website: localhost:5173  , should provide view with multiple mocked events

```




