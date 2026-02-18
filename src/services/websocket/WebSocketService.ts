interface WebSocketMessage {
  type: string;
  payload: unknown;
}

type MessageHandler = (data: WebSocketMessage) => void;

class WebSocketService {
  private socket: WebSocket | null = null;
  private url: string;
  private onMessage: MessageHandler;

  constructor(url: string, onMessage: MessageHandler) {
    this.url = url;
    this.onMessage = onMessage;
  }

  connect() {
    this.socket = new WebSocket(this.url);

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data) as WebSocketMessage;
      this.onMessage(data);
    };
  }

  disconnect() {
    this.socket?.close();
  }
}

export default WebSocketService;