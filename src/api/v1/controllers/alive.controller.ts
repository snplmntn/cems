import type { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";

// Simple health check endpoint
export const alive = catchAsync(async (req: Request, res: Response) => {
  return res.status(200).json({
    message: "Server is still alive...",
  });
});
