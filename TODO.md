## What have we here

[DONE] completed
[TODO] not yet completed
[VERIFY] To be verified

1. [VERIFY] Docker environment for localhost testing

Ensure that the docker environment works

2. [VERIFY] Database initialization

Verify that databases are initialized correctly and accessible through backend APIs

[VERIFY] Initial version of database helpers created, once service logic is in place or being developed inspect the behaviour and requirements. 

3. [TODO] Backend routing:

----------------------------------------------------------------------------
## Routes done on feature/api-endpoints -branch:

1. modify user/all-user-payments response to DTO defined in Discord by Tunkki
2. build ticket availability checker service for the ticket reservation controller
3. implement required event.routes: atleast create, modify, delete 


### user.routes.ts:
- /login, /profile, /update-profile, /all-user-payments, /make-payment

### event.routes.ts:
- /all-events, /event-info, /add-event, /update-event, /delete-event, /add-organizer, /delete-organizer

### ticket.routes.ts:
- /all-user-tickets, /add-user-ticket, /delete-user-ticket

### Extra:
- Started implementing authorization middleware for authorizing by user role
- Next step is to implement the controllers and business logic
----------------------------------------------------------------------------

API routing to different databases (needs to check e.g. in express middleware the region (mocking)):
/api/user/[login, profile, all-user-payments, make-payment]
/api/events/[all-events, add-event, update-event, remove-event, add-organizer, remove-organizer, purchase-ticket, filtering?]
/api/tickets/[all-user-tickets, add-user-ticket, filtering?]

[OBSOLETE (SEE Purchase hadnling)] Purchase behaviour should probably happen via backend internal routing:
1. User makes the purchase by pressing "Purchase" which sends request to backend with event and user information
2. Backend verifies that tickets are still available -> makes the reservation 
3. Backend checks that "purchase" was successful (somehow?, there should be a payment in users db in payments table done at some point...)
4. Adds the ticket to the user to "tickets" db that links the payment, user and event
5. "Sends" the user the ticket -> shows purchase successful after backend approves
6. User should be able to check all of their tickets via /api/tickets/all-user-tickets which links against the events (and payment)

Exclusion:
- Purchase Event with verification process (complex and realistically would be done by 3rd party system with some API)
- Ticket removal/return

4. [VERIFY] Frontend:
[VERIFY]Main view:
    - card list view, grid, 3 column, scrollable
        - card has grid (2 columns, 6 row):
            - 1. row: col 1 and 2 image (placeholder)
            - 2. row: col 1: EventNameTextBox, col 2: EventDateTextBox
            - 3. row: col 1 and 2 DescriptionTextBox (multiline)
            - 4. row: col 1 AddressTextBox, col 2 TicketPriceTextBox
            - 5. row: col 1 EventOrganizerTextBox, col 2 SaleDateTextBox
            - 6. row: col 2 PurchaseButton
    - TobNav with user login/register/profile
    - BottomNav with Contact, About, Year (defaults)

[VERIFY]PurchaseViewWithCardRaised_Or_DrawnFromSide:
    - Initially can just show success message that a purchase has been made
    - Show the ticket on the right side pullup bar

[TODO] Show Handling of purchase (some indication and request from backend)
    - Show ticket available counts
    - Able to add multiple tickets (different types, different quantities)
    - Purchase process:
        1. Select event
        2. Select ticket qty and type
        3. Send ticket reservation
        4. Wait for response with cost and status
        5. Accept order "Purchase"
        6. Wait for response (success / fail)

[VERIFY]LoginRegisterView:
    - grid, 1 row, 2 col,
        - col 1 image taking left side of screen, hidden when 50% window width
        - col 2 grid with internal fields for:
            - Email
            - Password
            - Login/REgister button

    Login flow:
     1. User gives email and password -> Check if user exists login / register
     2. Once register -> ask additional information (profile) send /update-profile
         2.1 Alternatively, the user can at this stage mark themselves as organizer in the same form 

[OPTIONAL]Some user profile view where:
[VERIFY]RegisterAsOrganizer 
    - Organizer fields:
        - OrganizationName
        - CompanyName
        - CompanyEmail
        - CompanyContactName
        - Description

[TODO] AddEventView/Page:
    - Add "/api/events/get-organizer-events" path
    - Event related input fields, to be listed here...

