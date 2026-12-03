"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { stagger, useAnimate, type AnimationScope } from "framer-motion";
import { PROJECTS } from "@/lib/projects";
import { INTRO_STYLES, SITE, type IntroStyle } from "@/lib/site";
import { withBase } from "@/lib/base";

/* =============================================================================
   OPENING ANIMATIONS
   Four variants share one shell (scroll lock, loading counter, brand letters,
   "seen this session" short version, hand-off to the hero). Choose the live one
   with SITE.intro in lib/site.ts, or preview any with ?intro=tv|static|shutter|iris.
   ========================================================================== */

/** true once the intro has revealed the page (or immediately when there is no intro). */
const IntroReady = createContext(true);
export const useIntroReady = () => useContext(IntroReady);

const WORD = "TRIVIONIX";
const SEEN_KEY = "trivionix-intro-seen";
/** cubic-bezier(0.7, 0, 0.3, 1): snappy in-out used across the intros */
const CRT: [number, number, number, number] = [0.7, 0, 0.3, 1];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Resolves when fonts and the page's own load are done (capped so a slow asset never blocks the site). */
function pageLoaded(capMs: number) {
  const loaded = new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
  return Promise.race([Promise.all([loaded, fonts]), new Promise((r) => setTimeout(r, capMs))]);
}

type Animate = ReturnType<typeof useAnimate>[1];
type SeqCtx = {
  animate: Animate;
  scope: AnimationScope<HTMLDivElement>;
  /** short version for repeat visits in this session */
  quick: boolean;
  cancelled: () => boolean;
  /** letters + tagline + channel label in */
  brandIn: () => void;
  /** run the counter to 100 and wait for the page (with a minimum on-screen time) */
  loadAndCount: () => Promise<void>;
  /** start the hero's own reveal (call when the site begins to show) */
  reveal: () => void;
};

