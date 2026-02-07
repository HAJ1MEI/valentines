import { Music, Volume2 } from 'lucide-react';

interface MusicToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export default function MusicToggle({ enabled, onToggle }: MusicToggleProps) {
  return (
    <button
      onClick={() => onToggle(!enabled)}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
      aria-label={enabled ? 'Mute music' : 'Play music'}
    >
      {enabled ? (
        <Music className="w-6 h-6 text-pastel-rose" />
      ) : (
        <Volume2 className="w-6 h-6 text-pastel-rose/50" />
      )}
    </button>
  );
}
