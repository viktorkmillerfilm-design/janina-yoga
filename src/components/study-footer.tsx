import Link from "next/link";
import { NAME } from "@/lib/content";

export function StudyFooter({
  className,
  linkClassName,
}: {
  className?: string;
  linkClassName?: string;
}) {
  return (
    <footer className={className}>
      <p>{NAME} · Yoga, SesselYoga, Shake the Dust</p>
      <Link href="/entwuerfe" className={linkClassName}>
        Alle Richtungen
      </Link>
    </footer>
  );
}
