import React, { ReactNode } from "react";

type AlertProps = {
  children: ReactNode;
  tone?: "info" | "error" | "success";
};

const tones = {
  info: "border-moss/25 bg-moss/10 text-ink",
  error: "border-clay/30 bg-clay/10 text-clay",
  success: "border-moss/30 bg-moss/10 text-moss"
};

export function Alert({ children, tone = "info" }: AlertProps) {
  return <div className={`rounded-2xl border p-4 text-sm font-bold ${tones[tone]}`}>{children}</div>;
}
