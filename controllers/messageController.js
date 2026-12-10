import * as db from "../db.js";
import CustomNotFoundError from "../errors/CustomNotFoundError.js";

export async function getAllMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render("index", { title: "Mini MessageBoard", messages });
}

export function getNewMessageForm(req, res) {
  res.render("form", { title: "Message Form" });
}

export async function createMessage(req, res) {
  const { messageUser, messageText } = req.body;

  await db.addMessage({ user: messageUser, text: messageText });

  res.redirect("/");
}

export async function getMessageById(req, res) {
  const { messageId } = req.params;
  const message = await db.getMessageById(Number(messageId));

  if (!message) {
    throw new CustomNotFoundError("Message not found");
  }

  res.render("message", { title: "Tin nhắn", message });
}
