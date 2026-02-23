const socket = io();

const messages = document.getElementById("messages");
const input = document.getElementById("messageInput");

function sendMessage() {
  const msg = input.value.trim();
  if (msg === "") return;

  socket.emit("chat message", msg);
  input.value = "";
}

socket.on("chat message", (msg) => {
  const div = document.createElement("div");
  div.textContent = msg;
  messages.appendChild(div);

  messages.scrollTop = messages.scrollHeight;
});

