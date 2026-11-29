import type { ReactNode } from "react";

export function PhotoSlot({
  caption,
  className,
  captionClassName,
  children,
}: {
  caption: string;
  className?: string;
  captionClassName?: string;
  children?: ReactNode;
}) {
  return (
    <figure className={className}>
      <div className="flex flex-1 items-center justify-center">{children}</div>
      <figcaption className={captionClassName}>
        <span className="block text-[0.68rem] tracking-[0.22em] uppercase">Bildplatzhalter</span>
        <span className="mt-2 block text-sm leading-5">{caption}</span>
      </figcaption>
    </figure>
  );
}
