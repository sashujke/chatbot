const wsLib = require('ws');
const WebSocketServer = wsLib.WebSocketServer || wsLib.Server;

const port = 4242;
const server = new WebSocketServer({ port });

console.log("Server ws in ascolto su ws://localhost:" + port);

server.on("connection", (ws, req) => {
    const clientIp = req.socket.remoteAddress;
    console.log("Nuova connessione da "+clientIp);
    ws.send("Benvenuto");

    ws.on("message", async data => {
        console.log("Ricevuto "+data+"da"+clientIp);
        server.clients.forEach(client => {
            client.send(data);
        });
    });

    ws.on("close", data => {
        console.log("Client disconnesso: " + clientIp);
    });
});