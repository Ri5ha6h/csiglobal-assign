import React, { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "section" | "div";
  children: ReactNode;
};

export function Card({ as = "div", children, className, ...props }: CardProps) {
  const Component = as;
  return (
    <Component className={["portal-card", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </Component>
  );
}
