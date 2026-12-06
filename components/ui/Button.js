import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-rose text-white hover:bg-wine shadow-soft",
  dark: "bg-wine text-white hover:bg-charcoal shadow-soft",
  outline: "border border-rose text-rose hover:bg-rose hover:text-white bg-white/60",
  ghost: "text-wine hover:bg-blush",
};

export default function Button({ href, variant = "primary", className, children, ...props }) {
  const cls = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0", variants[variant], className);
  if (href) return <Link href={href} className={cls} {...props}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}
