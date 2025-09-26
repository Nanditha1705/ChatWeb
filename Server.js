const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

const users = {};

io.on('connection', (socket) => {
  console.log('a user connected:', socket.id);

  // User chooses role (Alice/Jane)
  socket.on('set role', (role) => {
    users[socket.id] = role;
    console.log(`User ${socket.id} logged in as ${role}`);
  });

  // Handle messages
  socket.on('chat message', (msg) => {
    const sender = users[socket.id];
    if (!sender) return;

    const recipient = sender === 'Alice' ? 'Jane' : 'Alice';

    for (let id in users) {
      if (users[id] === recipient) {
        io.to(id).emit('chat message', { from: sender, text: msg.text });
      }
    }
  });

  socket.on('disconnect', () => {
    console.log('user disconnected:', socket.id);
    delete users[socket.id];
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


