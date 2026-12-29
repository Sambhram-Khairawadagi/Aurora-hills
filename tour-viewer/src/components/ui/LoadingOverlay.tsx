export function LoadingOverlay({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#102F26] text-[#F7F4ED] overflow-hidden">
      <img
        src="/township/gallery/drone-overview.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-28 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#102F26] via-[#102F26]/75 to-[#102F26]/65" />
      <div className="relative flex flex-col items-center gap-4 px-6 text-center max-w-md">
        <img
          src="/township/logo.png"
          alt="The Aurora Hills"
          className="h-16 md:h-20 brightness-0 invert drop-shadow"
        />
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#BE9B61] font-semibold">
          Hosa Lifestyle · Hosa Dharwad
        </p>
        <p className="text-xs text-[#F7F4ED]/80">
          Loading the illustrated township…
        </p>
        <div className="w-44 h-[2px] bg-[#F7F4ED]/20 rounded-full overflow-hidden mt-1">
          <div className="h-full w-2/3 bg-[#BE9B61] rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
