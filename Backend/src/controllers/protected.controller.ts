import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware";
// import { AppError } from "../utils/errors";
import { } from "../services/protected.service";

export async function helloThere(req: AuthenticatedRequest, res: Response) {
  res.status(200).json({
    msg: "Hello There but from protected!",
    email: req.authUser?.email,
  });
}

export async function getSomethingFromDatabase(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { data } = req.body;
    res.status(200).json({});
  } catch (error) {
    next(error);
  }
}
