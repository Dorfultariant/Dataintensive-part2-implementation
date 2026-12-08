import { authenticateToken } from "../middleware/auth.middleware";
import {
  helloThere,
  getSomethingFromDatabase,
} from "../controllers/protected.controller";
import {
  reserveEventTickets,
  updateUserProfile,
  getUserProfile,
  completePayment,
  getCompleteUserPayments
} from "../controllers/user.controller";
import { Router } from "express";
import { loginPassword } from "../controllers/auth.controller";

import {
  validateEmail,
  validatePassword,
  validateBirthday,
  validateName,
  validatePhoneNumber,
  validateRole,
  validateVipCount,
  validateNormalCount,
  validatePaymentId,
  validateEventId,
} from "../middleware/validators.middleware";
import { validResultHandler } from "../middleware/validation.handler";
import { authorizeByRole } from "../middleware/authorization.middleware";

const router: Router = Router();

/**
 * Api endpoints for fetching data from users database.
 */
////////////////////////
/// UNPROTECTED routes:
////////////////////////

// Route for logging in or signing up a user
router.post(
  "/login",
  validateEmail,
  validatePassword,
  validResultHandler,
  loginPassword,
);

////////////////////////
/// PROTECTED routes:
////////////////////////

// Route for fetching user profile data
router.get("/profile", authenticateToken, getUserProfile);

// Route for updating user profile data
router.patch(
  "/update-profile",
  authenticateToken,
  validResultHandler,
  updateUserProfile,
);
// router.patch("/update-profile", authenticateToken,
//     validateName, validatePhoneNumber, validateBirthday, validateRole, validResultHandler,
//     updateUserProfile
// );
//

// Route for fetching all user's payments
router.get("/all-user-payments", 
  authenticateToken, 
  getCompleteUserPayments
);

// Route for finishing the payment process
router.post("/make-payment", 
  authenticateToken,
  validatePaymentId,
  validResultHandler,
  completePayment,
);

// Route for reserving tickets
router.post(
  "/reserve-tickets",
  authenticateToken,
  validateEventId,
  validateVipCount,
  validateNormalCount,
  validResultHandler,
  reserveEventTickets,
);

export default router;
