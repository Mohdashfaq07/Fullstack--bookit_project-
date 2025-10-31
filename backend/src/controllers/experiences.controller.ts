import { Request, Response } from "express";
import Experience from "../models/experience.model";

const list = async (_req: Request, res: Response) => {
  const experiences = await Experience.find().lean();
  res.json(experiences);
};

const getById = async (req: Request, res: Response) => {
  const id = req.params.id;
  const exp = await Experience.findById(id).lean();
  if (!exp) return res.status(404).json({ error: "Not found" });
  res.json(exp);
};

export default { list, getById };

