const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on('connection', (socket) => {
    console.log('Player connected:', socket.id);

    // गेम डेटा रिसीव और सभी 9 फोनों में भेजने के लिए
    socket.on('playerMove', (data) => {
        socket.broadcast.emit('updatePosition', data);
    });

    socket.on('disconnect', () => {
        console.log('Player disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
