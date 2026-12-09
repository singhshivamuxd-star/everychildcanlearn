import React from 'react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full md:flex md:items-center md:justify-center md:bg-gradient-to-br md:from-[#DCE7E5] md:via-[#E7F0EE] md:to-[#D3DCDA] md:p-6">
      {/* Realistic Smartphone Frame on Desktop; 100% full-screen on Mobile */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-light-background md:h-[844px] md:w-[390px] md:rounded-[44px] md:border-[10px] md:border-[#151D1D] md:shadow-[0_25px_65px_-15px_rgba(21,29,29,0.35)]">
        {/* Subtle top speaker/camera notch on desktop */}
        <div className="pointer-events-none hidden md:flex items-center justify-center pt-2 pb-1 bg-light-background z-30">
          <div className="h-5 w-28 rounded-full bg-[#151D1D] flex items-center justify-end pr-3">
            <div className="h-2 w-2 rounded-full bg-[#3F4949]" />
          </div>
        </div>

        {/* App Content Container */}
        <div className="relative flex flex-1 flex-col overflow-hidden">
          {children}
        </div>

        {/* Subtle home indicator bar on desktop */}
        <div className="pointer-events-none hidden md:flex items-center justify-center py-1.5 bg-light-surface-container-lowest border-t border-light-outline-variant/40 z-30">
          <div className="h-1 w-28 rounded-full bg-light-on-surface/20" />
        </div>
      </div>
    </div>
  );
};
