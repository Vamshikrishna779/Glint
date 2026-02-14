# Glint Architecture

## Components

### 1. Android App (`android-app/`)
- **Role**: Sender and Viewer.
- **Technology**: React Native (CLI).
- **Core modules**:
  - `ScreenCaptureService.kt`: Handles the background service for screen capture.
  - `MediaProjectionModule.kt`: Bridge to Android MediaProjection API.
  - WebRTC (simple-peer or react-native-webrtc).

### 2. Web App (`web-app/`)
- **Role**: Viewer and Sender (Tab/Screen sharing).
- **Technology**: React (Vite).
- **Core modules**:
  - WebRTC (simple-peer).
  - Signaling client.

### 3. Signaling Server (`server/`)
- **Role**: Mediates WebRTC handshakes (SDP/ICE exchanges).
- **Technology**: Node.js, Socket.io, Express.

## Data Flow

1. **Signaling**:
   - Clients join the same Room ID on the Signaling Server.
   - Clients exchange offers, answers, and ICE candidates via the server.

2. **Media**:
   - Once a connection is established, media flows directly P2P (Peer-to-Peer) between clients.
   - The server is NOT involved in the media stream.
