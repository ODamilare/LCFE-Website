import Link from "next/link";
import { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "ghost" | "light"; className?: string };

const styles = {
  primary: "bg-forest-800 text-white hover:bg-forest-900",
  secondary: "border border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white",
  light: "bg-white text-forest-900 hover:bg-mist",
  ghost: "border border-white/40 text-white hover:bg-white/10",
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
