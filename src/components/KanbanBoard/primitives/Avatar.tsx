import React from "react";
import clsx from "clsx";

/**
 * Props for Avatar component
 */
interface AvatarProps {
  /** Person’s name (used to derive initials) */
  name?: string;
  /** Optional image URL for profile picture */
  src?: string;
  /** Size in Tailwind units (default: 8 => 2rem) */
  size?: number;
  /** Background color override */
  bgColor?: string;
  /** Optional aria-label for accessibility */
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Get initials from name (e.g. "Jane Smith" → "JS")
 */
const getInitials = (name: string): string => {
  if (!name) return "?";
  return name
    .split(" ")
    .map(part => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Avatar component - container for avatar image and fallback
 */
export const Avatar: React.FC<AvatarProps> = ({
  name,
  src,
  size = 8,
  bgColor = "bg-primary-500",
  ariaLabel,
  className,
  children
}) => {
  const initials = getInitials(name ?? "");

  return (
    <div
      role="img"
      aria-label={ariaLabel ?? name ?? "User avatar"}
      className={clsx(
        "relative flex items-center justify-center rounded-full text-white font-medium select-none overflow-hidden",
        bgColor,
        className
      )}
      style={{
        width: `${size * 0.25}rem`,
        height: `${size * 0.25}rem`,
        fontSize: `${size * 0.25 * 0.4}rem`,
      }}
    >
      {children ? (
        children
      ) : src ? (
        <img
          src={src}
          alt={name ?? "User"}
          className="w-full h-full object-cover"
          onError={(e) => {
            // fallback if image fails to load
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
};

/**
 * AvatarImage component for shadcn/ui compatibility
 */
export const AvatarImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={clsx("w-full h-full object-cover", className)}
    onError={(e) => {
      // fallback if image fails to load
      (e.currentTarget as HTMLImageElement).style.display = "none";
    }}
  />
);

/**
 * AvatarFallback component for shadcn/ui compatibility
 */
export const AvatarFallback: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => (
  <div className={clsx("flex items-center justify-center w-full h-full", className)}>
    {children}
  </div>
);
