import React from 'react';

interface StreamlinePixelLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official Streamline Pixel icon: Real Estate Building
 * From: https://www.streamlinehq.com/icons/pixel?ref=Awwwards&utm_source=awwwards-honors&utm_medium=partner&utm_campaign=pixel-yellow&tab=all
 * License: Creative Commons Attribution 4.0 International (CC BY 4.0) Streamline
 */
export const StreamlinePixelLogo: React.FC<StreamlinePixelLogoProps> = ({
  className = 'w-7 h-7',
  size = 28,
}) => {
  return (
    <div
      className="inline-flex items-center justify-center p-1.5 rounded-xl bg-[#FFDE00] border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] shrink-0"
      title="Streamline Pixel Yellow - https://streamlinehq.com/icons/pixel"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
        aria-hidden="true"
      >
        <desc>Real Estate Building 2 Streamline Pixel Icon - streamlinehq.com</desc>
        <g fill="#18181b">
          <path d="M27.43 30.47V3.04h-1.52V1.52h1.52v1.52h1.52V0H3.05v3.04h1.52V1.52H6.1v1.52H4.57v27.43H1.52V32h28.96v-1.53ZM22.86 1.52h1.52v1.52h-1.52Zm-3.05 0h1.52v1.52h-1.52Zm-3.05 0h1.53v1.52h-1.53Zm-3.05 0h1.53v1.52h-1.53Zm-3.04 0h1.52v1.52h-1.52Zm-3.05 0h1.52v1.52H7.62Zm3.05 28.95H6.1V25.9h4.57Zm0 -6.09H6.1v-1.53h4.57Zm4.57 6.09h-3.05v-7.62h3.05Zm4.57 0h-3.05v-7.62h3.05Zm6.1 0h-4.58V25.9h4.58Zm0 -6.09h-4.58v-1.53h4.58Zm0 -3.05H6.1V4.57h19.81Z" />
          <path d="M24.38 13.71h-4.57v6.1h4.57Zm-1.52 3.05h-1.53v-1.52h1.53Z" />
          <path d="M24.38 12.19v-6.1h-4.57v6.1Zm-3.05 -4.57h1.53v1.52h-1.53Z" />
          <path d="M18.29 13.71h-4.58v6.1h4.58Zm-1.53 3.05h-1.52v-1.52h1.52Z" />
          <path d="M18.29 12.19v-6.1h-4.58v6.1Zm-3.05 -4.57h1.52v1.52h-1.52Z" />
          <path d="M12.19 13.71H7.62v6.1h4.57Zm-1.52 3.05H9.14v-1.52h1.53Z" />
          <path d="M12.19 12.19v-6.1H7.62v6.1ZM9.14 7.62h1.53v1.52H9.14Z" />
        </g>
      </svg>
    </div>
  );
};
