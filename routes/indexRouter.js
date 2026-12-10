import { Router } from "express";
import {
  getAllMessages,
  getNewMessageForm,
  createMessage,
} from "../controllers/messageController.js";

const indexRouter = Router();

indexRouter.get("/", getAllMessages);
indexRouter.get("/new", getNewMessageForm);
indexRouter.post("/new", createMessage);

export default indexRouter;
