const wsLib = require('ws');
const WebSocketServer = wsLib.WebSocketServer || wsLib.Server;

const port = 4242;
const server = new WebSocketServer({ port });
const clients = new Set(); // Registro i client connessi

console.log("Server ws in ascolto su ws://localhost:" + port);

server.on("connection", (ws, req) => {
    const clientIp = req.socket.remoteAddress;
    console.log("Nuova connessione da "+clientIp);
    clients.add(ws); // Aggiungi client alla lista
    ws.send("Benvenuto");
    broadcastClientCount();

    ws.on("message", async data => {
        console.log("Ricevuto "+data+" da "+clientIp);
        // Invia a TUTTI i client (broadcast)
        broadcast(data);
    });

    ws.on("close", () => {
        clients.delete(ws); // Rimuovi client dalla lista
        console.log("Client disconnesso: " + clientIp);
        broadcastClientCount();
    });
});

// Funzione broadcast: invia a tutti i client
function broadcast(message) {
    clients.forEach(client => {
        if (client.readyState === 1) { // 1 = OPEN
            client.send(message);
        }
    });
}

// Informa i client di quanti sono connessi
function broadcastClientCount() {
    const count = clients.size;
    broadcast(`[SISTEMA] ${count} client connessi`);
}