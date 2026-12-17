import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import cues from '../public/reel_cues.json';

// Reels: «AI ва кундалик ҳаёт». Овоз (JaysonKhan) = reel_cues.json вақтлари билан синхрон.
const F = 'Arial, "Segoe UI", sans-serif';
const C = {mint: '#7cf0c9', yellow: '#ffd93d', pink: '#ff7b9c', blue: '#9fb4ff', navy: '#0a1030'};
const FPS = 30;
const s2f = (s: number) => Math.round(s * FPS);

type Word = {w: string; start: number; end: number};
type Phrase = {text: string; start: number; end: number; words: Word[]};
const PH = cues.phrases as Phrase[];

const useSpring = (delay = 0, damping = 12, stiffness = 130) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness}});
};

// Саҳна кириш/чиқиш (юмшоқ)
const Scene: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sc = interpolate(f, [0, 10], [0.94, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{opacity: o, transform: `scale(${sc})`}}>{children}</AbsoluteFill>;
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
  const hue = interpolate(f, [0, 372], [0, 1]);
  const dots = Array.from({length: 22}, (_, i) => {
    const x = (i * 163) % 1080;
    const speed = 0.6 + (i % 5) * 0.35;
    const y = 1920 - ((i * 211 + f * speed * 2.2) % 2000);
    const r = 6 + (i % 4) * 5;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: [C.mint, C.yellow, C.pink, C.blue][i % 4], opacity: 0.25}} />;
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(${165 + hue * 25}deg, #0a1030, #2a1f6b ${60 + hue * 20}%, #4b2a86)`}}>
      {dots}
    </AbsoluteFill>
  );
};

