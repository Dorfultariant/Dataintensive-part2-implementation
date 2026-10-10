import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeByRole } from "../middleware/authorization.middleware";
import { getAllEvents } from "../controllers/event.controller";
import { Router } from "express";

const router: Router = Router();

/**
 * Api endpoints for fetching data from events database. 
 */

// UNPROTECTED route for fetching all events (user may view events as unauthenticated user)
router.get("/all-events", getAllEvents);

// PROTECTED route for adding an event (user must be authenticated as organizer or admin)
router.post("/add-event", authenticateToken, authorizeByRole("organizer", "admin"));


export default router;1