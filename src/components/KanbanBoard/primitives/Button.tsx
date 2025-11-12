import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export const Button: React.FC<ButtonProps> = ({ variant = "primary", className, ...props }) => {
  const styles = clsx(
    "px-4 py-2 rounded-md font-medium text-sm transition-colors",
    {
      "bg-primary-600 text-white hover:bg-primary-700": variant === "primary",
      "bg-neutral-200 hover:bg-neutral-300": variant === "secondary",
      "bg-red-500 text-white hover:bg-red-600": variant === "danger"
    },
    className
  );
  return <button className={styles} {...props} />;
};
