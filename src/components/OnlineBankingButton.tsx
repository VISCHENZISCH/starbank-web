import { onlineBankingUrl } from "@/lib/env";
import { Icon } from "./Icon";

type Props = { tone?: "accent" | "dark" | "light" | "outline" | "outline-light"; className?: string };

const tones = {
  accent: "btn-accent",
  dark: "btn-primary",
  light: "btn-light",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
};

export function OnlineBankingButton({ tone = "dark", className = "" }: Props) {
  return (
    <a href={onlineBankingUrl} rel="noopener noreferrer" className={`${tones[tone]} ${className}`}>
      <Icon name="shield" className="-my-1.5 size-6 shrink-0" />
      Ma banque en ligne
    </a>
  );
}
