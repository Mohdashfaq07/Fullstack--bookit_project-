import { Request, Response } from "express";
import Booking from "../models/booking.model";
import Experience from "../models/experience.model";
import { z } from "zod";

const schema = z.object({
  experienceId: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  date: z.string()
});

export const create = async (req: Request, res: Response) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.errors });

  const { experienceId, name, email, date } = parsed.data;
  const exp = await Experience.findById(experienceId);
  if (!exp) return res.status(400).json({ error: "Experience not found" });

  const booking = await Booking.create({ experienceId, name, email, date: new Date(date) });
  res.status(201).json(booking);
};

export const list = async (_req: Request, res: Response) => {
  const bookings = await Booking.find().lean();
  res.json(bookings);
};

export default { create, list };

