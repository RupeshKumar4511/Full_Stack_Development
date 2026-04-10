# WebSocket 
WebSocket is a communication protocol that provides a persistent, full-duplex connection between a client (like a web browser) and a server over a single TCP connection.

# socket.io 
Socket.IO is a JavaScript library that enables real-time, bidirectional, and event-based communication between a client (browser) and a server.
<br>
We generally use socket.io to implement real-time features not raw websocket. 

# Basic Event Communication 
These functions are the core of sending and receiving data. 
<br>
socket.emit(eventName, data): Sends a custom event with any serializable data to the other side.
<br>
socket.on(eventName, callback): Registers a listener for a specific event.
<br>
io.emit(eventName, data): Sends the event to all connected clients.
<br>
io.on("connection", callback): Triggered on the server when a new client connects.
<br>
socket.broadcast.emit(eventName, data): Sends the event to everyone except the client who sent the original message. 
<br>
socket.join(roomName): Adds a client to a specific room (e.g., a private chat or game lobby).
<br>
socket.to(roomName).emit(eventName,data) : Trigger an event for particular room.
<br>
io.of(namespaceName): Creates separate communication channels on the same connection (e.g., /admin vs /chat).
<br>
Note : 
<br>
When we talk about "io" then it means "server" and when we talk about "socket" it means a "particular client".
<br>
In a io server there can be many clients(sockets). 
<br>

# How to setup socket.io in frontend 
First install package "socket.io-client".
<br>
Inside socket/socket.js : 
<br>

```bash 
import { io } from "socket.io-client";

export const socket = io("http://localhost:3000");

```

# We can use Middleware in socket.js in Backend : 

```bash 
io.use((socket,next)=>{

})

```

