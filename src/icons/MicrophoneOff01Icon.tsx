import React, { forwardRef } from 'react';
import { IconProps } from '../types';

/**
 * MicrophoneOff01Icon component
 * 
 * @param props - Icon props including size, color, strokeWidth, and other SVG attributes
 * @param ref - Forward ref to the SVG element
 */
export const MicrophoneOff01Icon = forwardRef<SVGSVGElement, IconProps>(
  ({ 
    size = 24, 
    color = "currentColor", 
    strokeWidth = 2,
    ...props 
  }, ref) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
         <path d="M15 9.4V5C15 3.34315 13.6569 2 12 2C10.8224 2 9.80325 2.67852 9.3122 3.66593M12 19V22M12 19C8.13401 19 5 15.866 5 12V10M12 19C15.866 19 19 15.866 19 12V10M8 22H16M2 2L22 22M12 15C10.3431 15 9 13.6569 9 12V9L14.1226 14.12C13.5796 14.6637 12.8291 15 12 15Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/> 
      </svg>
    );
  }
);

MicrophoneOff01Icon.displayName = 'MicrophoneOff01Icon';