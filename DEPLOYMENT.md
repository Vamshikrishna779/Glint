# Glint Deployment Guide

This guide covers how to deploy the Glint suite to production.

## 1. Signaling Server
The server handles WebRTC handshakes and must be hosted on a platform that supports **WebSockets** and stateful processes.

### Recommended Providers:
- [Render](https://render.com/) (Web Service - Node.js)
- [Railway](https://railway.app/)
- [DigitalOcean](https://www.digitalocean.com/) (App Platform or Droplet)

### Steps:
1. Initialize a git repo in the `server` directory (or use a mono-repo structure).
2. Connect to your provider.
3. Build Command: `npm install`
4. Start Command: `node index.js`
5. Note your deployed URL (e.g., `https://glint-server.onrender.com`).

---

## 2. Web Application
The web app is a static Vite project and can be hosted for free on **Cloudflare Pages**.

### Steps:
1. Connect your repository to [Cloudflare Pages](https://pages.cloudflare.com/).
2. **Build Settings**:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
3. **Environment Variables**:
   Add `VITE_SIGNALING_SERVER` with the value of your deployed server URL (e.g., `https://glint-server.onrender.com`).
4. Deploy!

---

## 3. Android Application
The Android app needs to be built and configured for the production server.

### Steps:
1. Open `C:\Glint\android-app\js\webrtc\signaling.ts`.
2. Update `SERVER_URL` to your deployed server URL.
3. Follow the [BUILD_APK.md](file:///C:/Glint/android-app/BUILD_APK.md) instructions to generate a release APK.

---

## 4. Alternative Connection Methods (No WiFi)

If you aren't on the same WiFi, you can still connect using these methods:

### A. Wired Connection (USB)
You can use **ADB Port Forwarding** to make the phone see your laptop as `localhost`.
1. Connect phone via USB.
2. Run these commands:
   ```bash
   adb reverse tcp:5000 tcp:5000  # Forward Signaling Server
   adb reverse tcp:5173 tcp:5173  # Forward Web App (if using mobile browser)
   ```
3. Update `signaling.ts` in Android to use `http://localhost:5000`.

### B. Mobile Hotspot
1. Turn on your Phone's Hotspot and connect your Laptop to it.
2. Your laptop will get a new IP (usually `192.168.x.x`).
3. Find your Laptop IP (`ipconfig`) and update the signaling URLs to that IP.

---

## Testing Local vs Production
- **Local**: Run the server locally and use `http://localhost:5000` (Web) or `http://YOUR_IP:5000` (Android).
- **Production**: Use your deployed Cloudflare URL (Web) and the deployed server URL (Server/Android).

> [!IMPORTANT]
> Always ensure your Signaling Server and Clients are using the same version of the signaling protocol.
