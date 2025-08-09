import React, { forwardRef } from 'react';
import { IconProps } from '../types';

/**
 * BluetoothConnectIcon component
 * 
 * @param props - Icon props including size, color, strokeWidth, and other SVG attributes
 * @param ref - Forward ref to the SVG element
 */
export const BluetoothConnectIcon = forwardRef<SVGSVGElement, IconProps>(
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
         <path d="M3 7L15 17L9 22V2L15 7L3 17M18 12H18.01M15 12H15.01M21 12H21.01" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/> 
      </svg>
    );
  }
);

BluetoothConnectIcon.displayName = 'BluetoothConnectIcon';