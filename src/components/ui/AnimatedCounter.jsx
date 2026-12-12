import React, { useEffect, useState, useRef } from 'react';
import { useInView, useSpring } from 'framer-motion';

export default function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  className = '',
  numberClassName = '',
  label = '',
  description = ''
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  const spring = useSpring(0, { stiffness: 60, damping: 24 });

  useEffect(() => {
    if (isInView) spring.set(value);
  }, [isInView, spring, value]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(Math.floor(latest));
    });
    return () => unsubscribe();
  }, [spring]);

  return (
    <div ref={ref} className={`space-y-2 ${className}`}>
      <div
        className={`font-heading font-black text-4xl sm:text-5xl tracking-[-0.04em] text-white flex items-baseline leading-none ${numberClassName}`}
      >
        {prefix && <span className="text-[#C9A84C] mr-0.5">{prefix}</span>}
        <span>{displayValue}</span>
        {suffix && <span className="text-[#C9A84C] text-2xl sm:text-3xl ml-0.5">{suffix}</span>}
      </div>

      <div className="w-6 h-px bg-[#C9A84C]" />

      {label && (
        <h4 className="font-heading font-semibold text-sm text-white/95 tracking-tight">
          {label}
        </h4>
      )}
      {description && (
        <p className="text-xs text-white/55 leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
}
