import { Router, Request, Response } from "express";

const router = Router();

router.get("/2", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

export default router;