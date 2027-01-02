'use client';

import { cn } from '@/lib/utils';
import React, {
  useRef,
  useState,
  useContext,
  createContext,
} from 'react';

interface SpotlightProps {
  children: React.ReactNode;
  className?: string;
  ProximitySpotlight?: boolean;
  HoverFocusSpotlight?: boolean;
  CursorFlowGradient?: boolean;
}

interface SpotlightItemProps {
  children: React.ReactNode;
  className?: string;
}

interface SpotLightContextType {
  ProximitySpotlight: boolean;
  HoverFocusSpotlight: boolean;
  CursorFlowGradient: boolean;
}

const SpotLightContext = createContext<SpotLightContextType | undefined>(undefined);

export const useSpotlight = () => {
  const context = useContext(SpotLightContext);
  if (!context) {
    throw new Error('useSpotlight must be used within a SpotlightProvider');
  }
  return context;
};

export const Spotlight = ({
  children,
  className,
  ProximitySpotlight = true,
  HoverFocusSpotlight = false,
  CursorFlowGradient = false,
}: SpotlightProps) => {
  return (
    <SpotLightContext.Provider
      value={{
        ProximitySpotlight,
        HoverFocusSpotlight,
        CursorFlowGradient,
      }}
    >
      <div className={cn('group relative z-10 rounded-md gap-2', className)}>
        {children}
      </div>
    </SpotLightContext.Provider>
  );
};

export function SpotLightItem({ children, className }: SpotlightItemProps) {
  const { HoverFocusSpotlight, ProximitySpotlight, CursorFlowGradient } = useSpotlight();
  const boxWrapper = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    const { currentTarget, clientX, clientY } = event;
    const { left, top } = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--spotlight-local-x', `${clientX - left}px`);
    currentTarget.style.setProperty('--spotlight-local-y', `${clientY - top}px`);
    currentTarget.style.setProperty('--spotlight-client-x', `${clientX}px`);
    currentTarget.style.setProperty('--spotlight-client-y', `${clientY}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onMouseEnter={() => CursorFlowGradient && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={boxWrapper}
      className={cn(
        className,
        'relative rounded-lg justify-center items-center p-[1px] bg-white/[0.08] overflow-hidden'
      )}
    >
      {isHovered && (
        <div
          className='pointer-events-none absolute opacity-0 z-50 rounded-xl w-full h-full group-hover:opacity-100 transition duration-300'
          style={{
            background:
              'radial-gradient(250px circle at var(--spotlight-local-x, 0px) var(--spotlight-local-y, 0px), rgba(255, 255, 255, 0.08), transparent 80%)',
          }}
        />
      )}
      {HoverFocusSpotlight && (
        <div
          className='absolute opacity-0 group-hover:opacity-100 z-10 inset-0 bg-fixed rounded-lg pointer-events-none'
          style={{
            background:
              'radial-gradient(circle at var(--spotlight-client-x, 0px) var(--spotlight-client-y, 0px), rgba(255, 255, 255, 0.06) 0%, transparent 20%) fixed',
          }}
        />
      )}
      {ProximitySpotlight && (
        <div
          className='absolute inset-0 z-0 bg-fixed rounded-lg pointer-events-none'
          style={{
            background:
              'radial-gradient(circle at var(--spotlight-client-x, 0px) var(--spotlight-client-y, 0px), rgba(255, 255, 255, 0.04) 0%, transparent 20%) fixed',
          }}
        />
      )}
      {children}
    </div>
  );
}

