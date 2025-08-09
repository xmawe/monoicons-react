import React from "react";

/**
 * Common props interface for all icon components
 */
export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /**
   * Size of the icon in pixels. Sets both width and height.
   * @default 24
   */
  size?: number;

  /**
   * Color of the icon. Can be any valid CSS color value.
   * @default "currentColor"
   */
  color?: string;

  /**
   * Stroke width for outlined icons.
   * @default 2
   */
  strokeWidth?: number;
}

/**
 * Base icon component props that includes forwardRef support
 */
export type IconComponent = React.ForwardRefExoticComponent<
  IconProps & React.RefAttributes<SVGSVGElement>
>;
