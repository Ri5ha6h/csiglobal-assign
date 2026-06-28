import Link from "next/link";
import React, { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary: "bg-moss text-white shadow-soft hover:bg-ink focus:ring-moss/25",
  secondary: "border border-ink/15 bg-white/55 text-ink hover:border-clay hover:text-clay focus:ring-clay/20",
  ghost: "border border-transparent text-ink hover:border-ink/15 hover:bg-white/45 focus:ring-moss/20"
};

type ButtonVariant = keyof typeof variants;

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

function buttonClassName(variant: ButtonVariant, className?: string) {
  return [
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-black transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { children, className, variant = "primary" } = props;
  const classes = buttonClassName(variant, className);

  if ("href" in props && props.href) {
    const { href, children: linkChildren, className: _linkClassName, variant: _linkVariant, ...linkProps } = props;
    return (
      <Link className={classes} href={href} {...linkProps}>
        {linkChildren}
      </Link>
    );
  }

  const { children: buttonChildren, className: _buttonClassName, variant: _buttonVariant, ...buttonProps } = props as NativeButtonProps;
  return (
    <button className={classes} {...buttonProps}>
      {buttonChildren}
    </button>
  );
}
