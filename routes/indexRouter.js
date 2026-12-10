import { Router } from "express";
import {
  getAllMessages,
  getNewMessageForm,
} from "../controllers/messageController.js";

const indexRouter = Router();

indexRouter.get("/", getAllMessages);
indexRouter.get("/new", getNewMessageForm);

export default indexRouter;
