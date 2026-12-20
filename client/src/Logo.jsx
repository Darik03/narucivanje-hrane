function Logo() {
  return (
    <span className="logo">
      <svg className="logo-znak" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#b4643c" />
        <path d="M10 25h28a14 14 0 0 1-28 0z" fill="#fffaf2" />
        <rect x="8" y="23" width="32" height="3" rx="1.5" fill="#fffaf2" />
        <path
          d="M17 19c0-2.5 2.5-3 2.5-5.5M24 19c0-2.5 2.5-3 2.5-5.5M31 19c0-2.5 2.5-3 2.5-5.5"
          stroke="#fffaf2"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo-tekst">
        Poru<em>chi</em>
      </span>
    </span>
  );
}

export default Logo;
