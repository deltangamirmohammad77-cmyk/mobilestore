export default function ProductArt({ product }) {
  const color = product.colors?.[0] || "#2b2d31";
  const dark = "#0b1930";

  if (product.type === "smartphone") {
    const apple = product.brand === "Apple";
    return (
      <svg viewBox="0 0 120 240" className="art" aria-hidden="true">
        <rect x="14" y="6" width="92" height="228" rx="18" fill={color} />
        <rect x="19" y="11" width="82" height="218" rx="14" fill={dark} />
        <rect
          x="46"
          y="17"
          width="28"
          height="7"
          rx="3.5"
          fill={color}
          opacity="0.7"
        />
        <rect
          x="26"
          y="40"
          width="68"
          height="3"
          rx="1.5"
          fill="#2864b8"
          opacity="0.8"
        />
        <rect
          x="26"
          y="52"
          width="40"
          height="3"
          rx="1.5"
          fill="#ffffff"
          opacity="0.25"
        />
        <rect x="26" y="150" width="68" height="64" rx="10" fill="#142c4d" />
        {apple ? (
          <circle cx="60" cy="182" r="9" fill="#2864b8" opacity="0.7" />
        ) : (
          <rect
            x="48"
            y="172"
            width="24"
            height="20"
            rx="6"
            fill="#2864b8"
            opacity="0.7"
          />
        )}
      </svg>
    );
  }

  const shapes = {
    earbuds: (
      <>
        <circle cx="40" cy="50" r="18" fill={color} />
        <rect x="34" y="62" width="12" height="38" rx="6" fill={color} />
        <circle cx="80" cy="50" r="18" fill={color} />
        <rect x="74" y="62" width="12" height="38" rx="6" fill={color} />
        <rect x="30" y="105" width="60" height="30" rx="14" fill="#e8eef5" />
      </>
    ),
    charger: (
      <>
        <rect x="35" y="30" width="50" height="60" rx="10" fill={color} />
        <rect x="45" y="12" width="8" height="18" fill="#9fb0c8" />
        <rect x="67" y="12" width="8" height="18" fill="#9fb0c8" />
      </>
    ),
    powerbank: (
      <>
        <rect x="25" y="20" width="70" height="100" rx="14" fill={color} />
        <rect x="38" y="36" width="44" height="6" rx="3" fill="#2864b8" />
        <rect
          x="38"
          y="50"
          width="30"
          height="6"
          rx="3"
          fill="#ffffff"
          opacity="0.3"
        />
      </>
    ),
    cable: (
      <path
        d="M20 110 C40 20, 80 130, 100 30"
        stroke={color}
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
    ),
    case: (
      <>
        <rect x="25" y="8" width="70" height="124" rx="16" fill={color} />
        <rect x="34" y="16" width="28" height="28" rx="8" fill={dark} />
      </>
    ),
    glass: (
      <>
        <rect
          x="28"
          y="10"
          width="64"
          height="120"
          rx="12"
          fill="#d5e3f3"
          opacity="0.7"
          stroke="#2864b8"
          strokeWidth="2"
        />
      </>
    ),
    holder: (
      <>
        <rect x="50" y="10" width="20" height="60" rx="8" fill={color} />
        <rect x="30" y="70" width="60" height="60" rx="14" fill={color} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 120 140" className="art" aria-hidden="true">
      {shapes[product.kind] || shapes.case}
    </svg>
  );
}
