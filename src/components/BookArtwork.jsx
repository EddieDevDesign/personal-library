const artworkThemes = ["violet", "wine", "forest", "slate", "sepia"];

function getArtworkTheme(genre) {
  const hash = Array.from(genre.toLowerCase()).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );

  return artworkThemes[hash % artworkThemes.length];
}

export default function BookArtwork({ genre }) {
  const theme = getArtworkTheme(genre);

  return (
    <div className={`book-artwork artwork-${theme}`} aria-hidden="true">
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.3"
        />

        <circle
          cx="50"
          cy="50"
          r="36"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="2 5"
          opacity="0.4"
        />

        <rect
          x="29"
          y="18"
          width="42"
          height="64"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        <path
          d="M36 18V82M41 28H64M41 72H64"
          stroke="currentColor"
          strokeWidth="1"
        />

        <path
          d="M52 35L63 50L52 65L41 50Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path d="M52 41V59M45 50H59" stroke="currentColor" strokeWidth="1" />

        <circle cx="52" cy="50" r="3" fill="currentColor" />

        <path
          d="M12 50H20M16 46V54M80 50H88M84 46V54"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
