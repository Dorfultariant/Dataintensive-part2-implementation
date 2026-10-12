import { authenticateToken } from "../middleware/auth.middleware";
import { helloThere, getSomethingFromDatabase } from "../controllers/protected.controller";
import { Router } from "express";

const router: Router = Router();

/**
 * Api endpoints for fetching data from users database. 
 */
////////////////////////
/// UNPROTECTED routes:
////////////////////////



////////////////////////
/// PROTECTED routes:
////////////////////////

//Route for fetching all user's tickets data
router.get("/all-user-tickets", authenticateToken, helloThere); // Add real controller function

// Route for adding new ticket for user
router.post("/add-user-ticket", authenticateToken, helloThere); // Add real controller function

// Route for deleting a ticket 
router.delete("/delete-user-ticket", authenticateToken, helloThere); // Add real controller function

export default router;