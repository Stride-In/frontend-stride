import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "danger";

export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-stride-ink text-white shadow-stride hover:bg-stride-navy",
    secondary: "bg-stride-soft text-stride-ink hover:bg-white",
    outline: "border-2 border-stride-ink bg-white text-stride-ink hover:bg-stride-soft",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-stride-teal focus:ring-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
