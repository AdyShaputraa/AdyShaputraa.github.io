import type { ProjectVisual as ProjectVisualKey } from "@/content/types";

const line = "var(--border)";
const accent = "var(--accent)";
const background = "var(--background)";
const muted = "var(--muted)";

function WorkOrderGraph() {
  return (
    <g>
      <g className="visual-fade" style={{ animationDelay: "0ms" }}>
        <path d="M120 118 L240 150" stroke={line} strokeWidth="1.5" />
        <path d="M120 242 L240 210" stroke={line} strokeWidth="1.5" />
        <path
          d="M400 150 L520 118"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        <path d="M400 210 L520 242" stroke={line} strokeWidth="1.5" />
      </g>

      <g className="visual-rise" style={{ animationDelay: "80ms" }}>
        <rect
          x="240"
          y="126"
          width="160"
          height="108"
          rx="12"
          fill={background}
          stroke={accent}
          strokeWidth="2"
        />
        <rect
          x="262"
          y="150"
          width="96"
          height="7"
          rx="3.5"
          fill={accent}
          opacity="0.85"
        />
        <rect
          x="262"
          y="168"
          width="116"
          height="7"
          rx="3.5"
          fill={muted}
          opacity="0.35"
        />
        <rect
          x="262"
          y="186"
          width="72"
          height="7"
          rx="3.5"
          fill={muted}
          opacity="0.35"
        />
        <rect
          x="262"
          y="208"
          width="48"
          height="6"
          rx="3"
          fill={accent}
          opacity="0.6"
        />
      </g>

      <g className="visual-fade" style={{ animationDelay: "180ms" }}>
        <circle cx="120" cy="100" r="18" fill={background} stroke={line} />
        <circle cx="120" cy="260" r="18" fill={background} stroke={line} />
        <circle cx="520" cy="100" r="18" fill={accent} />
        <circle cx="520" cy="260" r="18" fill={background} stroke={line} />
      </g>

      <g className="visual-fade" style={{ animationDelay: "260ms" }}>
        <path d="M80 320 H560" stroke={line} strokeDasharray="2 8" />
        <circle cx="120" cy="320" r="4" fill={accent} />
        <circle cx="220" cy="320" r="4" fill={line} />
        <circle cx="320" cy="320" r="4" fill={line} />
        <circle cx="420" cy="320" r="4" fill={line} />
        <circle cx="520" cy="320" r="4" fill={line} />
      </g>
    </g>
  );
}

function ComponentTree() {
  return (
    <g>
      <g className="visual-fade" style={{ animationDelay: "0ms" }}>
        <path d="M320 84 V112 H180 V140" stroke={accent} strokeWidth="1.5" />
        <path d="M320 112 H460 V140" stroke={line} strokeWidth="1.5" />
        <path d="M180 184 V216 H110 V240" stroke={line} strokeWidth="1.5" />
        <path d="M180 184 V216 H250 V240" stroke={line} strokeWidth="1.5" />
        <path d="M460 184 V216 H430 V240" stroke={line} strokeWidth="1.5" />
        <path d="M460 184 V216 H570 V240" stroke={line} strokeWidth="1.5" />
      </g>

      <g className="visual-rise" style={{ animationDelay: "80ms" }}>
        <rect
          x="230"
          y="40"
          width="180"
          height="44"
          rx="8"
          fill={background}
          stroke={accent}
          strokeWidth="2"
        />
        <rect
          x="250"
          y="54"
          width="140"
          height="6"
          rx="3"
          fill={accent}
          opacity="0.8"
        />
        <rect
          x="250"
          y="66"
          width="96"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.35"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "160ms" }}>
        <rect
          x="100"
          y="140"
          width="160"
          height="44"
          rx="8"
          fill={background}
          stroke={accent}
        />
        <rect
          x="120"
          y="154"
          width="90"
          height="6"
          rx="3"
          fill={accent}
          opacity="0.7"
        />
        <rect
          x="120"
          y="166"
          width="60"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.35"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "220ms" }}>
        <rect
          x="380"
          y="140"
          width="160"
          height="44"
          rx="8"
          fill={background}
          stroke={line}
        />
        <rect
          x="400"
          y="154"
          width="100"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.5"
        />
        <rect
          x="400"
          y="166"
          width="70"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.35"
        />
      </g>

      <g className="visual-fade" style={{ animationDelay: "300ms" }}>
        <rect
          x="60"
          y="240"
          width="100"
          height="40"
          rx="8"
          fill={background}
          stroke={line}
        />
        <rect
          x="200"
          y="240"
          width="100"
          height="40"
          rx="8"
          fill={background}
          stroke={line}
        />
        <rect
          x="380"
          y="240"
          width="100"
          height="40"
          rx="8"
          fill={background}
          stroke={line}
        />
        <rect
          x="520"
          y="240"
          width="100"
          height="40"
          rx="8"
          fill={background}
          stroke={line}
        />
        <rect
          x="76"
          y="256"
          width="60"
          height="5"
          rx="2.5"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="216"
          y="256"
          width="48"
          height="5"
          rx="2.5"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="396"
          y="256"
          width="56"
          height="5"
          rx="2.5"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="536"
          y="256"
          width="40"
          height="5"
          rx="2.5"
          fill={muted}
          opacity="0.4"
        />
      </g>

      <g className="visual-fade" style={{ animationDelay: "380ms" }}>
        <path d="M60 320 H580" stroke={line} strokeDasharray="2 8" />
        <rect
          x="60"
          y="332"
          width="120"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.2"
        />
        <rect
          x="200"
          y="332"
          width="80"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.2"
        />
        <rect
          x="300"
          y="332"
          width="50"
          height="6"
          rx="3"
          fill={accent}
          opacity="0.6"
        />
      </g>
    </g>
  );
}

