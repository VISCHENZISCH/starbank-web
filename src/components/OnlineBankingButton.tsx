import { onlineBankingUrl } from "@/lib/env";
import { Icon } from "./Icon";

const tones = {
  accent: "btn-accent",
  dark: "btn-primary",
  "on-dark": "btn-on-dark",
};

type Props = { tone?: keyof typeof tones; className?: string };

export function OnlineBankingButton({ tone = "dark", className = "" }: Props) {
  return (
    <a href={onlineBankingUrl} rel="noopener noreferrer" className={`${tones[tone]} ${className}`}>
      <Icon name="lock" className="size-5 shrink-0" />
      Ma banque en ligne
    </a>
  );
}
