import React, { useEffect, useState } from 'react';
import izabelaPhoto from '../../assets/images/izabela-piekut.jpg';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1400);
    const doneTimer = setTimeout(() => onFinish(), 1800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-light-primary px-6 text-center text-light-on-primary transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src={izabelaPhoto}
        alt="Ms. Izabela Piekut"
        className="h-24 w-24 rounded-full object-cover object-top shadow-lg ring-4 ring-white/25"
      />

      <h1 className="mt-5 font-headline text-2xl font-semibold tracking-tight">
        Every Child Can Learn
      </h1>
      <p className="mt-1.5 text-xs font-medium text-light-on-primary-container">
        Ms. Izabela Piekut, M.Ed • North Vancouver, BC
      </p>

      <div className="mt-8 flex items-center gap-1.5">
        <span className="h-2 w-2 animate-bounce rounded-full bg-white/80 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-white/80 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-white/80" />
      </div>
    </div>
  );
};
