## Description

**Workers**:

Teemu Hiltunen

Tuomas Lättilä


**What!?**:

Project work for Data intensive implementation.

Initial idea is to to have highly innovative ticket selling platform where users, organizer and event information is stored.

There should be a simple GUI to implement the small behavioural features and backend.

We are trying to setup a Docker environment for easier local development process, where there are different services, so microservice arcitecture style is utilized (though backend is a single service instance).

- Frontend (Vite + React-ts + tailwindcss + shadcn)

- Backend  (nodejs, express)

- Database users (postgresql)

- Database tickets (postgresql)

- Database events (postgresql)

- Database events replicate (postgresql)


## Quickstart

Requires `docker compose` with docker to work, otherwise the environment should be built within the docker environment.

```
## Startup

## The initialization of each service (might take a while first time around)
$ docker compose up [-d]

## Once atleast "backend" service is up:
$ docker compose exec backend npm run seed
## , which will create a mockdata with parameters defined in ./Backend/src/mock/constants.ts

Then, navigating to the website: localhost:5173  , should provide view with multiple mocked events


## Shutdown

# Preserves volumes and data but shuts down services
$ docker compose down

## Removes all the data created by the docker compose (volumes and all)
$ docker compose down --volumes --remove-orphans
```


## Replication

The replication is done with postgresqls Logical replication, there is a main `events` database, that is WRITTEN to and that database is then replicated to "regions" (here just to the single 4th replicate_events db) which are used as READ databases, so normal users mainly interact with the replicated regional database and organizer users interact with both (event modifications happen in the main `events` db).

This method is continuous and asynchronous, so it is not quaranteed to be immediate but as soon as changes are made the Write Ahead Log (WAL) gets the commit and the subscription database gets the changes quite quickly after that.


```
[Events DB (WRITE)]<------(Organizers / admins, add, update, delete events)
     |
     |
     |
     V
[Replicated Events DB (READ)]----------(Normal Users / Organizers / admins, getAllEvents, getEventsByIDs...)
```