/** Shared shell: locks scroll, runs the variant's sequence exactly once, then unlocks and unmounts. */
function useIntroSequence(
  run: (ctx: SeqCtx) => Promise<void>,
  opts: { quick: boolean; onReveal: () => void; onDone: () => void; counterRef: RefObject<HTMLSpanElement | null> },
) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const latest = useRef(opts);
  latest.current = opts;

  useEffect(() => {
    let cancelled = false;
    const { quick } = latest.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    // Smooth scroll is created by the layout just after this mounts — pause it for the intro.
    requestAnimationFrame(() => window.__lenis?.stop());

    const setCount = (n: number) => {
      const el = latest.current.counterRef.current;
      if (el) el.textContent = String(Math.round(n)).padStart(3, "0");
    };

    const ctx: SeqCtx = {
      animate,
      scope,
      quick,
      cancelled: () => cancelled,
      brandIn: () => {
        animate(".intro__char", { y: ["105%", "0%"], scaleY: [0.35, 1] }, { delay: stagger(quick ? 0.025 : 0.055), type: "spring", stiffness: 420, damping: 17, mass: 0.7 });
        animate(".intro__meta", { opacity: [0, 1], y: [8, 0] }, { delay: quick ? 0.1 : 0.35, duration: 0.4 });
      },
      loadAndCount: async () => {
        const minShow = wait(quick ? 450 : 1250);
        const counting = animate(0, 100, { duration: quick ? 0.45 : 1.25, ease: "easeInOut", onUpdate: setCount });
        await Promise.all([minShow, pageLoaded(quick ? 1200 : 3500), counting]);
        setCount(100);
        await wait(quick ? 80 : 220);
      },
      reveal: () => latest.current.onReveal(),
    };

    (async () => {
      await run(ctx);
      if (cancelled) return;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      html.style.overflow = prevOverflow;
      window.__lenis?.start();
      latest.current.onDone();
    })();

    return () => {
      cancelled = true;
      html.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
    // The sequence must run exactly once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return scope;
}

/** TRIVIONIX letters + tagline + channel label + loading counter (shared by every variant). */
function Brand({ counterRef, channel = "CH 00 · TRIVIONIX" }: { counterRef: RefObject<HTMLSpanElement | null>; channel?: string }) {
  return (
    <>
      <p className="intro__meta intro__ch">{channel}</p>
      <h2 className="intro__word">
        {WORD.split("").map((c, i) => (
          <span key={i} className="intro__clip">
            <span className="intro__char">{c}</span>
          </span>
        ))}
      </h2>
      <p className="intro__meta intro__tag">Websites people can’t stop touching.</p>
      <p className="intro__meta intro__count">
        Loading <span ref={counterRef}>000</span>%
      </p>
    </>
  );
}

type VariantProps = { quick: boolean; onReveal: () => void; onDone: () => void };

/* ---------- 1. TV POWER-ON ----------
   A red line sweeps across black, opens into a CRT; brand + counter; the screen
   collapses to a line then a dot (TV switch-off) while the black fades away. */
function IntroTV(props: VariantProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const scope = useIntroSequence(
    async ({ animate, quick, cancelled, brandIn, loadAndCount, reveal, scope }) => {
      await animate(".intro__screen", { scaleX: [0, 1], scaleY: [0.006, 0.006] }, { duration: quick ? 0.2 : 0.38, ease: CRT });
      await animate(".intro__screen", { scaleY: [0.006, 1] }, { duration: quick ? 0.22 : 0.42, ease: CRT });
      if (cancelled()) return;
      brandIn();
      await loadAndCount();
      if (cancelled()) return;
      reveal();
      await Promise.all([
        animate(".intro__screen", { scaleY: 0.006 }, { duration: 0.32, ease: CRT }),
        animate(scope.current, { backgroundColor: "rgba(14,14,20,0)" }, { duration: 0.55, ease: "easeOut" }),
      ]);
      await animate(".intro__screen", { scaleX: 0.002 }, { duration: 0.22, ease: CRT });
      await animate(".intro__screen", { opacity: 0 }, { duration: 0.12 });
    },
    { ...props, counterRef },
  );

  return (
    <div ref={scope} className="intro intro--tv" aria-hidden>
      <div className="intro__screen">
        <div className="intro__scan" />
        <Brand counterRef={counterRef} />
      </div>
    </div>
  );
}

/* ---------- 2. CHANNEL SURF ----------
   Static, then rapid flicks through real projects (with channel labels), landing on
   a glitchy TRIVIONIX channel; the picture loses vertical hold and rolls up off screen. */
function IntroStatic(props: VariantProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const channels = PROJECTS.slice(0, 4);
  const scope = useIntroSequence(
    async ({ animate, quick, cancelled, brandIn, loadAndCount, reveal, scope }) => {
      await wait(quick ? 150 : 420);
      const shown = quick ? channels.slice(0, 2) : channels;
      for (let i = 0; i < shown.length; i++) {
        if (cancelled()) return;
        await animate(`.intro-static__ch[data-i="${i}"]`, { opacity: 1 }, { duration: 0.04 });
        await wait(quick ? 110 : 170);
        await animate(`.intro-static__ch[data-i="${i}"]`, { opacity: 0 }, { duration: 0.03 });
        await wait(70);
      }
      // land on the brand channel with a flicker
      await animate(".intro-static__brand", { opacity: [0, 1, 0.35, 1] }, { duration: 0.28, times: [0, 0.3, 0.6, 1] });
      scope.current?.classList.add("is-glitching");
      brandIn();
      await loadAndCount();
      if (cancelled()) return;
      scope.current?.classList.remove("is-glitching");
      reveal();
      // vertical hold slips: the picture rolls up and away, accelerating
      await Promise.all([
        animate(".intro__screen", { y: ["0%", "-108%"], skewY: [0, -2] }, { duration: 0.6, ease: [0.55, 0, 0.9, 0.35] }),
        animate(scope.current, { backgroundColor: "rgba(14,14,20,0)" }, { duration: 0.45, delay: 0.1 }),
      ]);
    },
    { ...props, counterRef },
  );

  return (
    <div ref={scope} className="intro intro--static" aria-hidden>
      <div className="intro__screen intro__screen--full">
        <div className="intro-static__noise" />
        {channels.map((p, i) => (
          <div key={p.img} className="intro-static__ch" data-i={i} style={{ backgroundImage: `url(${p.img})`, backgroundPosition: p.imgPos ?? "center top" }}>
            <span className="intro-static__osd">
              CH {String(i + 1).padStart(2, "0")} · {p.name}
            </span>
          </div>
        ))}
        <div className="intro-static__brand">
          <Brand counterRef={counterRef} channel="CH 00 · TRIVIONIX" />
        </div>
        <div className="intro__scan" />
      </div>
    </div>
  );
}

/* ---------- 3. SHUTTER ----------
   Stacked red blinds with TRIVIONIX squash-bouncing in; the letters squash flat,
   then the blinds snap open top to bottom. */
const SLATS = 8;
function IntroShutter(props: VariantProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const scope = useIntroSequence(
    async ({ animate, quick, cancelled, brandIn, loadAndCount, reveal }) => {
      brandIn();
      await loadAndCount();
      if (cancelled()) return;
      animate(".intro__meta", { opacity: 0 }, { duration: 0.18 });
      await animate(".intro__char", { scaleY: [1, 0] }, { delay: stagger(quick ? 0.015 : 0.03), duration: 0.22, ease: [0.6, 0, 0.9, 0.4] });
      reveal();
      await animate(".intro-shutter__slat", { scaleY: [1, 0] }, { delay: stagger(quick ? 0.03 : 0.055), duration: 0.42, ease: CRT });
    },
    { ...props, counterRef },
  );

  return (
    <div ref={scope} className="intro intro--shutter" aria-hidden>
      {Array.from({ length: SLATS }, (_, i) => (
        <div key={i} className="intro-shutter__slat" style={{ top: `${(i * 100) / SLATS}%`, height: `${100 / SLATS + 0.2}%` }} />
      ))}
      <div className="intro-shutter__brand">
        <Brand counterRef={counterRef} />
      </div>
    </div>
  );
}

/* ---------- 4. CARTOON IRIS ----------
   Red screen with TRIVIONIX; then a classic cartoon iris opens a circle centred on the
   hero TV, pauses, and widens until the whole site shows. */
/**
 * 3D Stickle sticker (Icons8) on the iris card: the pixel arrow that "clicks" the TV to open
 * the iris. `anim` = transparent looping video. Position is % of the screen; `out` is the
 * direction it flies off when the iris opens; `phone:false` would hide it on small screens.
 */
type Sticker = { id: string; anim: boolean; x: number; y: number; size: string; rot: number; out: [number, number]; phone?: boolean };
const STICKERS: Sticker[] = [
  { id: "cursor", anim: true, x: 86, y: 70, size: "clamp(76px, 10vw, 150px)", rot: 0, out: [1, 1] },
];

const isSafari = () => /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);

function StickerArt({ s }: { s: Sticker }) {
  const poster = withBase(`/intro/${s.anim ? `${s.id}-poster` : s.id}.png`);
  // Safari can't show VP9 alpha, so it gets the still frame instead of a black box.
  const [video, setVideo] = useState(false);
  useEffect(() => setVideo(s.anim && !isSafari()), [s.anim]);
  return video ? (
    <video className="intro-sticker__art" src={withBase(`/intro/${s.id}.webm`)} poster={poster} autoPlay loop muted playsInline preload="auto" />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="intro-sticker__art" src={poster} alt="" draggable={false} />
  );
}

function IntroIris(props: VariantProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const scope = useIntroSequence(
    async ({ animate, quick, cancelled, brandIn, loadAndCount, reveal, scope }) => {
      const root = scope.current;
      const stickers = Array.from(root?.querySelectorAll<HTMLElement>(".intro-sticker") ?? []).filter((el) => getComputedStyle(el).display !== "none");
      /** where each sticker has been moved to (the cursor travels before the fly-out) */
      const moved = new Map<HTMLElement, [number, number]>();

      // 1. Stickers slap onto the red card in time with the letters.
      animate(
        ".intro-sticker__pop",
        { scale: [0, 1.12, 1], rotate: [-25, 6, 0] },
        { delay: stagger(quick ? 0.03 : 0.07, { startDelay: quick ? 0.05 : 0.15 }), duration: quick ? 0.35 : 0.55, ease: [0.34, 1.56, 0.64, 1] },
      );
      brandIn();
      await loadAndCount();
      if (cancelled()) return;
      await animate(".intro-iris__brand", { opacity: 0, scale: 0.96 }, { duration: 0.2 });

      // Iris centre: the hero TV, else the middle of the screen.
      const tv = document.querySelector(".hero-tv")?.getBoundingClientRect();
      const cx = tv ? tv.left + tv.width / 2 : innerWidth / 2;
      const cy = tv ? tv.top + tv.height / 2 : innerHeight / 2;
      const far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 40;
      const peek = Math.min(innerWidth, innerHeight) * 0.16;

      // 2. The pixel cursor glides to the TV and "clicks" it — the click opens the iris.
      const cursor = root?.querySelector<HTMLElement>('.intro-sticker[data-id="cursor"]');
      if (cursor) {
        const r = cursor.getBoundingClientRect();
        // arrow tip sits ~22% in from the art's top-left; aim it at the iris edge, lower right
        const tipX = r.left + r.width * 0.22;
        const tipY = r.top + r.height * 0.22;
        const tx = cx + peek * 0.55 - tipX;
        const ty = cy + peek * 0.55 - tipY;
        moved.set(cursor, [tx, ty]);
        await animate(cursor, { x: tx, y: ty }, { duration: quick ? 0.3 : 0.5, ease: [0.5, 0, 0.2, 1] });
        await animate(cursor.querySelector(".intro-sticker__pop")!, { scale: [1, 0.82, 1] }, { duration: 0.18 });
      }
      if (cancelled()) return;
      const panel = scope.current?.querySelector<HTMLDivElement>(".intro-iris__panel");
      const ring = scope.current?.querySelector<HTMLDivElement>(".intro-iris__ring");
      const setR = (r: number) => {
        const m = `radial-gradient(circle at ${cx}px ${cy}px, transparent ${r}px, #000 ${r + 1}px)`;
        if (panel) {
          panel.style.maskImage = m;
          panel.style.webkitMaskImage = m;
        }
        if (ring) {
          ring.style.left = `${cx}px`;
          ring.style.top = `${cy}px`;
          ring.style.width = ring.style.height = `${r * 2}px`;
        }
      };

      // 3. Peek: the iris springs open on the TV; the stickers flinch with it.
      reveal();
      animate(".intro-sticker__pop", { scale: [1, 1.15, 1] }, { duration: 0.35, delay: stagger(0.02) });
      await animate(0, peek, { type: "spring", stiffness: 260, damping: 14, onUpdate: setR });
      await wait(quick ? 120 : 320);

      // 4. Full open: every sticker is flung outward by the widening ring, over the site.
      const open = { duration: quick ? 0.45 : 0.7, ease: CRT };
      const dist = Math.max(innerWidth, innerHeight) * 0.75;
      const flying = stickers.map((el, i) => {
        const s = STICKERS.find((t) => t.id === el.dataset.id);
        if (!s) return Promise.resolve();
        const [mx, my] = moved.get(el) ?? [0, 0];
        return animate(el, { x: mx + s.out[0] * dist, y: my + s.out[1] * dist, rotate: s.out[0] * (90 + i * 25) }, { ...open, delay: 0.04 * i, ease: [0.6, 0, 0.8, 0.6] });
      });
      await Promise.all([animate(peek, far, { ...open, onUpdate: setR }), ...flying]);
    },
    { ...props, counterRef },
  );

  return (
    <div ref={scope} className="intro intro--iris" aria-hidden>
      <div className="intro-iris__panel">
        <div className="intro__scan" />
        <div className="intro-iris__brand">
          <Brand counterRef={counterRef} />
        </div>
      </div>
      <div className="intro-iris__ring" />
      {/* stickers ride above the mask so they stay visible as they fly out over the site */}
      {STICKERS.map((s) => (
        <div
          key={s.id}
          className={`intro-sticker${s.phone === false ? " intro-sticker--desk" : ""}`}
          data-id={s.id}
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
        >
          <div className="intro-sticker__pop">
            <div className="intro-sticker__bob" style={{ rotate: `${s.rot}deg`, animationDelay: `${(s.x % 7) * -0.3}s` }}>
              <StickerArt s={s} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const VARIANTS: Record<IntroStyle, (p: VariantProps) => ReactNode> = {
  tv: IntroTV,
  static: IntroStatic,
  shutter: IntroShutter,
  iris: IntroIris,
};

/** First frame shown before the variant is chosen on the client (matches each variant's opening frame). */
const COVER_TONE: Record<IntroStyle, "dark" | "red"> = { tv: "dark", static: "dark", shutter: "red", iris: "red" };

/** Wrap the home page: shows the intro and tells children (the hero) when to start their own reveal. */
export default function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(true);
  const [choice, setChoice] = useState<{ style: IntroStyle; quick: boolean } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      setShow(false);
      return;
    }
    // ?intro=<style> previews any variant (always the full version).
    const param = new URLSearchParams(location.search).get("intro") as IntroStyle | null;
    const preview = param && (INTRO_STYLES as readonly string[]).includes(param) ? param : null;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    setChoice({ style: preview ?? SITE.intro, quick: !preview && seen });
  }, []);

  const Variant = choice ? VARIANTS[choice.style] : null;

  return (
    <IntroReady.Provider value={ready}>
      {children}
      {show &&
        (Variant && choice ? (
          <Variant quick={choice.quick} onReveal={() => setReady(true)} onDone={() => setShow(false)} />
        ) : (
          <div className={`intro intro--cover intro--cover-${COVER_TONE[SITE.intro]}`} aria-hidden />
        ))}
    </IntroReady.Provider>
  );
}
