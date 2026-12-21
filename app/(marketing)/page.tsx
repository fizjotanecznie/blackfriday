import VideoPlayer from "@/components/VideoPlayer";

/**
 * Konfiguracja treści i wideo (placeholdery gotowe do podmiany)
 */
const CONFIG = {
  logoSrc: "/logo.png",
  logoAlt: "fizjotanecznie",
  heading: "ZOBACZ, JAK WYGLĄDA TRENING DLA TANCERZY",
  ctaText: "Zapisy od nowego roku",

  // Wybierz "hls" (stream HLS .m3u8), "embed" (fasada YouTube/Vimeo/Bunny) lub "mp4" (natywny plik MP4)
  videoVariant: "hls" as "hls" | "embed" | "mp4",
  videoSourceHls: "/hls/Mobilny_przod_uda_V1/master.m3u8",
  videoSourceMp4: "https://twoj-cdn.pl/trening-przykladowy.mp4", // [ŹRÓDŁO_WIDEO] dla Wariantu A
  videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ", // [ŹRÓDŁO_WIDEO] dla Wariantu B
  videoPoster: "/hls/Mobilny_przod_uda_V1/Mobilny_przod_uda_V1.png",

  privacyUrl: "https://treningi.fizjotanecznie.pl/pl_PL/polityka-prywatnosci",
  termsUrl: "https://treningi.fizjotanecznie.pl/pl_PL/regulamin",
};

function CtaBanner() {
  return (
    <div
      role="status"
      className="inline-flex min-h-[60px] w-full max-w-[440px] select-none items-center justify-center rounded-xl bg-brand px-8 py-4 text-center text-[19px] font-extrabold uppercase tracking-wide text-white shadow-[0_0_32px_rgba(228,22,121,0.55)] ring-1 ring-inset ring-white/25 sm:min-h-[64px] sm:w-auto sm:min-w-[360px] sm:px-10 sm:text-[21px]"
    >
      <span>{CONFIG.ctaText}</span>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-[1060px] flex-col items-center justify-between px-5 pt-5 pb-6 sm:px-6 sm:pt-8 sm:pb-8">
      <div className="flex w-full flex-col items-center">
        {/* [logo – małe, opcjonalne] */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CONFIG.logoSrc}
          alt={CONFIG.logoAlt}
          width={385}
          height={63}
          loading="eager"
          decoding="async"
          className="mb-4 h-6 w-auto select-none sm:mb-6 sm:h-7"
        />

        {/* WIELKI NAGŁÓWEK (H1) */}
        <h1 className="max-w-[18ch] text-center text-[clamp(2rem,7.2vw,4.5rem)] font-extrabold uppercase leading-[1.03] tracking-[-0.02em] text-white">
          {CONFIG.heading}
        </h1>

        {/* [ CTA – zapisy od nowego roku ] */}
        <div className="mt-5 flex w-full flex-col items-center sm:mt-7">
          <CtaBanner />
        </div>

        {/* ┌──────────── WIDEO 16:9 ────────────┐ */}
        <div className="mt-6 w-full max-w-[min(100%,calc((100svh-250px)*16/9))] sm:mt-8">
          {CONFIG.videoVariant === "hls" ? (
            <VideoPlayer
              variant="hls"
              src={CONFIG.videoSourceHls}
              poster={CONFIG.videoPoster}
            />
          ) : CONFIG.videoVariant === "mp4" ? (
            <VideoPlayer
              variant="mp4"
              src={CONFIG.videoSourceMp4}
              poster={CONFIG.videoPoster}
            />
          ) : (
            <VideoPlayer
              variant="embed"
              embedUrl={CONFIG.videoEmbedUrl}
              poster={CONFIG.videoPoster}
            />
          )}
        </div>

        {/* [ CTA – powtórzone pod wideo ] */}
        <div className="mt-7 flex w-full flex-col items-center sm:mt-9">
          <CtaBanner />
        </div>
      </div>

      {/* stopka: Polityka prywatności · Regulamin */}
      <footer className="mt-10 pt-4 text-center text-xs text-neutral-500">
        <a
          href={CONFIG.privacyUrl}
          className=" underline-offset-4 transition-colors hover:text-neutral-300 hover:underline focus-visible:text-white focus-visible:outline-none"
        >
          Polityka prywatności
        </a>
        <span aria-hidden="true" className="mx-2">
          ·
        </span>
        <a
          href={CONFIG.termsUrl}
          className="underline-offset-4 transition-colors hover:text-neutral-300 hover:underline focus-visible:text-white focus-visible:outline-none"
        >
          Regulamin
        </a>
      </footer>
    </main>
  );
}
