import { motion } from 'framer-motion';

interface XiaoZhiProps {
  mood?: 'normal' | 'happy' | 'thinking' | 'sad';
  size?: number;
}

export default function XiaoZhi({ mood = 'normal', size = 100 }: XiaoZhiProps) {
  const eyeOffset = mood === 'happy' ? -2 : mood === 'sad' ? 2 : 0;
  const mouthCurve = mood === 'happy' ? -8 : mood === 'sad' ? 4 : 0;

  return (
    <motion.div
      className="relative inline-block"
      style={{ width: size, height: size }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className="drop-shadow-md"
      >
        <line x1="50" y1="15" x2="50" y2="5" stroke="#2C2C2C" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="50" cy="3" r="4" fill="#7B68EE" stroke="#2C2C2C" strokeWidth="2" />
        <ellipse cx="50" cy="55" rx="38" ry="35" fill="#E8F4FD" stroke="#2C2C2C" strokeWidth="2.5" />
        <rect x="28" y="30" width="44" height="30" rx="8" fill="#FFFFFF" stroke="#2C2C2C" strokeWidth="2" />
        <g transform={`translate(0, ${eyeOffset})`}>
          <ellipse cx="40" cy="42" rx="5" ry="6" fill="#2C2C2C" />
          <ellipse cx="60" cy="42" rx="5" ry="6" fill="#2C2C2C" />
          <circle cx="41" cy="40" r="2" fill="#FFFFFF" />
          <circle cx="61" cy="40" r="2" fill="#FFFFFF" />
        </g>
        <path
          d={`M 42 52 Q 50 ${52 + mouthCurve} 58 52`}
          stroke="#2C2C2C"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="32" cy="50" rx="4" ry="3" fill="#FFB6C1" opacity="0.5" />
        <ellipse cx="68" cy="50" rx="4" ry="3" fill="#FFB6C1" opacity="0.5" />
        <ellipse cx="18" cy="58" rx="6" ry="10" fill="#E8F4FD" stroke="#2C2C2C" strokeWidth="2" transform="rotate(-20 18 58)" />
        <ellipse cx="82" cy="58" rx="6" ry="10" fill="#E8F4FD" stroke="#2C2C2C" strokeWidth="2" transform="rotate(20 82 58)" />
        <ellipse cx="42" cy="88" rx="8" ry="5" fill="#C0C0C0" stroke="#2C2C2C" strokeWidth="2" />
        <ellipse cx="58" cy="88" rx="8" ry="5" fill="#C0C0C0" stroke="#2C2C2C" strokeWidth="2" />
      </svg>
    </motion.div>
  );
}
