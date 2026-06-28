import React from "react";

type LoadingBlockProps = {
  label?: string;
};

export function LoadingBlock({ label = "Loading" }: LoadingBlockProps) {
  return (
    <div className="portal-card flex items-center gap-3 p-6 text-sm font-black uppercase tracking-[0.24em] text-moss" role="status">
      <span className="h-3 w-3 animate-pulse rounded-full bg-moss" aria-hidden="true" />
      {label}
    </div>
  );
}
