/**
 * Authentication Guard Utilities
 * Provides type-safe authentication guards to prevent auth bypass bugs
 * Requirements: 2.10, 2.11, 3.9, 3.10, 3.11
 */

import type { Request, Response, NextFunction } from 'express';
import { Logger } from '../utils/logger';

/**
 * Type guard that asserts req.user exists and has a valid id
 * Throws 'UNAUTHORIZED' error if authentication is missing or invalid
 * Requirements: 2.10, 3.9
 * 
 * @param req - Express request object
 * @throws 'UNAUTHORIZED' if req.user is missing or invalid
 */
export function requireUserId(req: Request): asserts req is Request & { user: { id: number; username: string; email: string; role: string } } {
  // Check if user object exists
  if (!req.user) {
    Logger.security('Authentication required but user not present', {
      path: req.path,
      httpMethod: req.method,
      ipAddress: req.ip,
    });
    throw 'UNAUTHORIZED';
  }

  // Check if user.id exists and is a valid number
  if (typeof req.user.id !== 'number' || req.user.id <= 0) {
    Logger.security('Invalid user ID in authenticated request', {
      path: req.path,
      httpMethod: req.method,
      userId: req.user.id,
      ipAddress: req.ip,
    });
    throw 'UNAUTHORIZED';
  }
}

/**
 * Express middleware that wraps requireUserId for route protection
 * Returns 401 with standard error response if authentication fails
 * Requirements: 2.11, 3.10
 * 
 * @returns Express middleware function
 */
export function requireAuth() {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      requireUserId(req);
      next();
    } catch (error) {
      if (error === 'UNAUTHORIZED') {
        res.status(401).json({
          message: "Authentication required",
          error: "UNAUTHORIZED"
        });
      } else {
        // Re-throw unexpected errors
        throw error;
      }
    }
  };
}

/**
 * Helper function that extracts user ID from authenticated request
 * Calls requireUserId to ensure authentication, then returns the user ID
 * Requirements: 3.9, 3.11
 * 
 * @param req - Express request object
 * @returns User ID (guaranteed to be a valid number > 0)
 * @throws 'UNAUTHORIZED' if authentication is missing or invalid
 */
export function getUserId(req: Request): number {
  requireUserId(req);
  return req.user.id;
}

/**
 * Helper function that safely extracts user ID or returns null
 * For routes that work with or without authentication
 * Never returns undefined - only valid number or null
 * Requirements: 3.11
 * 
 * @param req - Express request object
 * @returns User ID if authenticated, null otherwise
 */
export function getOptionalUserId(req: Request): number | null {
  // Check if user exists and has valid id
  if (req.user && typeof req.user.id === 'number' && req.user.id > 0) {
    return req.user.id;
  }
  return null;
}
