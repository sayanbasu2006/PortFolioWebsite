export function Flourish({ className = "" }: { className?: string }) {
 return <svg className={className} viewBox="0 0 240 32" fill="none" aria-hidden="true">
  <g stroke="currentColor" strokeWidth=".8">
   <path d="M0 16H86C104 16 102 4 95 7C89 10 101 20 113 16M240 16H154C136 16 138 4 145 7C151 10 139 20 127 16" />
   <path d="M75 16C91 16 92 28 101 25M165 16C149 16 148 28 139 25M120 9L127 16L120 23L113 16Z"/>
   <circle cx="120" cy="16" r="2.1" fill="currentColor"/>
  </g>
 </svg>;
}
