"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects as allProjects } from "@/lib/projects";

// Showcase order: indie (3D, no scroll video) goes last.
const projects = [...allProjects.filter((x) => x.slug !== "indie"), ...allProjects.filter((x) => x.slug === "indie")];

const VIDEO_MS = 10200;
const IMAGE_MS = 5600;
const dur = (k: number) => (projects[k].slug === "indie" ? 15200 : projects[k].video ? VIDEO_MS : IMAGE_MS);

/** Auto-playing tour of the live projects: real scroll-through videos of each site, with a synced phone view. */
export function HeroShowcase() {
  const [i, setI] = useState(0);
  const paused = false; // hover never pauses playback
  const [auto, setAuto] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  // Advance to the next project when the current one has played through
  useEffect(() => {
    if (!auto || paused) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % projects.length), dur(i));
    return () => window.clearTimeout(t);
  }, [i, auto, paused]);

  // Play only the active video, from the start; pause on hover
  useEffect(() => {
    videos.current.forEach((v, k) => {
      if (!v) return;
      if (k === i) {
        v.currentTime = 0;
        if (auto && !paused) v.play().catch(() => {});
      } else v.pause();
    });
  }, [i, auto]);
  useEffect(() => {
    const v = videos.current[i];
    if (!v) return;
    if (auto && !paused) v.play().catch(() => {});
    else v.pause();
  }, [paused, auto, i]);

  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1400px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
  };
  const onLeave = () => {
    if (stage.current) stage.current.style.transform = "";
  };

  const step = (dir: 1 | -1) => setI((n) => (n + dir + projects.length) % projects.length);
  const p = projects[i];
  return (
    <div
      className="relative mx-auto max-w-6xl"
      onPointerLeave={onLeave}
      onPointerMove={onMove}
    >
      <div ref={stage} className="relative transition-transform duration-300 ease-out will-change-transform">
        <div className="frame">
          <div className="frame-bar" aria-hidden="true">
            <span className="frame-dot" />
            <span className="frame-dot" />
            <span className="frame-dot" />
            <span className="frame-url">{p.host}</span>
            <span className="ml-3 hidden items-center gap-1.5 sm:flex">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ember" />
              <span className="eyebrow text-[0.6rem] text-stone">Live</span>
            </span>
          </div>
          <div className="relative aspect-[1440/900] overflow-hidden bg-graphite">
            {projects.map((x, k) => {
              const active = k === i;
              return (
                <div key={x.slug} className="absolute inset-0 transition-opacity duration-[900ms]" style={{ opacity: active ? 1 : 0 }} aria-hidden={!active}>
                  {x.video ? (
                    <video
                      ref={(el) => {
                        videos.current[k] = el;
                      }}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      src={x.video}
                      poster={x.desktop}
                      muted
                      playsInline
                      preload={k <= 1 ? "auto" : "metadata"}
                      aria-label={active ? `Scrolling preview of the ${x.name} website` : undefined}
                    />
                  ) : (
                    <div className={active ? "hero-pan absolute inset-0" : "absolute inset-0"}>
                      <Image src={x.desktop} alt={active ? x.alt : ""} fill sizes="(min-width:1280px) 1150px, 96vw" priority={k < 2} className="object-cover object-top" />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/55 to-transparent p-4 pt-14 text-white sm:p-6">
              <div key={p.slug} className="panel-in">
                <p className="eyebrow text-[0.62rem] text-white/75">
                  {p.index} / {p.industry}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl" style={{ fontFamily: "var(--font-display)" }}>
                  {p.name}
                </p>
              </div>
              <Link href={`/work/${p.slug}`} className="pointer-events-auto hidden shrink-0 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-lime sm:inline-block">
                View case study →
              </Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="absolute left-2 top-[46%] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white sm:left-3 sm:h-10 sm:w-10"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="absolute right-2 top-[46%] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white sm:right-3 sm:h-10 sm:w-10"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="floaty absolute -bottom-8 right-3 hidden w-[17%] min-w-[118px] sm:block md:right-6" aria-hidden="true">
          <div className="phone">
            <div className="relative aspect-[390/844] bg-graphite">
              {projects.map((x, k) => (
                <Image key={x.slug} src={x.mobile} alt="" fill sizes="200px" className="object-cover object-top transition-opacity duration-[900ms]" style={{ opacity: k === i ? 1 : 0 }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 flex items-center gap-2 sm:mt-12" role="tablist" aria-label="Project showcase">
        {projects.map((x, k) => (
          <button key={x.slug} role="tab" aria-selected={k === i} aria-label={`Show ${x.name}`} onClick={() => setI(k)} className="relative h-6 flex-1">
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-ink/15">
              <span
                key={k === i ? `a${i}${auto}` : `n${k}`}
                className={`block h-full origin-left rounded-full bg-ember ${k === i && auto ? "hero-seg" : ""}`}
                style={{
                  transform: k < i || (k === i && !auto) ? "scaleX(1)" : k === i ? undefined : "scaleX(0)",
                  animationDuration: `${dur(k)}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </span>
          </button>
        ))}
      </div>
      <p className="eyebrow mt-2 text-center text-stone">
        Real project: {p.name}. Live at {p.host}
      </p>
    </div>
  );
}
