const messages = [
  {
    id: 1,
    text: "Hi there!",
    user: "Amando",
    added: new Date("2026-12-01T09:30:00+07:00"),
  },
  {
    id: 2,
    text: "Hello World!",
    user: "Charles",
    added: new Date("2026-12-05T14:15:00+07:00"),
  },
  {
    id: 3,
    text: "Chào cả nhà, mình mới tham gia!",
    user: "Long",
    added: new Date("2026-12-09T20:45:00+07:00"),
  },
];

export async function getAllMessages() {
  return messages;
}
