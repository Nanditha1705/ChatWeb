const socket = io();

let currentUser = null;
let friend = null;

// Login function
function loginAs(user) {
  currentUser = user;
  friend = (user === "Alice") ? "Jane" : "Alice";

  // Hide login, show chat
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("chat-screen").style.display = "flex";

  // Send role to server
  socket.emit("set role", currentUser);

  // Update sidebar with only the friend
  const chatList = document.getElementById("chat-list");
  chatList.innerHTML = `
    <li class="active-chat">
      <img src="https://randomuser.me/api/portraits/women/${friend === "Alice" ? 50 : 51}.jpg" 
           alt="User" class="avatar">
      <span>${friend}</span>
    </li>
  `;

  // Update header
  document.getElementById("chat-title").textContent = friend;
  document.getElementById("chat-avatar").src =
    friend === "Alice"
      ? "https://randomuser.me/api/portraits/women/50.jpg"
      : "https://randomuser.me/api/portraits/women/51.jpg";
}

const messages = document.getElementById("messages");
const sendForm = document.getElementById("send-form");
const messageInput = document.getElementById("message-input");

// Send message
sendForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = messageInput.value.trim();
  if (text && currentUser) {
    appendMessage(text, "sent");
    socket.emit("chat message", { text });
    messageInput.value = "";
  }
});

// Append message to chat window
function appendMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

// Receive messages
socket.on("chat message", (msg) => {
  appendMessage(msg.text, "received");
});

