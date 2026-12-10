// vgpu spring-choreography 예제(MIT)를 배경용으로 줄인 렌더러: 조작 패널 제거, 화면 밖 정지
import { animate, cancelFrame, frame as motionFrame, frameData, motionValue, springValue,
  type AnimationPlaybackControls, type AnimationSequence } from 'motion';
import { clock, frame, init, surface, type Gpu, type Surface } from 'vgpu';
import { BURST_SPREAD, DEFAULT_SPRING, DEFAULT_STAGGER, SEGMENT, SHAPES, activeSegments,
  bakeSpring, bakeStagger, baseShape, cameraAt, criticallyDamped, morphWindow, wrapTime } from './choreography';
import { DEFAULT_LOOK, MAX_BURSTS, PARTICLE_COUNTS, createPipeline, type Burst, type Pipeline } from './pipeline';

type LiveBurst = Burst & { age: number; born: number };

export function createRenderer(canvas: HTMLCanvasElement, container: HTMLElement) {
  let disposed = false;
  let visible = true;
  let gpu: Gpu | undefined;
  let output: Surface | undefined;
  let pipeline: Pipeline | undefined;
  let controls: AnimationPlaybackControls | undefined;
  let size: readonly [number, number] = [1, 1];
  let radius = 100;
  let wall = 0;
  let last: [number, number] = [0, 0];

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spring = bakeSpring(calm ? criticallyDamped(DEFAULT_SPRING) : DEFAULT_SPRING);
  const inFlight = morphWindow(DEFAULT_STAGGER.spread, spring.duration);

  const playhead = motionValue(0);
  const x = motionValue(0);
  const y = motionValue(0);
  const target = motionValue(0);
  const sx = springValue(x, { stiffness: 260, damping: 24 });
  const sy = springValue(y, { stiffness: 260, damping: 24 });
  const push = springValue(target, { stiffness: 170, damping: 9 });
  const bursts: LiveBurst[] = [];
  const origins = new Map<number, readonly [number, number]>();

  const toNdc = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2];
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return; // 터치는 스크롤 우선
    last = toNdc(e);
    x.set(last[0]);
    y.set(last[1]);
    target.set(1);
  };
  const onLeave = () => target.set(0);
  const onClick = (e: PointerEvent) => {
    if (bursts.length >= MAX_BURSTS) bursts.shift();
    bursts.push({ origin: toNdc(e), age: 0, amplitude: calm ? 0.07 : 0.2, born: wall });
  };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });

  const render = () => {
    if (disposed || !visible || !gpu || !output || !pipeline) return;
    const dt = Math.min(Math.max(frameData.delta, 0), 50) / 1000;
    clock(gpu).advance(dt);
    wall += dt;
    const time = wrapTime(playhead.get());
    const aspect = size[0] / Math.max(1, size[1]);
    const segments = activeSegments(time, inFlight);
    for (const s of segments) if (!origins.has(s.index)) origins.set(s.index, last);
    for (const i of origins.keys()) if (!segments.some((s) => s.index === i)) origins.delete(i);
    for (let i = bursts.length - 1; i >= 0; i--) {
      bursts[i]!.age = wall - bursts[i]!.born;
      if (bursts[i]!.age > BURST_SPREAD + spring.duration) bursts.splice(i, 1);
    }
    const state = {
      time,
      viewProjection: cameraAt(time, aspect, calm ? 0 : 1).viewProjection,
      baseShape: baseShape(time, segments),
      segments,
      pattern: 'auto' as const,
      origins,
      bursts,
      pointer: {
        position: [sx.get(), sy.get()] as const,
        velocity: [sx.getVelocity() * aspect, sy.getVelocity()] as const,
        strength: push.get() * (calm ? 0.4 : 1),
        radius,
      },
      keep: calm ? 0 : Math.pow(0.8, dt * 60),
    };
    const out = output;
    const chain = pipeline;
    frame(gpu, (f) => chain.encode(f, out, state));
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    cancelFrame(render);
    controls?.stop();
    observer.disconnect();
    container.removeEventListener('pointermove', onMove);
    container.removeEventListener('pointerleave', onLeave);
    container.removeEventListener('pointerdown', onClick);
    for (const v of [sx, sy, push, x, y, target, playhead]) v.destroy();
    gpu?.dispose(); // resize 구독 등 GPU 자원 일괄 해제
  };

  const start = async () => {
    const next = await init({ requiredLimits: { maxStorageBuffersInVertexStage: 1 } });
    if (disposed) return next.dispose();
    gpu = next;
    output = surface(gpu, canvas, { dpr: [1, 1.5] });
    const count = window.innerWidth < 768 ? PARTICLE_COUNTS['65k'] : PARTICLE_COUNTS['262k'];
    pipeline = createPipeline(gpu, { count, look: { ...DEFAULT_LOOK, exposure: 0.85, streak: calm ? 0 : 0.016 } });
    pipeline.setSpring(spring, bakeStagger(DEFAULT_STAGGER.spread, DEFAULT_STAGGER.ease), DEFAULT_STAGGER.spread);
    await pipeline.prewarm(output);
    if (disposed) return;
    const chain = pipeline;
    output.onResize(({ width, height, dpr }) => {
      size = [width, height];
      radius = Math.min(Math.max((Math.min(width, height) / dpr) * 0.17, 56), 150);
      chain.resize([width, height], dpr);
    });
    observer.observe(container);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onClick);
    const timeline = SHAPES.flatMap((shape, k) => [
      shape.id,
      [playhead, [k * SEGMENT, (k + 1) * SEGMENT], { duration: SEGMENT, ease: 'linear' }],
    ]) as AnimationSequence;
    controls = animate(timeline, { repeat: Infinity });
    if (calm) controls.speed = 0.6;
    motionFrame.render(render, true);
  };

  return { ready: start(), dispose };
}
