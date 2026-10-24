import { authenticateToken } from "../middleware/auth.middleware";
import { helloThere, getSomethingFromDatabase } from "../controllers/protected.controller";
import { updateUserProfile } from "../controllers/user.controller";
import { Router } from "express";
import { loginPassword } from "../controllers/auth.controller";

import { verifyEmail, verifyPassword } from "../middleware/auth.validator";
import { validate } from "../middleware/validate";

const router: Router = Router();

/**
 * Api endpoints for fetching data from users database. 
 */
////////////////////////
/// UNPROTECTED routes:
////////////////////////

// Route for logging in or signing up a user
router.post("/login", verifyEmail, verifyPassword, validate, loginPassword);

////////////////////////
/// PROTECTED routes:
////////////////////////

// Route for fetching user profile data
router.get("/profile", authenticateToken, helloThere); // Add real controller function

// Route for updating user profile data
router.patch("/update-profile", authenticateToken, updateUserProfile); // Add real controller function

// Route for fetching all user's payments
router.get("/all-user-payments", authenticateToken, helloThere); // Add real controller function

// Route for making a payment for a ticket
router.post("/make-payment", authenticateToken, helloThere); // Add real controller function




export default router;