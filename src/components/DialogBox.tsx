import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DialogBoxProps {
  text: string;
  speaker?: string;
  showNext?: boolean;
  onNext?: () => void;
  typingSpeed?: number;
}

export default function DialogBox({
  text,
  speaker = '小智',
  showNext = true,
  onNext,
  typingSpeed = 35,
}: DialogBoxProps) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, typingSpeed);
    return () => clearInterval(timer);
  }, [text, typingSpeed]);

  const handleClick = () => {
    if (!isComplete) {
      setDisplayText(text);
      setIsComplete(true);
    } else if (showNext && onNext) {
      onNext();
    }
  };

  return (
    <motion.div
      className="sketch-dialog p-4 md:p-5 cursor-pointer select-none"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      onClick={handleClick}
    >
      <div className="flex items-start gap-3">
        <span className="text-sm font-bold text-detective-purple shrink-0 mt-0.5">
          {speaker}:
        </span>
        <p className="text-base md:text-lg leading-relaxed text-sketch-ink min-h-[3rem]">
          {displayText}
          {!isComplete && (
            <span className="inline-block w-0.5 h-5 bg-detective-purple ml-0.5 animate-pulse align-middle" />
          )}
        </p>
      </div>
      <AnimatePresence>
        {isComplete && showNext && (
          <motion.div
            className="text-right mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="text-xs text-sketch-pencil">点击继续 ↓</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
