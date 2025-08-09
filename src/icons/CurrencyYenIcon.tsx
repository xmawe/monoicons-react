import React, { forwardRef } from 'react';
import { IconProps } from '../types';

/**
 * CurrencyYenIcon component
 * 
 * @param props - Icon props including size, color, strokeWidth, and other SVG attributes
 * @param ref - Forward ref to the SVG element
 */
export const CurrencyYenIcon = forwardRef<SVGSVGElement, IconProps>(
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
         <path d="M12.0001 20.5V11.5M12.0001 11.5L18.5002 3.5M12.0001 11.5L5.50024 3.5M18.0001 11.5H6.0001M17.0001 15.5H7.0001" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/> 
      </svg>
    );
  }
);

CurrencyYenIcon.displayName = 'CurrencyYenIcon';