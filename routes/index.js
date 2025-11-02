import express from "express";
import { getJokePage } from "../controllers/jokeController.js";

// Создаем роутер
const indexRouter = express.Router();

// Главная страница
indexRouter.get("/", getJokePage);

export default indexRouter;