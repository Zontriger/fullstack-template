import {Router} from "express";
import testRoutes from "#routes/v0/testRoutes";

const router = Router();

router.use("/test", testRoutes);

export default router;