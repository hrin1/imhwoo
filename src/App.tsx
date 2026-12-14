import { Route, Routes } from 'react-router-dom';
import CustomCursor from '@/components/CustomCursor';
import { PageTransitionProvider } from '@/components/PageTransition';
import Home from '@/pages/Home';
import WorkDetail from '@/pages/WorkDetail';
import 'lenis/dist/lenis.css';
import useLenis from '@/hooks/useLenis';

export default function App() {
  useLenis();

  return (
    <PageTransitionProvider>
      <CustomCursor />
      <div className="grid-lines" aria-hidden="true" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works/:slug" element={<WorkDetail />} />
      </Routes>
    </PageTransitionProvider>
  );
}