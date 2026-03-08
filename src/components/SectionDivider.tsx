interface SectionDividerProps {
  from: string;
  to: string;
  flip?: boolean;
}

export default function SectionDivider({ from, to, flip = false }: SectionDividerProps) {
  return (
    <div
      className="relative h-16 sm:h-24 -mt-1"
      style={{ background: to }}
    >
      <svg
        viewBox="0 0 1440 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`absolute top-0 left-0 w-full h-full ${flip ? "scale-x-[-1]" : ""}`}
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L0,60 Q360,100 720,60 Q1080,20 1440,60 L1440,0 Z"
          fill={from}
        />
      </svg>
    </div>
  );
}
