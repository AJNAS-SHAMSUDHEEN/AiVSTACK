"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "full" | "horizontal" | "monogram" | "mono-dark" | "mono-light";
  size?: "sm" | "md" | "lg" | "xl";
  lightMode?: boolean;
}

export function Logo({
  className = "",
  variant = "horizontal",
  size = "md",
  lightMode = false,
}: LogoProps) {
  const heightClasses = {
    sm: "h-7 w-auto",
    md: "h-9 w-auto",
    lg: "h-11 w-auto",
    xl: "h-14 w-auto",
  }[size];

  const markSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  }[size];

  if (variant === "monogram") {
    return (
      <Link
        href="/"
        className={`inline-flex items-center shrink-0 ${className}`}
        aria-label="AiVstack Home"
      >
        <Image
          src="/assets/logos/mark.svg"
          alt="AiVstack logo mark"
          width={512}
          height={512}
          className={`${markSizes} object-contain`}
          priority
        />
      </Link>
    );
  }

  if (variant === "full") {
    const stackedHeight = {
      sm: "h-16 w-auto",
      md: "h-24 w-auto",
      lg: "h-28 w-auto",
      xl: "h-36 w-auto",
    }[size];

    return (
      <Link
        href="/"
        className={`inline-flex items-center shrink-0 ${className}`}
        aria-label="AiVstack Home"
      >
        <Image
          src="/assets/logos/logo-stacked.svg"
          alt="AiVstack logo"
          width={600}
          height={440}
          className={`${stackedHeight} object-contain`}
          priority
        />
      </Link>
    );
  }

  let src = lightMode
    ? "/assets/logos/logo-reversed.svg"
    : "/assets/logos/logo-primary.svg";

  if (variant === "mono-dark") {
    src = "/assets/logos/logo-mono-black.svg";
  } else if (variant === "mono-light") {
    src = "/assets/logos/logo-mono-white.svg";
  }

  return (
    <Link
      href="/"
      className={`inline-flex items-center shrink-0 ${className}`}
      aria-label="AiVstack Home"
    >
      <Image
        src={src}
        alt="AiVstack logo"
        width={537}
        height={130}
        className={`${heightClasses} object-contain`}
        priority
      />
    </Link>
  );
}
