import { useState } from "react";

/** X-style heart: a clean outline that fills pink-red (#F91880) with a small pop when turned on. */
export function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg className="heart-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Heart toggle for stories (cards and reader). Selected = filled pink heart, aria-pressed. */
export function FavoriteButton({
  title,
  favorite,
  onToggle,
  className = "card-heart",
  label = false,
}: {
  title: string;
  favorite: boolean;
  onToggle: () => void;
  className?: string;
  label?: boolean;
}) {
  // The pop only plays when the reader turns it on, not when a card first appears already favorited.
  const [pop, setPop] = useState(0);
  return (
    <button
      type="button"
      className={`${className}${favorite ? " on" : ""}${pop ? " pop" : ""}`}
      aria-pressed={favorite}
      aria-label={favorite ? `Remove ${title} from Favorites` : `Add ${title} to Favorites`}
      title={favorite ? "In Favorites. Tap to remove." : "Add to Favorites"}
      data-pop={pop || undefined}
      onAnimationEnd={() => setPop(0)}
      onClick={(e) => {
        e.stopPropagation();
        if (!favorite) setPop((n) => n + 1);
        onToggle();
      }}
    >
      <span className="heart-wrap">
        <HeartIcon filled={favorite} />
      </span>
      {label ? <span className="fav-label">{favorite ? "Favorited" : "Favorite"}</span> : null}
    </button>
  );
}
