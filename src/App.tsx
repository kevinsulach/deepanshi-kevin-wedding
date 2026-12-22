import { useEffect, useRef, useState } from "react";
import Countdown from "./components/Countdown";
import Envelope from "./components/Envelope";
import Events from "./components/Events";
import Glitter from "./components/Glitter";
import MusicToggle from "./components/MusicToggle";
import {
  ChevronIcon,
  CornerFlourish,
  Divider,
  MandalaRing,
  MapPinIcon,
  Monogram,
} from "./components/Ornaments";
import RsvpForm from "./components/RsvpForm";
import ScratchReveal from "./components/ScratchReveal";
import { WEDDING, formatDate } from "./config";
import { MusicPlayer } from "./lib/music";
import { Reveal } from "./lib/reveal";

/* ------------------------------ scroll cue ------------------------------ */

function ScrollCue() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      setShow(!nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollDown}
      aria-label="Scroll down to next section"
      className={`fixed right-2.5 top-1/2 z-30 flex -translate-y-1/2 cursor-pointer flex-col items-center gap-1 rounded-full border border-gold-500/80 bg-ivory-50/95 px-2 py-3 shadow-[0_8px_24px_-6px_rgba(124,10,30,0.35)] backdrop-blur-sm transition-all duration-500 hover:border-gold-600 hover:bg-ivory-100 sm:right-5 sm:px-2.5 sm:py-3.5 ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="font-sans text-[8px] font-bold tracking-[0.14em] text-royal-900 uppercase sm:text-[9px]">
        Scroll
      </span>
      <ChevronIcon className="h-4 w-4 animate-bounce text-royal-900 sm:h-5 sm:w-5" />
    </button>
  );
}

/* --------------------------------- hero --------------------------------- */

const HERO_PETALS = [
  { left: "6%", delay: 0, dur: 13, size: 12, sway: 60, c1: "#f2c6c9", c2: "#c98a8a", po: 0.4 },
  { left: "20%", delay: 4, dur: 16, size: 9, sway: -50, c1: "#f6e27a", c2: "#d4af37", po: 0.32 },
  { left: "47%", delay: 8, dur: 15, size: 11, sway: 42, c1: "#fffdf4", c2: "#e9dcb8", po: 0.3 },
  { left: "71%", delay: 2, dur: 14, size: 10, sway: -66, c1: "#f2c6c9", c2: "#c98a8a", po: 0.35 },
  { left: "90%", delay: 6, dur: 17, size: 12, sway: 55, c1: "#f6e27a", c2: "#d4af37", po: 0.28 },
];

function Hero() {
  return (
    <header className="paper relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-5 sm:px-6">
      {HERO_PETALS.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="hero-petal"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              "--delay": `${p.delay}s`,
              "--dur": `${p.dur}s`,
              "--sway": `${p.sway}px`,
              "--po": p.po,
              "--c1": p.c1,
              "--c2": p.c2,
            } as React.CSSProperties
          }
        />
      ))}

      <div className="hero-card frame-double relative w-full max-w-xl overflow-hidden">
        <div className="relative z-10 px-6 pt-8 text-center sm:px-12 sm:pt-9">
          <Monogram className="mx-auto h-14 w-14 text-gold-600" />

          <p className="kicker mt-4 text-royal-900">{WEDDING.tagline}</p>

          <h1 className="mt-3">
            <span className="gold-text block pt-1 font-script text-[64px] leading-[1.05] sm:text-[80px]">
              {WEDDING.bride}
            </span>
            {WEDDING.story.her.parents && (
              <span className="mt-1 block font-serif text-sm font-semibold italic tracking-wide text-royal-900 sm:text-base">
                {WEDDING.story.her.parents}
              </span>
            )}
            {WEDDING.story.her.grandparents && (
              <span className="mt-0.5 block font-serif text-xs font-medium italic tracking-wide text-royal-800 sm:text-sm">
                {WEDDING.story.her.grandparents}
              </span>
            )}
            <span className="my-2 block font-serif text-xl font-semibold italic text-gold-700">&amp;</span>
            <span className="gold-text block font-script text-[64px] leading-[1.05] sm:text-[80px]">
              {WEDDING.groom}
            </span>
            {WEDDING.story.him.parents && (
              <span className="mt-1 block font-serif text-sm font-semibold italic tracking-wide text-royal-900 sm:text-base">
                {WEDDING.story.him.parents}
              </span>
            )}
          </h1>

          <Divider className="mx-auto mt-4 h-6 w-52 text-gold-600 sm:w-60" />

          <p className="mt-4 font-serif text-xl font-semibold italic leading-snug text-royal-900">
            request the honour of your presence
            <br />
            at their wedding
          </p>
        </div>

        {/* Watercolour couple artwork — background of the card */}
        <div
          aria-hidden="true"
          className="hero-card-art"
          style={{ backgroundImage: "url(./hero-couple-bg.jpg)" }}
        />

        <CornerFlourish className="absolute left-2 top-2 z-20 h-10 w-10 text-gold-500/80" />
        <CornerFlourish className="absolute right-2 top-2 z-20 h-10 w-10 rotate-90 text-gold-500/80" />
        <CornerFlourish className="absolute bottom-2 right-2 z-20 h-10 w-10 rotate-180 text-gold-500/80" />
        <CornerFlourish className="absolute bottom-2 left-2 z-20 h-10 w-10 -rotate-90 text-gold-500/80" />
      </div>
    </header>
  );
}

/* -------------------------------- letter -------------------------------- */

function Letter() {
  return (
    <section id="letter" className="paper-100 relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-xl px-6 text-center">
        <Reveal>
          <p className="kicker text-gold-600">{WEDDING.invitationHeading}</p>
          <h2 className="mt-3 font-script text-4xl text-royal-800 sm:text-5xl">
            With all our <span className="gold-text">hearts</span>
          </h2>
        </Reveal>

        <Reveal delay={130}>
          <div className="mt-8 space-y-6 text-left">
            {WEDDING.invitationMessage.map((para, i) => (
              <p
                key={i}
                className={`font-serif text-[20px] font-medium leading-[1.8] text-royal-950 ${
                  i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-script first-letter:text-[64px] first-letter:leading-[0.65] first-letter:text-gold-600"
                    : ""
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={210}>
          <p className="gold-text mt-10 font-script text-4xl">
            — {WEDDING.bride} &amp; {WEDDING.groom}
          </p>
          <p className="kicker mt-3 text-royal-900">With the blessings of both families</p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- venue --------------------------------- */

function Venue() {
  return (
    <section id="venue" className="damask relative overflow-hidden py-20 sm:py-28">
      <div className="hairline-h absolute left-0 right-0 top-0" />
      <div className="hairline-h absolute bottom-0 left-0 right-0" />
      <MandalaRing className="absolute -left-28 top-1/2 h-80 w-80 -translate-y-1/2 text-gold-500/10 [animation:spinSlow_90s_linear_infinite]" />
      <MandalaRing className="absolute -right-28 top-1/2 h-80 w-80 -translate-y-1/2 text-gold-500/10 [animation:spinSlow_80s_linear_infinite_reverse]" />

      <div className="relative mx-auto w-full max-w-2xl px-6 text-center">
        <Reveal>
          <p className="kicker text-gold-300">The venue</p>
          <h2 className="gold-text mt-3 font-script text-5xl sm:text-6xl">{WEDDING.venue}</h2>
          <Divider className="mx-auto mt-5 h-6 w-48 text-gold-500/80" />
          <p className="mt-4 font-serif text-xl font-medium italic text-ivory-50">
            {WEDDING.city} · India
          </p>
          <p className="mx-auto mt-5 max-w-lg font-serif text-lg font-medium italic leading-relaxed text-ivory-200/85">
            {WEDDING.venueBlurb}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="frame-double mx-auto mt-10 max-w-xl bg-royal-950/55 px-6 py-8 sm:px-10 sm:py-9">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/50 bg-royal-900/60 text-gold-400">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <p className="mt-4 font-sans text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-ivory-50/90">
              {WEDDING.address}
            </p>
            <a className="btn btn-gold mt-6" href={WEDDING.mapUrl} target="_blank" rel="noreferrer">
              <MapPinIcon className="h-3.5 w-3.5" />
              View on Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- dress code ------------------------------ */

function DressCode() {
  return (
    <section className="damask relative py-16 sm:py-20">
      <div className="hairline-h absolute left-0 right-0 top-0" />
      <div className="hairline-h absolute left-0 right-0 bottom-0" />

      <div className="mx-auto w-full max-w-2xl px-6 text-center">
        <Reveal>
          <p className="kicker text-gold-400/90">Dress code</p>
          <h2 className="mt-3 font-script text-4xl text-ivory-50 sm:text-5xl">
            <span className="gold-text">{WEDDING.dressCode.title}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md font-serif text-lg italic leading-relaxed text-ivory-200/80">
            {WEDDING.dressCode.note}
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-11 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-6">
            {WEDDING.dressCode.swatches.map((s) => (
              <div key={s.hex} className="flex flex-col items-center gap-2.5">
                <span
                  className="h-12 w-12 rounded-full transition-transform duration-500 hover:scale-110"
                  style={{
                    backgroundColor: s.hex,
                    boxShadow:
                      "inset 0 2px 8px rgba(255,255,255,0.28), inset 0 -3px 8px rgba(0,0,0,0.35), 0 8px 18px -8px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.45)",
                  }}
                />
                <span className="font-sans text-[9px] font-semibold tracking-[0.18em] text-ivory-200/85 uppercase">
                  {s.name}
                </span>
                <span className="-mt-1.5 font-sans text-[8px] tracking-[0.22em] text-gold-400/70">{s.hex}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- footer --------------------------------- */

function Footer() {
  const dateText = formatDate(WEDDING.dateISO);
  const links = [
    ["#date", "The Date"],
    ["#venue", "Venue"],
    ["#rsvp", "RSVP"],
  ];
  return (
    <footer className="damask relative overflow-hidden pb-12 pt-16 text-center">
      <div className="hairline-h absolute left-0 right-0 top-0" />
      <div className="px-6">
        <Monogram className="mx-auto h-14 w-14 text-gold-500" />
        <p className="gold-text mt-4 font-script text-4xl">
          {WEDDING.bride} &amp; {WEDDING.groom}
        </p>
        <p className="mt-3 font-serif text-lg font-medium italic text-ivory-50/95">
          {dateText ?? "To be announced"} · {WEDDING.venue}, {WEDDING.city}
        </p>

        <nav className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="font-sans text-[9px] font-semibold tracking-[0.3em] text-gold-400/85 uppercase transition-colors hover:text-gold-200"
            >
              {label}
            </a>
          ))}
        </nav>

        <p className="mt-9 font-sans text-[9px] tracking-[0.32em] text-ivory-200/40 uppercase">
          Crafted with love · {WEDDING.venue} · 2026
        </p>
      </div>
    </footer>
  );
}

/* ---------------------------------- app ---------------------------------- */

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const playerRef = useRef<MusicPlayer | null>(null);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    if (opened) window.scrollTo({ top: 0, behavior: "auto" });
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const getOrCreate = () => {
    if (!playerRef.current) playerRef.current = new MusicPlayer();
    return playerRef.current;
  };

  const startMusic = () => {
    getOrCreate().start(WEDDING.musicUrl);
    setMusicOn(true);
  };

  const toggleMusic = () => {
    const player = getOrCreate();
    if (player.playing) {
      player.stop();
      setMusicOn(false);
    } else {
      player.start(WEDDING.musicUrl);
      setMusicOn(true);
    }
  };

  return (
    <div className="min-h-screen">
      <main>
        <ScratchReveal />
        <Hero />
        <Countdown />
        <Letter />
        <Events />
        <Venue />
        <RsvpForm />
      </main>
      <Footer />

      <Glitter />

      <div className="grain" aria-hidden="true" />

      {!opened && <Envelope onSealTap={startMusic} onDone={() => setOpened(true)} />}
      {opened && <MusicToggle playing={musicOn} onToggle={toggleMusic} />}
      {opened && <ScrollCue />}
    </div>
  );
}
