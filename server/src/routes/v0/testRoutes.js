import express from "express";
import {helloWorld} from "#controllers/testControllers";

const router = express.Router();

router.get("/hello-world", helloWorld);

export default router;