function ModuleGrid() {
  const tiles: Array<{ x: number; y: number; active?: boolean }> = [
    { x: 60, y: 60 },
    { x: 180, y: 60 },
    { x: 300, y: 60 },
    { x: 420, y: 60 },
    { x: 60, y: 140 },
    { x: 180, y: 140, active: true },
    { x: 300, y: 140 },
    { x: 420, y: 140 },
    { x: 60, y: 220 },
    { x: 180, y: 220 },
    { x: 300, y: 220 },
    { x: 420, y: 220 },
  ];

  return (
    <g>
      {tiles.map((tile, index) => (
        <g
          key={index}
          className="visual-rise"
          style={{ animationDelay: `${index * 45}ms` }}
        >
          <rect
            x={tile.x}
            y={tile.y}
            width="100"
            height="60"
            rx="8"
            fill={tile.active ? accent : background}
            fillOpacity={tile.active ? 0.12 : 1}
            stroke={tile.active ? accent : line}
          />
          <rect
            x={tile.x + 14}
            y={tile.y + 16}
            width={tile.active ? 56 : 48}
            height="6"
            rx="3"
            fill={tile.active ? accent : muted}
            opacity={tile.active ? 0.9 : 0.35}
          />
          <rect
            x={tile.x + 14}
            y={tile.y + 30}
            width={tile.active ? 36 : 28}
            height="6"
            rx="3"
            fill={muted}
            opacity="0.25"
          />
        </g>
      ))}
    </g>
  );
}

