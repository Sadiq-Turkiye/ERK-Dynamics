/** LiDAR unit sweeping a scan beam across range rings. */
export function LidarArtwork() {
  return (
    <svg viewBox="0 0 760 650" role="presentation">
      <defs>
        <linearGradient id="lidar-beam" x1="380" y1="500" x2="380" y2="60">
          <stop offset="0" stopColor="#0a8ca3" stopOpacity=".65" />
          <stop offset="1" stopColor="#58d7e8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lidar-halo">
          <stop offset="0" stopColor="#33bfd2" stopOpacity=".18" />
          <stop offset="1" stopColor="#33bfd2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="380" cy="322" r="276" fill="url(#lidar-halo)" />
      <g className="portfolio-lidar-rings">
        <circle cx="380" cy="322" r="245" />
        <circle cx="380" cy="322" r="188" />
        <circle cx="380" cy="322" r="128" />
      </g>
      <g className="portfolio-lidar-crosshair">
        <path d="M80 322h600M380 24v596" />
        <path d="m168 110 424 424M592 110 168 534" />
      </g>
      <path className="portfolio-lidar-beam" d="m337 500 43-432 43 432Z" fill="url(#lidar-beam)" />
      <g className="portfolio-lidar-scan">
        <path d="M380 500 605 238" />
        <circle cx="605" cy="238" r="8" />
      </g>
      <g className="portfolio-lidar-unit">
        <path d="m300 508 28-58h104l28 58-20 76H320Z" />
        <path d="M328 450h104l-18-41h-68Z" />
        <circle cx="380" cy="428" r="12" />
      </g>
    </svg>
  );
}

/** Power core feeding a grid of cells. */
export function PowerArtwork() {
  return (
    <svg viewBox="0 0 760 650" role="presentation">
      <defs>
        <linearGradient id="power-cell" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#71d9e7" stopOpacity=".8" />
          <stop offset="1" stopColor="#0a8ca3" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <g className="portfolio-power-grid">
        {Array.from({ length: 24 }).map((_, index) => {
          const x = 84 + (index % 6) * 96;
          const y = 92 + Math.floor(index / 6) * 86;
          return <path key={index} d={`M${x} ${y}h72l18 35-18 35h-72l-18-35Z`} />;
        })}
      </g>
      <g className="portfolio-power-lines">
        <path d="M96 504h180l64-64h172l62-62h94" />
        <path d="M151 552h228l62-62h176" />
      </g>
      <g className="portfolio-power-core">
        <rect x="282" y="224" width="196" height="224" rx="18" />
        <rect x="313" y="256" width="134" height="114" rx="8" />
        <path d="m390 274-39 57h34l-17 29 51-61h-34Z" />
        <path d="M334 404h92" />
      </g>
      <g className="portfolio-power-pulses">
        <circle cx="96" cy="504" r="6" />
        <circle cx="668" cy="378" r="6" />
        <circle cx="617" cy="490" r="6" />
      </g>
    </svg>
  );
}
