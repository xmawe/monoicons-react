import React, { forwardRef } from 'react';
import { IconProps } from '../types';

/**
 * Rss01Icon component
 * 
 * @param props - Icon props including size, color, strokeWidth, and other SVG attributes
 * @param ref - Forward ref to the SVG element
 */
export const Rss01Icon = forwardRef<SVGSVGElement, IconProps>(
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
         <path d="M4 11C6.38695 11 8.67613 11.9482 10.364 13.636C12.0518 15.3239 13 17.6131 13 20M4 4C8.24346 4 12.3131 5.68571 15.3137 8.68629C18.3143 11.6869 20 15.7565 20 20M6 19C6 19.5523 5.55228 20 5 20C4.44772 20 4 19.5523 4 19C4 18.4477 4.44772 18 5 18C5.55228 18 6 18.4477 6 19Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/> 
      </svg>
    );
  }
);

Rss01Icon.displayName = 'Rss01Icon';