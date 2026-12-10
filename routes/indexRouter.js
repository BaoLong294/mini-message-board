import { Router } from "express";
import { getAllMessages } from "../controllers/messageController.js";

const indexRouter = Router();

indexRouter.get("/", getAllMessages);

export default indexRouter;
