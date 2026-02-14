import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { SessionProvider } from './contexts/SessionContext';
import Home from './pages/Home';
import JoinRoom from './pages/JoinRoom';
import Viewer from './pages/Viewer';
import ShareScreen from './pages/ShareScreen';
import History from './pages/History';
import Devices from './pages/Devices';

function App() {
  return (
    <Router>
      <SessionProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/join" element={<JoinRoom />} />
            <Route path="/viewer/:roomId" element={<Viewer />} />
            <Route path="/share" element={<ShareScreen />} />
            <Route path="/history" element={<History />} />
            <Route path="/devices" element={<Devices />} />
          </Routes>
        </Layout>
      </SessionProvider>
    </Router>
  );
}

export default App;
