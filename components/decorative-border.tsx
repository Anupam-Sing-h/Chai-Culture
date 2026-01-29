export default function DecorativeBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 20"
      className={`w-64 h-6 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        className="text-chai-gold/50"
      />
      <circle cx="100" cy="10" r="3" className="fill-chai-gold" />
      <circle cx="50" cy="10" r="2" className="fill-chai-gold/60" />
      <circle cx="150" cy="10" r="2" className="fill-chai-gold/60" />
      <circle cx="25" cy="5" r="1.5" className="fill-chai-gold/40" />
      <circle cx="175" cy="5" r="1.5" className="fill-chai-gold/40" />
    </svg>
  )
}
