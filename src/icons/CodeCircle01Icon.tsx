import React, { forwardRef } from 'react';
import { IconProps } from '../types';

/**
 * CodeCircle01Icon component
 * 
 * @param props - Icon props including size, color, strokeWidth, and other SVG attributes
 * @param ref - Forward ref to the SVG element
 */
export const CodeCircle01Icon = forwardRef<SVGSVGElement, IconProps>(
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
         <path d="M14.5 15L17.5 12L14.5 9M9.5 9L6.5 12L9.5 15M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/> 
      </svg>
    );
  }
);

CodeCircle01Icon.displayName = 'CodeCircle01Icon';