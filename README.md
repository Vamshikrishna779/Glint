# Glint - Real-Time Cross-Platform Casting Ecosystem

**Glint** is a high-performance, real-time screen casting and media streaming solution that bridges the gap between mobile (Android) and web platforms. Engineered for effective low-latency communication, Glint utilizes WebRTC for peer-to-peer data streaming and Socket.io for instant signaling.

## 🚀 Features

- **Real-Time Streaming**: Sub-second latency video and audio streaming using WebRTC.
- **Cross-Platform**: Cast from Android to Web, Android to Android, or Web to Android.
- **Instant Pairing**: Seamless device discovery and connection via QR Code scanning.
- **Adaptive Quality**: Dynamic bitrate adjustment based on network conditions.
- **Secure Peer-to-Peer**: Direct encrypted connections between devices; media data does not pass through the server.

## 🏗️ Architecture

The project is structured into three main modules:

1.  **`android-app` (Sender/Viewer)**:
    -   Built with **React Native** for native performance.
    -   Uses `react-native-webrtc` for media streams.
    -   Implements `react-native-vision-camera` for QR scanning.
2.  **`web-app` (Viewer/Sender)**:
    -   Built with **React** and **Vite** for a fast, modern web experience.
    -   Leverages standard browser WebRTC APIs.
    -   Responsive design for various screen sizes.
3.  **`server` (Signaling)**:
    -   Built with **Node.js** and **Express**.
    -   Uses **Socket.io** to manage signaling (SDP offers/answers, ICE candidates) between peers.
    -   Stateless architecture for scalability.

## 🛠️ Tech Stack

-   **Frontend (Mobile)**: React Native, TypeScript, React Navigation
-   **Frontend (Web)**: React, Vite, TailwindCSS (inferred)
-   **Backend**: Node.js, Express, Socket.io
-   **Protocols**: WebRTC (UDP/TCP), WebSocket

## 📦 Installation & Setup

### Prerequisites
-   Node.js (v18 or higher)
-   npm or yarn
-   Android Studio (for Android emulator/device testing)

### 1. Signaling Server
The server must be running for devices to find each other.

```bash
cd server
npm install
# Create a .env file if needed, or use default port 5000
npm start
```
*Server runs on `http://localhost:5000`*

### 2. Web App (Viewer)
```bash
cd web-app
npm install
npm run dev
```
*Access at `http://localhost:5173`*

### 3. Android App (Sender)
Ensure your Android device is connected via USB and debugging is enabled.

```bash
cd android-app
npm install
# Start Metro Bundler
npm start
# In a new terminal, build/install the app
npm run android
```

## 📱 Usage Guide

1.  **Start the Server**: Ensure the signaling server is running and accessible to both devices (use local IP if testing on real devices).
2.  **Open Web App**: Navigate to the web app in your browser. It will generate a "Room ID" or QR Code.
3.  **Open Android App**:
    -   Select "Sender" mode.
    -   Scan the QR code displayed on the web app.
4.  **Connect**: The devices will exchange signaling data and establish a P2P connection. Screen sharing will begin automatically.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License

MIT License
