import { authenticateToken } from "../middleware/auth.middleware";
import { helloThere, getSomethingFromDatabase } from "../controllers/protected.controller";
import { Router } from "express";

const router: Router = Router();

/**
 * Test endpoint to verify authentication.
 */
//router.get("/hello-there", authenticateToken, helloThere);

//router.post("/events", authenticateToken, getSomethingFromDatabase);

//router.get("/hello", helloThere);

export default router;