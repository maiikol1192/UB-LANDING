export default function Home() {
  return (
    <div className="relative min-h-screen bg-teal-deep overflow-hidden flex items-center justify-center">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Radial gradient center glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, #02586420 0%, transparent 70%)",
          }}
        />

        {/* Floating hexagonal shapes - urban/geometric motif */}
        <svg
          className="absolute top-[10%] left-[8%] w-32 h-32 opacity-[0.06]"
          style={{ animation: "float 8s ease-in-out infinite" }}
          viewBox="0 0 100 100"
        >
          <polygon
            points="50,2 95,25 95,75 50,98 5,75 5,25"
            fill="none"
            stroke="#4DC335"
            strokeWidth="1.5"
          />
        </svg>

        <svg
          className="absolute top-[60%] right-[12%] w-24 h-24 opacity-[0.05]"
          style={{ animation: "float-delayed 10s ease-in-out infinite" }}
          viewBox="0 0 100 100"
        >
          <polygon
            points="50,2 95,25 95,75 50,98 5,75 5,25"
            fill="none"
            stroke="#4DC335"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="absolute bottom-[15%] left-[15%] w-16 h-16 opacity-[0.04]"
          style={{ animation: "float 12s ease-in-out infinite" }}
          viewBox="0 0 100 100"
        >
          <polygon
            points="50,2 95,25 95,75 50,98 5,75 5,25"
            fill="none"
            stroke="#4DC335"
            strokeWidth="2"
          />
        </svg>

        <svg
          className="absolute top-[25%] right-[30%] w-20 h-20 opacity-[0.03]"
          style={{ animation: "float-delayed 14s ease-in-out infinite" }}
          viewBox="0 0 100 100"
        >
          <polygon
            points="50,2 95,25 95,75 50,98 5,75 5,25"
            fill="none"
            stroke="#4DC335"
            strokeWidth="1"
          />
        </svg>

        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(#4DC335 1px, transparent 1px),
              linear-gradient(90deg, #4DC335 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-2xl mx-auto">
        {/* Rotating hex ring behind logo */}
        <div className="relative mb-10">
          <svg
            className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] opacity-20"
            style={{ animation: "hex-rotate 30s linear infinite" }}
            viewBox="0 0 120 120"
          >
            <polygon
              points="60,5 110,30 110,90 60,115 10,90 10,30"
              fill="none"
              stroke="#4DC335"
              strokeWidth="0.5"
              strokeDasharray="4 8"
            />
          </svg>

          {/* Logo mark — honeycomb "U" */}
          <div
            className="animate-reveal-scale"
            style={{ animationDelay: "0.2s" }}
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              className="drop-shadow-[0_0_30px_rgba(77,195,53,0.3)]"
            >
              <path
                d="M36 4L64 20V52L36 68L8 52V20L36 4Z"
                fill="#025864"
                stroke="#4DC335"
                strokeWidth="2"
              />
              <text
                x="36"
                y="44"
                textAnchor="middle"
                fill="#4DC335"
                fontFamily="Poppins, sans-serif"
                fontWeight="700"
                fontSize="28"
              >
                U
              </text>
            </svg>
          </div>
        </div>

        {/* Brand name */}
        <h1
          className="animate-reveal-up text-5xl md:text-6xl font-bold tracking-[0.2em] text-white mb-2"
          style={{ animationDelay: "0.4s" }}
        >
          URB
          <span className="text-green-brand">BEE</span>
        </h1>

        {/* Tagline */}
        <p
          className="animate-reveal-up text-sm md:text-base tracking-[0.35em] uppercase text-white/40 font-medium mb-16"
          style={{ animationDelay: "0.6s" }}
        >
          El control en un solo lugar
        </p>

        {/* Divider line */}
        <div
          className="animate-reveal-scale mb-12"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-green-brand to-transparent" />
        </div>

        {/* Main message */}
        <h2
          className="animate-reveal-up text-xl md:text-2xl font-semibold text-white/90 mb-4 leading-relaxed"
          style={{ animationDelay: "1s" }}
        >
          Estamos preparando algo
          <br />
          <span
            className="text-green-brand"
            style={{
              background: "linear-gradient(90deg, #4DC335, #7de065, #4DC335)",
              backgroundSize: "200% auto",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              animation: "shimmer 3s linear infinite",
            }}
          >
            para el mundo.
          </span>
        </h2>

        <p
          className="animate-reveal-up text-sm md:text-base text-white/35 max-w-md leading-relaxed mb-16"
          style={{ animationDelay: "1.2s" }}
        >
          Una nueva forma de gestionar tu comunidad está a punto de llegar.
          Pronto revelaremos todo.
        </p>

        {/* Pulse indicator */}
        <div
          className="animate-fade-in flex items-center gap-3"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="absolute inline-flex h-full w-full rounded-full bg-green-brand"
              style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
            />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-brand" />
          </span>
          <span className="text-xs tracking-[0.25em] uppercase text-white/30 font-medium">
            Próximamente
          </span>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to top, #011e22, transparent)",
        }}
      />
    </div>
  );
}
