'use client';

import { useRef, useState } from 'react';
import { getTTSSettings } from '@/lib/ttsStore';
import { getShell } from '@/lib/ttsShell';

interface TTSParagraphProps {
  children: React.ReactNode;
}

export default function TTSParagraph({ children }: TTSParagraphProps) {
  const [hovered, setHovered] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const pRef = useRef<HTMLParagraphElement>(null);

  function getText(): string {
    return pRef.current?.textContent ?? '';
  }

  async function handleStart() {
    const text = getText().trim();
    if (!text) return;

    const { voiceId, rate, pitch } = getTTSSettings();
    const shell = await getShell();
    // Stop whatever is currently playing (resets the previous block's speaking state via onError)
    shell.stop();
    shell.speak(text, {
      voiceId: voiceId ?? '',
      speed: rate,
      pitch,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  }

  function handleStop() {
    getShell().then((shell) => shell.stop());
    setSpeaking(false);
  }

  return (
    <span
      className="block relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Paragraph content — rendered as a <p> so prose styling still applies */}
      <p
        ref={pRef}
        className={
          hovered || speaking
            ? 'speak-outline rounded-lg border-2 px-3 py-1 -mx-3 -my-1 transition-all duration-200'
            : 'transition-all duration-200'
        }
      >
        {children}
      </p>

      {/* Controls — shown while hovered or speaking */}
      {(hovered || speaking) && (
        <span className="flex gap-2 mt-1 mb-1">
          {!speaking ? (
            <button
              onClick={handleStart}
              className="px-3 py-0.5 text-xs font-semibold rounded border border-speak/60 text-speak bg-speak/10 hover:bg-speak/20 transition-colors"
            >
              ▶ Start
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="px-3 py-0.5 text-xs font-semibold rounded border border-speak/60 text-speak bg-speak/10 hover:bg-speak/20 transition-colors"
            >
              ■ Stop
            </button>
          )}
          {speaking && (
            <span className="text-xs text-speak self-center animate-pulse">
              speaking…
            </span>
          )}
        </span>
      )}
    </span>
  );
}