// ------------------------------------------------ 1. ҲУК
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const orb = useSpring(0, 9, 90);
  const p1 = PH[0].words.concat(PH[1].words);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540 - 190, top: 360, width: 380, height: 380, transform: `scale(${orb * (1 + 0.04 * Math.sin(f / 4))})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #c9d6ff, #7a63ff 55%, #2a1f6b)', boxShadow: '0 0 120px 30px rgba(124,240,201,0.45)'}} />
        <div style={{position: 'absolute', inset: -30, borderRadius: '50%', border: '8px dashed rgba(255,255,255,0.45)', transform: `rotate(${f * 2}deg)`}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: F, fontWeight: 900, fontSize: 170}}>AI</div>
      </div>
      <div style={{position: 'absolute', top: 820, width: '100%', padding: '0 70px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 22px', fontFamily: F, fontWeight: 900, lineHeight: 1.05}}>
        {p1.map((w, i) => {
          const at = s2f(w.start);
          const p = spring({frame: f - at, fps: FPS, config: {damping: 10, stiffness: 160}});
          const last = i >= p1.length - 2;
          const shake = last && t > 2.5 && t < 3.0 ? Math.sin(f * 3) * 4 : 0;
          return (
            <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 70}px) rotate(${shake}deg) scale(${0.7 + 0.3 * p})`, fontSize: last ? 104 : 84, color: last ? C.yellow : 'white', textShadow: '0 8px 30px rgba(0,0,0,0.45)'}}>
              {w.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------ 2. ХАРИТА
const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const card = useSpring(0);
  const draw = interpolate(f, [8, 38], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const pin = useSpring(36, 6, 150);
  const path = 'M150,640 C 250,560 300,420 420,430 S 600,560 690,430 S 790,260 860,220';
  const len = 1200;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 100, top: 360, width: 880, height: 760, borderRadius: 48, background: 'rgba(18,22,58,0.85)', border: '3px solid rgba(255,255,255,0.18)', overflow: 'hidden', transform: `scale(${card}) translateY(${(1 - card) * 60}px)`, boxShadow: '0 30px 80px rgba(0,0,0,0.45)'}}>
        <svg width={880} height={760} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 9}, (_, i) => <line key={'h' + i} x1={0} x2={880} y1={i * 95} y2={i * 95} stroke="rgba(255,255,255,0.07)" strokeWidth={3} />)}
          {Array.from({length: 10}, (_, i) => <line key={'v' + i} y1={0} y2={760} x1={i * 100} x2={i * 100} stroke="rgba(255,255,255,0.07)" strokeWidth={3} />)}
          <path d="M0,300 L880,520" stroke="rgba(159,180,255,0.18)" strokeWidth={34} />
          <path d="M300,0 L520,760" stroke="rgba(159,180,255,0.18)" strokeWidth={34} />
          <g transform="translate(0,60)">
            <path d={path} stroke="rgba(0,0,0,0.35)" strokeWidth={26} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
            <path d={path} stroke={C.mint} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
            <circle cx={150} cy={640} r={24} fill="white" stroke={C.mint} strokeWidth={10} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 860 - 70, top: 220 + 60 - 100 + (1 - pin) * -120, transform: `scale(${pin})`, fontSize: 0}}>
          <div style={{width: 70, height: 70, borderRadius: '50% 50% 50% 0', background: C.pink, transform: 'rotate(-45deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}} />
        </div>
        <div style={{position: 'absolute', left: 36, top: 32, background: C.mint, color: C.navy, fontFamily: F, fontWeight: 900, fontSize: 44, padding: '10px 28px', borderRadius: 40}}>Харита</div>
        <div style={{position: 'absolute', right: 36, bottom: 36, background: 'white', color: C.navy, fontFamily: F, fontWeight: 900, fontSize: 52, padding: '14px 34px', borderRadius: 36, opacity: interpolate(f, [34, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `translateY(${(1 - Math.min(1, Math.max(0, (f - 34) / 12))) * 30}px)`}}>Энг тез йўл</div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------ 3. КЛАВИАТУРА
const KeyboardScene: React.FC = () => {
  const f = useCurrentFrame();
  const card = useSpring(0);
  const typed = 'Хайрли ';
  const n = Math.min(typed.length, Math.floor(f / 2.2));
  const chips = ['тонг', 'кун', 'кеч'];
  const rows = [['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'з', 'х'], ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д'], ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б']];
  const hot = Math.floor(f / 5) % 27;
  const chipIn = interpolate(f, [18, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  let k = 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 80, top: 340, width: 920, height: 860, borderRadius: 48, background: 'rgba(18,22,58,0.9)', border: '3px solid rgba(255,255,255,0.18)', transform: `scale(${card}) translateY(${(1 - card) * 60}px)`, boxShadow: '0 30px 80px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 36, top: 30, background: C.yellow, color: C.navy, fontFamily: F, fontWeight: 900, fontSize: 44, padding: '10px 28px', borderRadius: 40}}>Клавиатура</div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 140, height: 110, borderRadius: 28, background: 'rgba(255,255,255,0.1)', fontFamily: F, fontWeight: 800, fontSize: 64, color: 'white', display: 'flex', alignItems: 'center', padding: '0 30px'}}>
          {typed.slice(0, n)}<span style={{width: 6, height: 70, background: C.mint, marginLeft: 6, opacity: Math.floor(f / 8) % 2 ? 0 : 1}} />
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 280, display: 'flex', gap: 20, opacity: chipIn}}>
          {chips.map((c, i) => (
            <div key={c} style={{flex: 1, textAlign: 'center', padding: '20px 0', borderRadius: 26, fontFamily: F, fontWeight: 900, fontSize: 52, background: i === 0 ? C.mint : 'rgba(255,255,255,0.14)', color: i === 0 ? C.navy : 'white', transform: `scale(${i === 0 ? 1 + 0.05 * Math.sin(f / 3) : 1}) translateY(${(1 - chipIn) * 24}px)`}}>{c}</div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 440, display: 'flex', flexDirection: 'column', gap: 18}}>
          {rows.map((r, ri) => (
            <div key={ri} style={{display: 'flex', justifyContent: 'center', gap: 12}}>
              {r.map((ch) => {
                const idx = k++;
                const on = idx === hot;
                return <div key={ch} style={{width: 78, height: 96, borderRadius: 18, background: on ? C.yellow : 'rgba(255,255,255,0.16)', color: on ? C.navy : 'white', fontFamily: F, fontWeight: 800, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: on ? 'translateY(6px) scale(0.96)' : 'none'}}>{ch}</div>;
              })}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------ 4. ВИДЕО ТАВСИЯСИ
const FeedScene: React.FC = () => {
  const f = useCurrentFrame();
  const phone = useSpring(0);
  const scroll = interpolate(f, [10, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const heart = useSpring(52, 6, 170);
  const cols = [[C.pink, '#7a3cff'], [C.mint, '#2a7bff'], [C.yellow, '#ff5d6c']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540 - 270, top: 300, width: 540, height: 940, borderRadius: 64, background: '#0b0f2e', border: '10px solid #cfd6ff', overflow: 'hidden', transform: `scale(${phone}) translateY(${(1 - phone) * 60}px)`, boxShadow: '0 30px 90px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: -scroll * 880, height: 3 * 880}}>
          {cols.map((c, i) => (
            <div key={i} style={{height: 880, padding: 26, boxSizing: 'border-box'}}>
              <div style={{width: '100%', height: '100%', borderRadius: 40, background: `linear-gradient(160deg, ${c[0]}, ${c[1]})`, position: 'relative'}}>
                <div style={{position: 'absolute', left: '50%', top: '42%', width: 0, height: 0, marginLeft: -40, marginTop: -50, borderTop: '50px solid transparent', borderBottom: '50px solid transparent', borderLeft: '86px solid rgba(255,255,255,0.92)'}} />
                <div style={{position: 'absolute', left: 30, bottom: 40, width: 260, height: 20, borderRadius: 10, background: 'rgba(255,255,255,0.85)'}} />
                <div style={{position: 'absolute', left: 30, bottom: 80, width: 180, height: 20, borderRadius: 10, background: 'rgba(255,255,255,0.55)'}} />
              </div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', right: 34, bottom: 220, width: 90, height: 90, transform: `scale(${heart})`, color: C.pink, fontSize: 96, lineHeight: '90px', textAlign: 'center', fontFamily: F, fontWeight: 900, textShadow: '0 6px 20px rgba(0,0,0,0.4)'}}>♥</div>
      </div>
      <div style={{position: 'absolute', left: 540 - 210, top: 1190, width: 420, textAlign: 'center', background: C.pink, color: 'white', fontFamily: F, fontWeight: 900, fontSize: 46, padding: '12px 0', borderRadius: 40, transform: `scale(${useSpring(44)})`}}>Сизга тавсия</div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------ 5. ФИНАЛ
const Finale: React.FC = () => {
  const f = useCurrentFrame();
  const orb = useSpring(0, 8, 80);
  const t1 = useSpring(12, 10, 120);
  const t2 = useSpring(28, 10, 120);
  const burst = Array.from({length: 14}, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const r = interpolate(f, [0, 40], [0, 360 + (i % 3) * 60], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
    return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r - 10, top: 700 + Math.sin(a) * r - 10, width: 20, height: 20, borderRadius: '50%', background: [C.mint, C.yellow, C.pink, C.blue][i % 4], opacity: interpolate(f, [0, 10, 50], [0, 1, 0.2], {extrapolateRight: 'clamp'})}} />;
  });
  return (
    <AbsoluteFill>
      {burst}
      <div style={{position: 'absolute', left: 540 - 220, top: 480, width: 440, height: 440, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #c9d6ff, #7a63ff 55%, #2a1f6b)', boxShadow: '0 0 140px 40px rgba(124,240,201,0.5)', transform: `scale(${orb * (1 + 0.03 * Math.sin(f / 4))})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: F, fontWeight: 900, fontSize: 200}}>AI</div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 80, color: 'white', transform: `translateY(${(1 - t1) * 60}px)`, opacity: t1, textShadow: '0 8px 30px rgba(0,0,0,0.45)'}}>Сунъий интеллект</div>
      <div style={{position: 'absolute', top: 1140, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 52, color: C.mint, opacity: t2, transform: `translateY(${(1 - t2) * 40}px)`}}>Moonlight AI</div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------ СУБТИТР (сўзма-сўз)
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const active = PH.slice(2).find((p) => t >= p.start - 0.1 && t <= p.end + 0.25);
  if (!active) return null;
  const pop = Math.min(1, (t - (active.start - 0.1)) / 0.12);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1330, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 18px', opacity: pop, transform: `translateY(${(1 - pop) * 24}px)`}}>
      {active.words.map((w, i) => {
        const on = t >= w.start && t < w.end;
        return <span key={i} style={{fontFamily: F, fontWeight: 900, fontSize: 70, color: on ? C.navy : 'white', background: on ? C.yellow : 'rgba(10,16,48,0.72)', padding: '6px 20px', borderRadius: 22, transform: `scale(${on ? 1.08 : 1})`}}>{w.w}</span>;
      })}
    </div>
  );
};

export const ReelAI: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const sc = (a: number, b: number, el: React.ReactNode) => (
    <Sequence from={s2f(a)} durationInFrames={s2f(b - a)}>
      <Scene dur={s2f(b - a)}>{el}</Scene>
    </Sequence>
  );
  return (
    <AbsoluteFill style={{fontFamily: F}}>
      <Background />
      <Audio src={staticFile('jayson_reel_norm.mp3')} volume={1} />
      <Sequence from={0} durationInFrames={s2f(3.75)}><Hook /></Sequence>
      {sc(3.65, 5.2, <MapScene />)}
      {sc(5.1, 7.3, <KeyboardScene />)}
      {sc(7.2, 9.75, <FeedScene />)}
      {sc(9.65, 12.4, <Finale />)}
      <Captions />
      {/* юқори прогресс ва белги */}
      <div style={{position: 'absolute', top: 120, left: 60, right: 60, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.2)'}}>
        <div style={{width: `${(f / durationInFrames) * 100}%`, height: '100%', borderRadius: 5, background: C.mint}} />
      </div>
      <div style={{position: 'absolute', top: 150, left: 60, fontFamily: F, fontWeight: 800, fontSize: 38, color: 'rgba(255,255,255,0.85)'}}>Moonlight AI</div>
    </AbsoluteFill>
  );
};
