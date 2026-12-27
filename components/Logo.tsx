"use client";

import React, { useId } from "react";

interface LogoProps {
  size?: number | string;
  className?: string;
  showContainer?: boolean;
  animated?: boolean;
}

export default function Logo({
  size = 40,
  className = "",
  showContainer = true,
  animated = false,
}: LogoProps) {
  // Unique per instance, so a hidden logo can't break another one's gradient
  const gradientId = `as-blue-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const dimension = typeof size === "number" ? `${size}px` : size;
  const style = { width: dimension, height: dimension };

  const monogram = (
    <>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <path
        fill={showContainer ? "#FFFFFF" : "currentColor"}
        fillRule="evenodd"
        d="M150 146H202L288 366H234L217 320H135L118 366H64ZM176 208L151 276H201Z"
      />
      <path
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={48}
        d="M436 170H336A40 40 0 0 0 296 210V216A40 40 0 0 0 336 256H384A40 40 0 0 1 424 296V302A40 40 0 0 1 384 342H304"
      />
    </>
  );

  if (showContainer) {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-[#16233F] to-[#0A1020] overflow-hidden border border-white/10 group-hover:border-blue-400/40 transition-all duration-300 ${className}`}
        style={style}
      >
        {/* Cropped viewBox keeps the letters large at navbar sizes */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="26 26 460 460"
          aria-hidden="true"
          className={`w-full h-full ${animated ? "transition-transform duration-500 group-hover:scale-105" : ""}`}
        >
          {monogram}
        </svg>
      </div>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={`inline-block ${className}`}
      style={style}
    >
      {monogram}
    </svg>
  );
}
