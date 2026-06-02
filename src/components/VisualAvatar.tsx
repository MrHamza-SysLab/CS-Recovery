import React from 'react';
import { Emotion } from '../types';

interface VisualAvatarProps {
  character: 'hassan' | 'fatima' | 'player';
  emotion?: Emotion;
  size?: 'sm' | 'md' | 'lg';
}

export const VisualAvatar: React.FC<VisualAvatarProps> = ({
  character,
  emotion = 'neutral',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 md:w-28 md:h-28',
    lg: 'w-36 h-36 md:w-44 md:h-44'
  };

  // Face color palettes
  const skins = {
    hassan: '#dcb18a', // warm middle eastern skin tone
    fatima: '#dfbe9d', // female desk officer skin tone
    player: '#f3c49e'  // player manager skin tone
  };

  // SVG drawing logic based on character and emotion
  const getAvatarSVG = () => {
    switch (character) {
      case 'hassan':
        return (
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background Circle */}
            <circle cx="50" cy="50" r="48" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="2.5" />
            
            {/* Suit & Collar */}
            <path d="M25 85 C25 65, 75 65, 75 85" fill="#1e293b" />
            <path d="M40 70 L50 82 L60 70" fill="#ffffff" />
            {/* Silk red tie for prime status */}
            <path d="M48 76 L52 76 L54 90 L46 90 Z" fill="#b91c1c" />
            
            {/* Face */}
            <circle cx="50" cy="48" r="26" fill={skins.hassan} />
            
            {/* Elite Silver Hair & Beard profile */}
            <path d="M24 45 C20 28, 80 28, 76 45 C73 35, 27 35, 24 45 Z" fill="#475569" />
            {/* Beard */}
            <path d="M27 48 C27 68, 73 68, 73 48 C70 65, 30 65, 27 48 Z" fill="#475569" />
            {/* Premium Glasses */}
            <rect x="34" y="42" width="12" height="7" rx="2" stroke="#0f172a" strokeWidth="2" fill="rgba(255,255,255,0.2)" />
            <rect x="54" y="42" width="12" height="7" rx="2" stroke="#0f172a" strokeWidth="2" fill="rgba(255,255,255,0.2)" />
            <line x1="46" y1="45" x2="54" y2="45" stroke="#0f172a" strokeWidth="2" />

            {/* Eyebrows matching emotion */}
            {emotion === 'angry' || emotion === 'frustrated' ? (
              <>
                {/* Angry slanted eyebrows */}
                <line x1="31" y1="36" x2="45" y2="40" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <line x1="69" y1="36" x2="55" y2="40" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : emotion === 'sad' ? (
              <>
                {/* Sad worried brows */}
                <line x1="33" y1="39" x2="44" y2="36" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <line x1="67" y1="39" x2="56" y2="36" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Neutral regular eyebrows */}
                <line x1="33" y1="37" x2="44" y2="37" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <line x1="67" y1="37" x2="56" y2="37" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
              </>
            )}

            {/* Eyes */}
            <circle cx="40" cy="45" r="2.5" fill="#0f172a" />
            <circle cx="60" cy="45" r="2.5" fill="#0f172a" />

            {/* Mouth matching emotion */}
            {(emotion === 'angry' || emotion === 'frustrated') ? (
              <path d="M40 60 C42 54, 58 54, 60 60" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            ) : emotion === 'sad' ? (
              <path d="M42 59 Q50 54 58 59" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            ) : (emotion === 'happy' || emotion === 'relieved') ? (
              <path d="M40 54 Q50 63 60 54" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            ) : (
              <line x1="43" y1="57" x2="57" y2="57" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
        );

      case 'fatima':
        return (
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background Circle */}
            <circle cx="50" cy="50" r="48" fill="#fffaf5" stroke="#1e3a8a" strokeWidth="2.5" />
            
            {/* Corporate Vest */}
            <path d="M25 85 C25 68, 75 68, 75 85" fill="#3b82f6" />
            <path d="M42 70 L50 82 L58 70" fill="#f8fafc" />
            {/* Gold ID Card Badge */}
            <rect x="30" y="74" width="8" height="10" rx="1" fill="#eab308" />
            <line x1="32" y1="77" x2="36" y2="77" stroke="#1e293b" strokeWidth="1" />
            
            {/* Face */}
            <circle cx="50" cy="46" r="24" fill={skins.fatima} />
            
            {/* Hijab/Scarf with elegant corporate styling */}
            <path d="M24 40 C22 20, 78 20, 76 40 C76 65, 24 65, 24 40 Z" fill="#1e3a8a" opacity="0.9" />
            <path d="M26 40 C28 24, 72 24, 74 40 C74 54, 26 54, 26 40 Z" fill="#2563eb" />
            <circle cx="50" cy="46" r="21" fill={skins.fatima} />

            {/* Eyes */}
            {emotion === 'sad' || emotion === 'frustrated' ? (
              <>
                {/* Sad/scared slanted eyes */}
                <path d="M36 44 Q40 47 43 44" stroke="#1e293b" strokeWidth="2.5" fill="none" />
                <path d="M57 44 Q60 47 64 44" stroke="#1e293b" strokeWidth="2.5" fill="none" />
                {/* Slanted concerned brows */}
                <path d="M34 38 Q40 35 44 39" stroke="#1e293b" strokeWidth="2" fill="none" />
                <path d="M56 39 Q60 35 66 38" stroke="#1e293b" strokeWidth="2" fill="none" />
              </>
            ) : (
              <>
                <circle cx="41" cy="43" r="2" fill="#1e293b" />
                <circle cx="59" cy="43" r="2" fill="#1e293b" />
                <path d="M35 37 Q41 34 45 37" stroke="#1e293b" strokeWidth="1.5" fill="none" />
                <path d="M55 37 Q59 34 65 37" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              </>
            )}

            {/* Mouth */}
            {emotion === 'sad' || emotion === 'frustrated' ? (
              <path d="M43 56 Q50 51 57 56" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            ) : emotion === 'happy' ? (
              <path d="M42 52 Q50 60 58 52" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            ) : (
              <line x1="44" y1="53" x2="56" y2="53" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            )}
            
            {/* Blushing cheeks for extra stress/shyness detail */}
            {(emotion === 'sad' || emotion === 'slow') && (
              <>
                <circle cx="34" cy="48" r="3" fill="#fca5a5" opacity="0.5" />
                <circle cx="66" cy="48" r="3" fill="#fca5a5" opacity="0.5" />
              </>
            )}
          </svg>
        );

      case 'player':
      default:
        return (
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background Circle */}
            <circle cx="50" cy="50" r="48" fill="#f0fdfa" stroke="#1e3a8a" strokeWidth="2.5" />
            
            {/* Elegant Double Breasted Service Suit */}
            <path d="M22 88 C22 68, 78 68, 78 88" fill="#1e3a8a" />
            <path d="M38 72 L50 85 L62 72" fill="#f1f5f9" />
            <path d="M47 77 L53 77 L53 88 L47 88 Z" fill="#0284c7" /> {/* Blue Tie */}
            <path d="M22 88 L40 73 L43 88" fill="#172554" />
            <path d="M78 88 L60 73 L57 88" fill="#172554" />
            <circle cx="33" cy="81" r="1.5" fill="#eab308" />
            <circle cx="67" cy="81" r="1.5" fill="#eab308" />
            
            {/* Face */}
            <circle cx="50" cy="46" r="23" fill={skins.player} />
            
            {/* Neat Professional Haircut */}
            <path d="M25 40 C25 24, 75 24, 75 40 C75 32, 25 32, 25 40 Z" fill="#1e293b" />
            
            {/* Eyebrows (confident, neutral) */}
            <line x1="35" y1="37" x2="45" y2="36" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
            <line x1="65" y1="37" x2="55" y2="36" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

            {/* Dedicated Confident Eyes */}
            <circle cx="41" cy="43" r="2" fill="#1e293b" />
            <circle cx="59" cy="43" r="2" fill="#1e293b" />
            
            {/* Professional friendly smile */}
            <path d="M43 53 Q50 59 57 53" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative shrink-0 select-none ${sizeClasses[size]}`}>
      {getAvatarSVG()}
    </div>
  );
};
