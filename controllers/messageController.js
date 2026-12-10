import * as db from "../db.js";

export async function getAllMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render("index", { title: "Mini MessageBoard", messages });
}