function DocumentFlow() {
  const cards = [70, 260, 450];

  return (
    <g>
      <g className="visual-rise" style={{ animationDelay: "0ms" }}>
        <circle
          cx="320"
          cy="50"
          r="16"
          fill={background}
          stroke={accent}
          strokeWidth="2"
        />
        <path
          d="M312 50 l6 6 l12 -14"
          stroke={accent}
          strokeWidth="2"
          fill="none"
        />
      </g>
      <g className="visual-fade" style={{ animationDelay: "80ms" }}>
        <path d="M320 66 V90" stroke={line} strokeDasharray="4 5" />
      </g>
      <g className="visual-fade" style={{ animationDelay: "140ms" }}>
        <path d="M190 170 H258" stroke={line} strokeWidth="1.5" />
        <path d="M258 165 l8 5 l-8 5 z" fill={line} />
        <path d="M380 170 H448" stroke={accent} strokeWidth="1.5" />
        <path d="M448 165 l8 5 l-8 5 z" fill={accent} />
      </g>

      {cards.map((x, index) => {
        const active = index === 1;
        return (
          <g
            key={x}
            className="visual-rise"
            style={{ animationDelay: `${200 + index * 80}ms` }}
          >
            <rect
              x={x}
              y="90"
              width="120"
              height="160"
              rx="10"
              fill={background}
              stroke={active ? accent : line}
            />
            <path
              d={`M ${x + 96} 90 V114 H ${x + 120}`}
              stroke={active ? accent : line}
              fill="none"
            />
            <rect
              x={x + 16}
              y="126"
              width="80"
              height="6"
              rx="3"
              fill={active ? accent : muted}
              opacity={active ? 0.8 : 0.4}
            />
            <rect
              x={x + 16}
              y="142"
              width="64"
              height="5"
              rx="2.5"
              fill={muted}
              opacity="0.3"
            />
            <rect
              x={x + 16}
              y="156"
              width="72"
              height="5"
              rx="2.5"
              fill={muted}
              opacity="0.3"
            />
            <rect
              x={x + 16}
              y="170"
              width="48"
              height="5"
              rx="2.5"
              fill={muted}
              opacity="0.3"
            />
            <rect
              x={x + 16}
              y="200"
              width="40"
              height="5"
              rx="2.5"
              fill={active ? accent : muted}
              opacity={active ? 0.6 : 0.3}
            />
          </g>
        );
      })}
    </g>
  );
}

function ModuleTiles() {
  return (
    <g>
      <g className="visual-rise" style={{ animationDelay: "0ms" }}>
        <rect
          x="60"
          y="60"
          width="240"
          height="140"
          rx="12"
          fill={background}
          stroke={accent}
          strokeWidth="2"
        />
        <rect
          x="84"
          y="88"
          width="120"
          height="8"
          rx="4"
          fill={accent}
          opacity="0.8"
        />
        <rect
          x="84"
          y="106"
          width="180"
          height="7"
          rx="3.5"
          fill={muted}
          opacity="0.35"
        />
        <rect
          x="84"
          y="122"
          width="150"
          height="7"
          rx="3.5"
          fill={muted}
          opacity="0.35"
        />
        <rect
          x="84"
          y="152"
          width="60"
          height="24"
          rx="6"
          fill={accent}
          opacity="0.15"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "100ms" }}>
        <rect
          x="320"
          y="60"
          width="100"
          height="140"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="336"
          y="80"
          width="60"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.45"
        />
        <rect
          x="336"
          y="96"
          width="40"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.3"
        />
        <rect
          x="336"
          y="120"
          width="52"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.3"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "160ms" }}>
        <rect
          x="440"
          y="60"
          width="140"
          height="62"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="456"
          y="78"
          width="72"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="456"
          y="94"
          width="46"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.25"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "220ms" }}>
        <rect
          x="440"
          y="138"
          width="140"
          height="62"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="456"
          y="156"
          width="58"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="456"
          y="172"
          width="38"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.25"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "280ms" }}>
        <rect
          x="60"
          y="220"
          width="180"
          height="80"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="78"
          y="242"
          width="80"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="78"
          y="258"
          width="56"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.25"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "340ms" }}>
        <rect
          x="260"
          y="220"
          width="180"
          height="80"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="278"
          y="242"
          width="96"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="278"
          y="258"
          width="64"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.25"
        />
      </g>

      <g className="visual-rise" style={{ animationDelay: "400ms" }}>
        <rect
          x="460"
          y="220"
          width="120"
          height="80"
          rx="12"
          fill={background}
          stroke={line}
        />
        <rect
          x="478"
          y="242"
          width="62"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.4"
        />
        <rect
          x="478"
          y="258"
          width="40"
          height="6"
          rx="3"
          fill={muted}
          opacity="0.25"
        />
      </g>
    </g>
  );
}

export function ProjectVisualArt({ visual }: { visual: ProjectVisualKey }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 640 360"
      className="h-auto w-full"
      data-visual={visual}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {visual === "work-order-graph" ? <WorkOrderGraph /> : null}
      {visual === "component-tree" ? <ComponentTree /> : null}
      {visual === "module-grid" ? <ModuleGrid /> : null}
      {visual === "document-flow" ? <DocumentFlow /> : null}
      {visual === "module-tiles" ? <ModuleTiles /> : null}
    </svg>
  );
}
