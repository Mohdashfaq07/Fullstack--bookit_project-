import { Request, Response, NextFunction } from "express";
import pino from "pino";
const logger = pino();

export default (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    logger.info({ method: req.method, url: req.originalUrl, status: res.statusCode, durationMs: ms }, "request");
  });
  next();
};

