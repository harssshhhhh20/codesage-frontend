type CardProps = {
  children: React.ReactNode;
  className?: string;
};

function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        relative
        overflow-hidden

        rounded-[32px]

        bg-gradient-to-b
        from-[#141419]
        via-[#101014]
        to-[#0B0B10]

        border border-zinc-800/80

        p-8

        shadow-xl
        shadow-black/30

        transition-all duration-300 ease-out

        hover:border-zinc-700
        hover:shadow-violet-950/10
        hover:-translate-y-1

        ${className}
      `}
    >
      <div
        className="
          absolute
          -top-24
          -right-24
          h-60
          w-60
          rounded-full
          bg-violet-500/5
          blur-3xl
          pointer-events-none
        "
      />
      <div
        className="
          absolute
          -bottom-32
          -left-32
          h-72
          w-72
          rounded-full
          bg-blue-500/5
          blur-3xl
          pointer-events-none
        "
      />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}

export default Card;