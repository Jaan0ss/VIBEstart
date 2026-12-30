let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtx) return null;

  if (!audioContext) {
    try {
      audioContext = new AudioCtx();
    } catch {
      return null;
    }
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {
      // Ignora bloqueio automático caso navegador exija outro gesto
    });
  }

  return audioContext;
}

interface ToneOptions {
  frequency: number;
  endFrequency?: number;
  duration: number;
  delay?: number;
  volume?: number;
  type?: OscillatorType;
}

function playTone(ctx: AudioContext, options: ToneOptions) {
  const {
    frequency,
    endFrequency,
    duration,
    delay = 0,
    volume = 0.08,
    type = 'sine',
  } = options;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Som suave ao abrir ou fechar uma etapa */
export function playToggleSound(enabled: boolean, opening: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, {
    frequency: opening ? 380 : 320,
    endFrequency: opening ? 520 : 250,
    duration: 0.09,
    volume: 0.055,
    type: 'triangle',
  });
}

/** Clique discreto ao selecionar uma ferramenta ou exemplo */
export function playSelectSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, {
    frequency: 620,
    endFrequency: 740,
    duration: 0.06,
    volume: 0.045,
    type: 'sine',
  });
}

/** Som gentil quando a resposta ainda precisa de ajustes */
export function playTryAgainSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, { frequency: 280, duration: 0.11, volume: 0.055, type: 'triangle' });
  playTone(ctx, { frequency: 235, duration: 0.14, delay: 0.1, volume: 0.05, type: 'triangle' });
}

/** Som acolhedor quando uma etapa é aprovada */
export function playSuccessSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, { frequency: 523.25, duration: 0.16, delay: 0, volume: 0.065, type: 'triangle' });
  playTone(ctx, { frequency: 659.25, duration: 0.18, delay: 0.09, volume: 0.065, type: 'triangle' });
  playTone(ctx, { frequency: 783.99, duration: 0.28, delay: 0.18, volume: 0.07, type: 'sine' });
}

/** Acorde leve ao concluir todas as 5 etapas */
export function playCompleteAllSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, { frequency: 523.25, duration: 0.24, delay: 0, volume: 0.065, type: 'triangle' });
  playTone(ctx, { frequency: 659.25, duration: 0.24, delay: 0.08, volume: 0.065, type: 'triangle' });
  playTone(ctx, { frequency: 783.99, duration: 0.28, delay: 0.16, volume: 0.07, type: 'triangle' });
  playTone(ctx, { frequency: 1046.5, duration: 0.42, delay: 0.26, volume: 0.075, type: 'sine' });
}
