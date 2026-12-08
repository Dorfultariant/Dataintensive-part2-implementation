import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeByRole } from "../middleware/authorization.middleware";
import { getAllEvents, getOneEvent, getOrganizerEvents } from "../controllers/event.controller";
import {
  addEvent,
  updateEvent,
  removeEvent,
} from "../controllers/organizer.controller";
import { helloThere } from "../controllers/protected.controller";
import { Router } from "express";

const router: Router = Router();

/**
 * Api endpoints for fetching data from events database.
 */
////////////////////////
/// UNPROTECTED routes:
////////////////////////

// Route for fetching all events (user may view events as unauthenticated user)
router.get("/all-events", getAllEvents);

// Route for fetching event info (for the purchasing view)
router.get("/event-info", getOneEvent); //TODO: post-request (body: event id, max normal ticket, max vip ticket) return how many tickets still available

////////////////////////
/// PROTECTED routes:
////////////////////////

router.get(
  "/get-organizer-events",
  authenticateToken,
  authorizeByRole("organizer", "admin"),
  getOrganizerEvents,
);

// Route for adding an event (user must be authenticated as organizer or admin)
router.post(
  "/add-event",
  authenticateToken,
  authorizeByRole("organizer", "admin"),
  addEvent,
); // Add real controller function

// Route for updating an event (user must be authenticated as organizer or admin)
router.patch(
  "/update-event",
  authenticateToken,
  authorizeByRole("organizer", "admin"),
  updateEvent,
); // Add real controller function

// Route for deleting an event (user must be authenticated as organizer or admin)
router.delete(
  "/delete-event",
  authenticateToken,
  authorizeByRole("organizer", "admin"),
  removeEvent,
); // Add real controller function

// Route for adding an organizer role to a user (this can be done by admin)
router.post(
  "/add-organizer",
  authenticateToken,
  authorizeByRole("admin"),
  helloThere,
); // Add real controller function

// Route for removing an organizer role from a user (this can be done by admin)
router.delete(
  "/delete-organizer",
  authenticateToken,
  authorizeByRole("admin"),
  helloThere,
); // Add real controller function

export default router;
