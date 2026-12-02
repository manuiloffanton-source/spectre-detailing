import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { HomePage } from './pages/HomePage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Future-ready route architecture (Phase 02+): redirect cleanly to HomePage in Phase 01 */}
          <Route path="/services" element={<Navigate to="/#craft" replace />} />
          <Route path="/services/:slug" element={<Navigate to="/#craft" replace />} />
          <Route path="/projects" element={<Navigate to="/#collection" replace />} />
          <Route path="/projects/:slug" element={<Navigate to="/#collection" replace />} />
          <Route path="/studio" element={<Navigate to="/#philosophy" replace />} />
          <Route path="/calculator" element={<Navigate to="/#craft" replace />} />
          <Route path="/contacts" element={<Navigate to="/#atelier" replace />} />
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
