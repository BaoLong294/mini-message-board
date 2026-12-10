import * as db from "../db.js";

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
