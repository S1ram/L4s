
// Set Cache-Control header for all responses (after app is defined)

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');

dotenv.config();



const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Set Cache-Control header for all responses
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store'); // or use 'public, max-age=0' for stricter control
  next();
});

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/auth', authRoutes);

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Socket.io chat logic
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg); // Broadcast to all clients
  });
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});