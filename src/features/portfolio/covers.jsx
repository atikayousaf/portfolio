/*
 * Cover drawings on an 800 × 600 canvas. They are illustrations, not screenshots.
 * Figures shown here must match the project's data.
 */
import styles from './ProjectArtwork.module.css';

const Label = ({ x, y, children, ...rest }) => (
  <text x={x} y={y} className={styles.label} {...rest}>
    {children}
  </text>
);

const Title = ({ x, y, size, children, ...rest }) => (
  <text x={x} y={y} fontSize={size} className={styles.title} {...rest}>
    {children}
  </text>
);

/** A white rounded pill with a short caption, centred on `x`. */
const Pill = ({ x, y, width, children }) => (
  <g>
    <rect x={x - width / 2} y={y} width={width} height="46" rx="23" fill="#fff" />
    <text x={x} y={y + 30} textAnchor="middle" className={styles.pillText}>
      {children}
    </text>
  </g>
);

function Campaign() {
  const bars = [46, 62, 58, 92, 120, 172, 244];

  return (
    <>
      <Label x="80" y="110">PREESOFT · SUMMER INTERNSHIP</Label>
      <Title x="74" y="232" size="112">211K+</Title>
      <Title x="80" y="284" size="40">organic video views</Title>
      {bars.map((height, index) => (
        <rect
          key={height}
          x={80 + index * 94}
          y={520 - height}
          width="68"
          height={height}
          rx="14"
          className={index === bars.length - 1 ? styles.accent : styles.soft}
        />
      ))}
      <path d="M114 440 L208 420 L302 426 L396 390 L490 358 L584 306 L678 236" className={styles.line} />
      <circle cx="678" cy="236" r="13" className={styles.solid} />
      <Pill x={590} y={130} width={260}>0 bought followers</Pill>
    </>
  );
}

function Anniversary() {
  const confetti = [
    [110, 120, 14], [190, 470, 9], [300, 80, 8], [520, 96, 13], [660, 160, 9],
    [700, 430, 15], [580, 520, 8], [90, 330, 8], [240, 180, 6], [615, 300, 6],
  ];

  return (
    <>
      {confetti.map(([x, y, r], index) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className={index % 2 ? styles.solid : styles.accent} />
      ))}
      <circle cx="400" cy="270" r="182" className={styles.outline} />
      <circle cx="400" cy="270" r="158" className={styles.dashed} />
      <Title x="400" y="352" size="250" textAnchor="middle">9</Title>
      <Label x="400" y="396" textAnchor="middle" style={{ fontSize: 17 }}>
        YEARS OF PREESOFT
      </Label>
      <Title x="400" y="520" size="52" textAnchor="middle">Ascend 2026</Title>
    </>
  );
}

export default { campaign: Campaign, anniversary: Anniversary };
