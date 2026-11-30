type Props = { className?: string; variant?: "gold" | "ink" | "seal"; title?: string };
export function Monogram({ className = "", variant = "gold", title }: Props) {
  return <svg className={`monogram monogram--${variant} ${className}`} viewBox="0 0 144 144" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
    <g fill="none" stroke="currentColor">
      <circle cx="72" cy="72" r="58" strokeWidth=".8" opacity=".7"/>
      <circle cx="72" cy="72" r="53" strokeWidth=".45" strokeDasharray="1 2.6" opacity=".65"/>
      <path d="M72 15l3.6 7.2 8 .9-6.1 5.4 1.6 7.7-7.1-4-7.1 4 1.6-7.7-6.1-5.4 8-.9Z" strokeWidth=".8" fill="currentColor"/>
      <path d="M72 124l5-5-5-5-5 5Z" fill="currentColor" strokeWidth=".7"/>
      {[false, true].map(mirror => <g key={String(mirror)} transform={mirror ? "translate(144 0) scale(-1 1)" : undefined}>
        <path d="M59 117C32 105 22 82 30 51" strokeWidth="1.15"/>
        {Array.from({length: 8}, (_, i) => {
          const y = 51 + i * 8.2;
          const x = 30 + Math.max(0,i-2)**2*.85;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${-17+i*9})`}>
            <path d="M0 0Q-12-1-12-13Q-1-9 0 0ZM0 0Q9-4 10-14Q0-10 0 0Z" fill="currentColor" strokeWidth=".35"/>
          </g>;
        })}
      </g>)}
      <path d="M87 48C81 37 59 38 51 50 38 69 71 72 83 83 95 96 77 111 61 102 52 97 48 87 50 80" strokeWidth="4.2" strokeLinecap="round"/>
      <path d="M46 45H67M57 46V98M47 99H69M58 46H78C101 46 102 67 78 72H58M58 72H81C110 72 106 100 79 99H58" strokeWidth="3.35" strokeLinejoin="round"/>
      <path d="M49 80v14M87 48v-9M57 46v52" strokeWidth="1" strokeLinecap="round"/>
      <path d="M44 102c-5 4-9 2-9-3M103 44c5-4 9-2 9 3" strokeWidth=".8"/>
    </g>
  </svg>;
}
