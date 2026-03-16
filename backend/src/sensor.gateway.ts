import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class SensorGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private activeClients = 0;
  private intervalId: NodeJS.Timeout;

  handleConnection(client: Socket) {
    this.activeClients++;
    console.log(`Client connected: ${client.id}`);
    
    // Start streaming simulated sensor data to connected clients
    if (this.activeClients === 1) {
      this.intervalId = setInterval(() => {
        this.server.emit('sensor_update', {
          type: 'OCCUPANCY',
          buildingId: '1',
          value: Math.floor(Math.random() * 500) + 50,
          timestamp: new Date().toISOString()
        });

        this.server.emit('sensor_update', {
          type: 'ENERGY',
          buildingId: '1',
          value: Math.floor(Math.random() * 6000) + 1000, // kW/h
          timestamp: new Date().toISOString()
        });
      }, 3000); // Emit every 3 seconds
    }
  }

  handleDisconnect(client: Socket) {
    this.activeClients--;
    console.log(`Client disconnected: ${client.id}`);
    
    if (this.activeClients === 0 && this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  @SubscribeMessage('ping')
  handlePing(@MessageBody() data: string): string {
    return 'pong';
  }
}
