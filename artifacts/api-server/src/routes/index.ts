import { Router, type IRouter } from "express";
import healthRouter from "./health";
import toneRouter from "./tone";
import practiceRouter from "./practice";

const router: IRouter = Router();

router.use(healthRouter);
router.use(toneRouter);
router.use(practiceRouter);

export default router;
