
import React, { useEffect, useState, useMemo } from 'react';

const LAUNCH_IMAGE = "https://files.catbox.moe/f6bygc.jpeg";

export const Launch: React.FC = () => {
  const [phase, setPhase] = useState<'scat' | 'assembling'>('scat');
  
  const rows = 4;
  const cols = 4;
  const piecesCount = rows * cols;
  const pieces = Array.from({ length: piecesCount });

  const randomPositions = useMemo(() => 
    pieces.map(() => {
      const factor = typeof window !== 'undefined' && window.innerWidth < 768 ? 350 : 700;
      return {
        x: (Math.random() - 0.5) * factor * 2.5,
        y: (Math.random() - 0.5) * factor * 2.5,
        rotate: (Math.random() - 0.5) * 720,
        scale: 0.15 + Math.random() * 0.4
      };
    }), [piecesCount]
  );

  useEffect(() => {
    let timeoutId: number;
    const runAnimation = () => {
      setPhase('scat');
      timeoutId = window.setTimeout(() => {
        setPhase('assembling');
        timeoutId = window.setTimeout(() => {
          runAnimation();
        }, 4500); 
      }, 150);
    };
    runAnimation();
    return () => { if (timeoutId) clearTimeout(timeoutId); };
  }, []);

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center py-10 md:py-20 px-4 overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] md:w-[900px] aspect-square bg-prosperidade-red/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl text-center">
        <div className="mb-10 inline-block">
          <span className="bg-prosperidade-red text-white px-10 py-3 rounded-full text-xs font-black uppercase tracking-[0.6em] shadow-2xl shadow-prosperidade-red/40 border border-white/20">
            EM CONSTRUÇÃO
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[400px] md:max-w-[500px] aspect-square bg-gray-50 rounded-[40px] border border-gray-100 shadow-2xl overflow-visible">
          <div className="grid grid-cols-4 grid-rows-4 w-full h-full relative perspective-1000">
            {pieces.map((_, index) => {
              const r = Math.floor(index / cols);
              const c = index % cols;
              const pos = randomPositions[index];
              const isAssembling = phase === 'assembling';

              return (
                <div
                  key={index}
                  className={`relative overflow-hidden border-[0.5px] border-white/10 bg-no-repeat will-change-transform ${isAssembling ? 'transition-all duration-[2800ms] md:duration-[4000ms] cubic-bezier(0.19, 1, 0.22, 1)' : ''}`}
                  style={{
                    backgroundImage: `url(${LAUNCH_IMAGE})`,
                    backgroundSize: '400% 400%',
                    backgroundPosition: `${(c / (cols - 1)) * 100}% ${(r / (rows - 1)) * 100}%`,
                    transform: isAssembling 
                      ? 'translate3d(0, 0, 0) rotate(0deg) scale(1)' 
                      : `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                    opacity: isAssembling ? 1 : 0,
                    zIndex: isAssembling ? 10 : 0,
                    transitionDelay: isAssembling ? `${index * 35}ms` : '0ms'
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-20 px-4">
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-heading font-bold uppercase italic tracking-tighter leading-none mb-10 text-gray-900">
            O NOVO <span className="text-prosperidade-red">MANTO</span>
          </h2>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-8">
              <div className="h-[2px] w-20 md:w-40 bg-prosperidade-red/20"></div>
              <p className="text-xl md:text-5xl text-gray-400 font-black uppercase tracking-[0.6em] italic">
                EM BREVE
              </p>
              <div className="h-[2px] w-20 md:w-40 bg-prosperidade-red/20"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};