export class WebSocketClient {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(url: string = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001') {
    this.url = url;
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url);

        // M5: use addEventListener so multiple handlers can coexist (previously
        // onopen/onerror/onclose were overwritten on each connect).
        this.ws.addEventListener('open', () => {
          this.reconnectAttempts = 0;
          resolve();
        });

        this.ws.addEventListener('error', () => {
          reject(new Error('WebSocket connection failed'));
        });

        this.ws.addEventListener('close', () => {
          this.attemptReconnect();
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        this.connect().catch(console.error);
      }, this.reconnectDelay * this.reconnectAttempts);
    }
  }

  // M5: subscribe via addEventListener and return an unsubscribe fn. This avoids
  // clobbering other subscribers' onmessage handlers on the shared socket.
  subscribe(jobId: string, callback: (data: any) => void): () => void {
    if (!this.ws) return () => {};

    const handler = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.jobId === jobId) {
          callback(data);
        }
      } catch (error) {
        console.error('WebSocket message parse error:', error);
      }
    };

    this.ws.addEventListener('message', handler);
    return () => {
      this.ws?.removeEventListener('message', handler);
    };
  }

  send(data: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export const wsClient = new WebSocketClient();
