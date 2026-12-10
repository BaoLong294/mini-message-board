import { Router } from "express";
import {
  getAllMessages,
  getNewMessageForm,
  createMessage,
  getMessageById,
} from "../controllers/messageController.js";

const indexRouter = Router();

indexRouter.get("/", getAllMessages);
indexRouter.get("/new", getNewMessageForm);
indexRouter.post("/new", createMessage);
indexRouter.get("/messages/:messageId", getMessageById);

export default indexRouter;
