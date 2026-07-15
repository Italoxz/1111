"use client";

import { C, F } from "@/lib/designTokens";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}

export function Toggle({ checked, onChange, label, icon: Icon }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition"
      style={{
        border: `1px solid ${checked ? C.red : C.line}`,
        background: checked ? C.redSoft : "transparent",
        color: checked ? C.red : C.textMuted,
        fontFamily: F.mono,
      }}
    >
      <Icon size={13} />
      {label}
      <span className="ml-1 inline-flex h-3.5 w-6 items-center rounded-full transition" style={{ background: checked ? C.red : C.line, padding: 2 }}>
        <span
          className="h-2.5 w-2.5 rounded-full transition"
          style={{
            background: C.textPrimary,
            transform: checked ? "translateX(9px)" : "translateX(0px)",
          }}
        />
      </span>
    </button>
  );
}