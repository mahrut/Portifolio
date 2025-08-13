import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HomeScreen from './screens/HomeScreen';
import AboutScreen from './screens/AboutScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import ContactScreen from './screens/ContactScreen';
import WaveBackground from './components/WaveBackground';

// Wrapper component to conditionally render WaveBackground only on Home route
const BackgroundWrapper = ({ children }) => {
  const location = useLocation();
  return location.pathname === '/' ? (
    <WaveBackground>{children}</WaveBackground>
  ) : (
    <div>{children}</div>
  );
};

function App() {
  return (
    <Router>
      <BackgroundWrapper>
        <div style={{ minHeight: '100vh' }}>
          <Header />
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/about" element={<AboutScreen />} />
            <Route path="/projects" element={<ProjectsScreen />} />
            <Route path="/contact" element={<ContactScreen />} />
          </Routes>
        </div>
      </BackgroundWrapper>
    </Router>
  );
}

export default App;