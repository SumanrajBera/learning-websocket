const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server running on ws://localhost:8080');

wss.on('connection', (ws) => {
    wss.clients.forEach((client) => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(`A new user connected. Total clients: ${wss.clients.size}`);
        }
    });

    // When this client sends a message
    ws.on('message', (data) => {
        const message = data.toString();
        console.log('Received:', message);

        // Broadcast to ALL connected clients (including sender)
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on('close', () => {
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(`A user left. Total clients: ${wss.clients.size}`);
            }
        });
    });

    ws.on('error', (err) => {
        console.error('Socket error:', err);
    });

    // Send a welcome message to just this new client
    ws.send('Welcome! You are now connected.');
});