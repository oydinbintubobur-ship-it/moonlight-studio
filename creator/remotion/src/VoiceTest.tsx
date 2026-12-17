import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import voice from '../public/voice_cues.json';

// Диктор овози + субтитр, ҳар бир жумла аниқ вақтда (cues.json бўйича).
// Овоз манбаи (локал TTS ёки кейин ElevenLabs) алмашса, фақат voice_*.wav файли алмашади.
const FONT = 'Arial, "Segoe UI", sans-serif';

export const VoiceTest: React.FC<{audio?: string}> = ({audio = 'voice_local.wav'}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* асл мультфильм: ўз куйи паст овозда */}
      <OffthreadVideo src={staticFile('ep1_robot_10s.mp4')} volume={0.25} />
      <Audio src={staticFile(audio)} volume={1} />
      {voice.cues.map((c, i) => {
        const from = Math.round(c.start * fps);
        const end = Math.min(durationInFrames, Math.round(c.end * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)}>
            <Caption text={c.text} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 4], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 1460, width: '100%', display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{background: 'rgba(10,14,40,0.88)', color: 'white', fontFamily: FONT, fontWeight: 800, fontSize: 54, padding: '22px 36px', borderRadius: 28, maxWidth: 900, textAlign: 'center', lineHeight: 1.25}}>
        {text}
      </div>
    </div>
  );
};
