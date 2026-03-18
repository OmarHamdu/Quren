import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import quranRouter from "./quran.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/quran", quranRouter);

export default router;
