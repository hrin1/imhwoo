import { useEffect, useRef } from 'react';
import { createRenderer } from './spring-choreography/renderer';

/** 부모 섹션(position: relative)을 꽉 채우는 파티클 배경 */
export default function HeroParticles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const container = canvas?.parentElement;
    if (!canvas || !container || !('gpu' in navigator)) return;

    const renderer = createRenderer(canvas, container);
    renderer.ready.catch(console.error);
    return () => renderer.dispose();
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
