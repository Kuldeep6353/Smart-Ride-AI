export interface VoiceProfile {
  id: string;
  name: string;
  hindiName: string;
  description: string;
  pitch: number;
  rate: number;
  emoji: string;
}

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: "arjun",
    name: "Arjun",
    hindiName: "अर्जुन",
    description: "Gehri, shant aur vishwasniya aawaz",
    pitch: 0.6,
    rate: 0.82,
    emoji: "🧔",
  },
  {
    id: "ravi",
    name: "Ravi",
    hindiName: "रवि",
    description: "Dost jaisi, saral aur meethi aawaz",
    pitch: 1.0,
    rate: 0.9,
    emoji: "😊",
  },
  {
    id: "vikram",
    name: "Vikram",
    hindiName: "विक्रम",
    description: "Mazboot, aadeshpurn aur spasht aawaz",
    pitch: 0.5,
    rate: 0.78,
    emoji: "💪",
  },
  {
    id: "dev",
    name: "Dev",
    hindiName: "देव",
    description: "Jawan, utsaahi aur tez aawaz",
    pitch: 1.3,
    rate: 1.05,
    emoji: "⚡",
  },
];

const STORAGE_KEY = "smartride_voice_profile";

export function getSelectedProfile(): VoiceProfile {
  const saved = localStorage.getItem(STORAGE_KEY);
  const found = VOICE_PROFILES.find((p) => p.id === saved);
  return found ?? VOICE_PROFILES[1];
}

export function setSelectedProfile(id: string) {
  localStorage.setItem(STORAGE_KEY, id);
}

export function speak(text: string, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) {
    console.warn("SpeechSynthesis not supported");
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const profile = getSelectedProfile();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "hi-IN";
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1.0;

  const setVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) => v.lang === "hi-IN" || v.lang.startsWith("hi")
    );
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }
  };

  setVoice();

  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      setVoice();
    };
  }

  if (onEnd) {
    utterance.onend = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

export function speakWithProfile(text: string, profile: VoiceProfile) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "hi-IN";
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1.0;

  const setVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) => v.lang === "hi-IN" || v.lang.startsWith("hi")
    );
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }
  };

  setVoice();
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = setVoice;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
