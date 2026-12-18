import { useState } from "react";
import { slikaJela } from "./slike";

function SlikaJela({ naziv, className = "" }) {
  const [neuspeh, setNeuspeh] = useState(false);
  const izvor = slikaJela(naziv);

  if (!izvor || neuspeh) {
    return (
      <div className={`slika-zamena ${className}`} aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M8 25h32a16 16 0 0 1-32 0z" fill="currentColor" />
          <rect x="6" y="22.5" width="36" height="3" rx="1.5" fill="currentColor" />
          <path
            d="M17 18c0-2.5 2.5-3 2.5-5.5M24 18c0-2.5 2.5-3 2.5-5.5M31 18c0-2.5 2.5-3 2.5-5.5"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={izvor}
      alt={naziv}
      loading="lazy"
      onError={() => setNeuspeh(true)}
    />
  );
}

export default SlikaJela;
