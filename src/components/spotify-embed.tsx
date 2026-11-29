export function SpotifyEmbed({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <iframe
        title="One True Place von Fhin auf Spotify"
        src="https://open.spotify.com/embed/track/4rwH4gveIx3S7LmTBFCA3L?utm_source=generator"
        height={152}
        loading="lazy"
        className="h-[152px] w-full rounded-xl bg-[#0e1411]"
        style={{ border: 0, display: "block" }}
        allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
      <figcaption className="mt-3 text-sm tracking-wide">Musik, die bewegt</figcaption>
    </figure>
  );
}
