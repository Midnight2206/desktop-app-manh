import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "default" | "primary" | "secondary" | "success" | "danger";

type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function joinClasses(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

const variantClass: Record<ButtonVariant, string> = {
  default:
    "border-white/70 bg-white/90 text-slate-700 shadow-[0_12px_26px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-white hover:bg-white dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:shadow-[0_16px_30px_rgba(2,6,23,0.36)] dark:hover:border-slate-700/90 dark:hover:bg-slate-900",
  primary:
    "border-indigo-400/40 bg-[linear-gradient(135deg,#2563eb,#4f46e5)] text-white shadow-[0_16px_28px_rgba(79,70,229,0.34)] hover:-translate-y-0.5 hover:brightness-105 dark:border-indigo-300/20 dark:shadow-[0_18px_32px_rgba(37,99,235,0.32)]",
  secondary:
    "border-slate-300/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.98),rgba(226,232,240,0.92))] text-slate-700 shadow-[0_12px_22px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-slate-200 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[linear-gradient(135deg,rgba(30,41,59,0.98),rgba(15,23,42,0.95))] dark:text-slate-100 dark:shadow-[0_16px_30px_rgba(2,6,23,0.32)] dark:hover:border-slate-600",
  success:
    "border-emerald-400/45 bg-[linear-gradient(135deg,#10b981,#059669)] text-white shadow-[0_16px_28px_rgba(16,185,129,0.28)] hover:-translate-y-0.5 hover:brightness-105",
  danger:
    "border-rose-400/40 bg-[linear-gradient(135deg,#f43f5e,#e11d48)] text-white shadow-[0_16px_28px_rgba(244,63,94,0.26)] hover:-translate-y-0.5 hover:brightness-105",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3.5 text-xs",
  md: "min-h-11 px-4.5 text-sm",
  lg: "min-h-12 px-5.5 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "md", className = "", type = "button", ...rest }, ref) => {
    const classes = joinClasses(
      "inline-flex shrink-0 items-center justify-center gap-2 rounded-[18px] border font-semibold tracking-[0.01em] transition-[transform,box-shadow,background-color,border-color,color,opacity,filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-px disabled:pointer-events-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:shadow-none disabled:opacity-55 disabled:saturate-75 dark:focus-visible:ring-offset-slate-950",
      variantClass[variant],
      sizeClass[size],
      className,
    );

    return <button ref={ref} type={type} className={classes} {...rest} />;
  },
);

Button.displayName = "Button";
