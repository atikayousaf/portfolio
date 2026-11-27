import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import ProjectPage from '@/pages/ProjectPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  return (
    // reducedMotion="user" honours the visitor's OS accessibility setting.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="work/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
