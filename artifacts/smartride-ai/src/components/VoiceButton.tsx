import { speak } from "@/lib/voice";

interface VoiceButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function VoiceButton({ text, label = "Sunein", className = "" }: VoiceButtonProps) {
  return (
    <button
      onClick={() => speak(text)}
      title={label}
      className={`flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-200 transition-colors ${className}`}
    >
      <span className="text-base">🔊</span>
      <span>{label}</span>
    </button>
  );
}
