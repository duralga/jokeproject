// routes/index.js

import express from "express";
import { getJokePage } from "../controllers/jokeController.js";

const router = express.Router();

// При запросе на главную страницу (/) вызываем функцию getJokePage
router.get("/", getJokePage);

export default router;