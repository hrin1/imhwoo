import { Route, Routes } from 'react-router-dom';
import CustomCursor from '@/components/CustomCursor';
import Home from '@/pages/Home';
import WorkDetail from '@/pages/WorkDetail';
import 'lenis/dist/lenis.css'
import useLenis from '@/hooks/useLenis';

export default function App() {
  useLenis();
  

  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works/:slug" element={<WorkDetail />} />
      </Routes>
    </>
  );
}