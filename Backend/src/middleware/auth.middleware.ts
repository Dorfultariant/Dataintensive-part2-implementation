/*
 * NOTE: USE THIS FOR PROTECTED ROUTES AS MIDDLEWARE
 * */

import { config } from "../utils/config";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

/**
 * Extends Express request type that includes authenticated user data.
 *
 * @property authUser: Populated when a valid JWT is provided.
 */
export type AuthenticatedRequest = Request & {
  authUser?: {
    userId: string;
    email: string;
    organizerId: string | null;
  };
};

/**
 * Expected format for JWT payload
 */
type JwtPayload = {
  userId: string;
  email: string;
  organizerId: string | null;
};

/**
 * Middleware does the verification for the JWT from the `Authorization` header.
 */
export function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing Bearer token." });
  }

  const token = authHeader.slice("Bearer ".length);
  // WARNING: PLEASE Define in .env
  const jwtSec: string = config.jwtSecret;

  try {
    const payload = jwt.verify(token, jwtSec) as JwtPayload;
    req.authUser = {
      userId: payload.userId,
      email: payload.email,
      organizerId: payload.organizerId,
    };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}
