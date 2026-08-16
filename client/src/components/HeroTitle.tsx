import { useEffect, useRef } from 'react';
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsapSetup';

// Module-level (not component state) so it survives HeroTitle unmounting
// and remounting — which happens on every route change, since `splashDone`
// in App.tsx only flips true once and never resets, so `active` is already
// true the instant a revisited Home remounts. Without this, the intro
// (which starts from a hidden state) tried to replay on every revisit,
// which is exactly what read as "it's gone" when it didn't quite catch.
let heroIntroPlayed = false;

/**
 * The hero identity: "THE ROBOTICS SOCIETY" / "SATHYABAMA". Not scroll-
 * triggered — driven by `active` (the splash intro finishing).
 *
 * Title: the robot hops letter to letter; each letter appears (fade +
 * small pop) the instant the robot lands on it, so the motion reads as
 * "the robot is revealing the word." Plays once per browser session —
 * on any later mount (e.g. navigating away and back) it skips straight
 * to the finished state (full text, robot resting by SOCIETY) instead
 * of replaying, since the letters start hidden and there's nothing
 * re-triggering that first reveal after the first time.
 * Subtitle: "SATHYABAMA" decodes in from scrambled glyphs, terminal-style
 * (GSAP ScrambleTextPlugin — registered once in lib/gsapSetup), finishing
 * with a brief blinking cursor.
 */
export default function HeroTitle({ active }: { active: boolean }) {
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const subtitleTextRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;

    const titleEl = titleRef.current;
    const subtitleTextEl = subtitleTextRef.current;
    const cursorEl = cursorRef.current;
    if (!titleEl || !subtitleTextEl) return;

    let cancelled = false;
    // Holds whatever gets created inside run() so cleanup can always kill/
    // revert it, even though run() itself is deferred (see below).
    const live: {
      tl: gsap.core.Timeline | null;
      split: InstanceType<typeof SplitText> | null;
      idleTween: gsap.core.Tween | null;
    } = { tl: null, split: null, idleTween: null };

    const run = () => {
      if (cancelled) return;

      const reduced = prefersReducedMotion();
      const skip = heroIntroPlayed; // already ran once this session
      let split: InstanceType<typeof SplitText> | null = null;
      const tl = gsap.timeline();
      live.tl = tl;

      if (reduced || skip) {
        // Reduced motion, or a repeat visit this session — jump straight
        // to the finished state instead of replaying (or half-replaying)
        // the intro from a hidden starting point.
        subtitleTextEl.textContent = 'SATHYABAMA';
        gsap.set(subtitleTextEl, { opacity: 1 });
        if (cursorEl) cursorEl.classList.add('hm-cursorActive', 'hm-cursorSettled');

        // Still split — the word-gradient classes (hm-w1/2/3) are applied
        // to the generated character spans, not the plain word text — then
        // reveal everything as-is, robot included, resting where it would
        // have ended up, with no hop.
        split = new SplitText(titleEl, { type: 'words,chars', wordsClass: 'hd-word', charsClass: 'hd-char' });
        live.split = split;
        split.words.forEach((word, i) => word.classList.add('hm-word', `hm-w${i + 1}`));
        gsap.set(split.chars, { opacity: 1, scale: 1 });

        const robotEl = robotRef.current;
        const wrapEl = titleWrapRef.current;
        const wrapRect = wrapEl?.getBoundingClientRect();
        const lastChar = split.chars[split.chars.length - 1];
        if (robotEl && wrapRect && lastChar) {
          const r = lastChar.getBoundingClientRect();
          const robotSize = 34;
          gsap.set(robotEl, {
            opacity: 1,
            x: r.left + r.width / 2 - wrapRect.left - robotSize / 2 + 32,
            y: r.top - wrapRect.top - robotSize - 4,
            rotate: 0,
          });
          live.idleTween = gsap.to(robotEl, {
            y: '+=5', rotate: 3, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut',
          });
        }
        return;
      }

      heroIntroPlayed = true; // first-ever play this session — full intro below
      gsap.set(titleEl, { opacity: 1 }); // was hidden pre-split (inline style) to avoid an unsplit flash

      split = new SplitText(titleEl, {
        type: 'words,chars',
        wordsClass: 'hd-word',
        charsClass: 'hd-char',
      });
      live.split = split;
      // Preserve the original per-word gradient scheme by tagging each
      // word wrapper hd-word with the matching hm-w1/2/3 modifier — the
      // gradient CSS targets `.hm-w{n} .hd-char`, so it flows onto the
      // individual characters SplitText just created.
      split.words.forEach((word, i) => {
        word.classList.add('hm-word', `hm-w${i + 1}`);
      });

      // Capture each character's landed (untransformed) position now,
      // before the initial gsap.set() below moves them — this is what the
      // robot hops between, so it always lands exactly on top of a letter
      // regardless of viewport size or wrapping. Wrapper rect read once
      // and reused (not once per character) to avoid repeated layout reads.
      const robotEl = robotRef.current;
      const wrapEl = titleWrapRef.current;
      const wrapRect = wrapEl?.getBoundingClientRect();
      const charSpots = wrapRect
        ? split.chars.map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left + r.width / 2 - wrapRect.left, top: r.top - wrapRect.top };
          })
        : [];

      // Original hop cadence (0.35s per letter)
      const charStagger = 0.35;
      const charDuration = 0.5;
      const impactFraction = 0.55; // exact instant the robot touches down

      gsap.set(split.chars, {
        opacity: 0,
        scale: 0.55,
        transformOrigin: '50% 100%',
        force3D: true,
        willChange: 'transform, opacity',
      });

      tl.addLabel('textDone', (charSpots.length ? (charSpots.length - 1) * charStagger : 0) + charDuration);

      if (robotEl && charSpots.length) {
        const robotSize = 34;
        const first = charSpots[0];
        gsap.set(robotEl, {
          opacity: 1,
          x: first.x - robotSize / 2 - 44,
          y: first.top - robotSize - 26,
          rotate: -8,
          scale: 1,
          force3D: true,
          willChange: 'transform',
        });

        let prevLandTime = 0;
        charSpots.forEach((spot, i) => {
          const landTime = i * charStagger + charDuration * impactFraction;
          const landX = spot.x - robotSize / 2;
          const landY = spot.top - robotSize - 4;
          const segDuration = landTime - prevLandTime;
          const squashAt = Math.min(0.85, 1 - 0.06 / segDuration);

          tl.to(robotEl, {
            keyframes: {
              '0%': {},
              '55%': { y: spot.top - robotSize - 30, rotate: 8, ease: 'power1.out' },
              [`${squashAt * 100}%`]: { x: landX, y: landY, rotate: -4, scaleX: 1.3, scaleY: 0.65, ease: 'power2.in' },
              '100%': { scaleX: 1, scaleY: 1, ease: 'power2.out' },
            },
            duration: segDuration,
            force3D: true,
          }, prevLandTime);

          // The letter under this hop pops in right on touchdown
          tl.to(split!.chars[i], {
            opacity: 1,
            scale: 1,
            duration: 0.22,
            ease: 'back.out(2.2)',
            force3D: true,
            onComplete: i === charSpots.length - 1
              ? () => gsap.set(split!.chars, { clearProps: 'willChange' })
              : undefined,
          }, landTime);

          prevLandTime = landTime;
        });

        // Settle robot next to SOCIETY and idle-bob
        const last = charSpots[charSpots.length - 1];
        const restX = last.x - robotSize / 2 + 32;
        const restY = last.top - robotSize - 4;

        tl.to(robotEl, {
          keyframes: {
            '0%': {},
            '50%': { y: restY - 12, rotate: 6, ease: 'power1.out' },
            '100%': { x: restX, y: restY, rotate: 0, ease: 'power2.in' },
          },
          duration: 0.4,
          force3D: true,
        }, prevLandTime + 0.15)
          .call(() => {
            live.idleTween = gsap.to(robotEl, {
              y: '+=5',
              rotate: 3,
              duration: 1.1,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          });
      } else {
        tl.to(split.chars, {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: charStagger,
          ease: 'back.out(2.2)',
          force3D: true,
          onComplete: () => gsap.set(split!.chars, { clearProps: 'willChange' }),
        }, 0);
      }

      // Terminal-style decode for SATHYABAMA
      tl.to(subtitleTextEl, {
        duration: 0.8,
        scrambleText: {
          text: 'SATHYABAMA',
          chars: 'upperCase',
          revealDelay: 0.2,
          speed: 0.5,
        },
        ease: 'none',
      }, 'textDone-=0.15')
        .call(() => {
          if (!cursorEl) return;
          cursorEl.classList.add('hm-cursorActive');
          gsap.delayedCall(2.2, () => cursorEl.classList.add('hm-cursorSettled'));
        });
    };

    // Wait for the display font to finish loading (so letter positions are
    // measured against final metrics, not a fallback font) and give the
    // browser one frame to settle before doing the SplitText/measure/
    // timeline work — starting that immediately when `active` flips (often
    // the same tick as the splash intro's own completion callback) was
    // the source of the stutter at the very start.
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) requestAnimationFrame(run);
      });
    } else {
      requestAnimationFrame(run);
    }

    return () => {
      cancelled = true;
      live.tl?.kill();
      live.idleTween?.kill();
      live.split?.revert();
    };
  }, [active]);

  return (
    <>
      <div ref={titleWrapRef} className="hm-titleRow">
        <h1
          ref={titleRef}
          className="hm-bigTitle"
          style={heroIntroPlayed || prefersReducedMotion() ? undefined : { opacity: 0 }}
          aria-label="THE ROBOTICS SOCIETY"
        >
          <span className="hm-word hm-w1">THE</span>
          <span className="hm-word hm-w2">ROBOTICS</span>
          <span className="hm-word hm-w3">SOCIETY</span>
        </h1>

        {/* Decorative — hops across the title letters, landing on each as
            it stomps down. Hidden from assistive tech. */}
        <div ref={robotRef} className="hm-robot" aria-hidden="true">
          <svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="9" y="3" width="16" height="13" rx="3" fill="#0e1420" stroke="#a855f7" strokeWidth="1.2" />
            <circle cx="14" cy="9.5" r="1.8" fill="#c084fc" />
            <circle cx="20" cy="9.5" r="1.8" fill="#c084fc" />
            <rect x="15" y="0" width="4" height="4" rx="1" fill="#0e1420" stroke="#a855f7" strokeWidth="1" />
            <rect x="7" y="17" width="20" height="10" rx="3" fill="#0e1420" stroke="#a855f7" strokeWidth="1.2" />
            <rect x="2" y="18" width="5" height="4" rx="2" fill="#0e1420" stroke="#a855f7" strokeWidth="1" />
            <rect x="27" y="18" width="5" height="4" rx="2" fill="#0e1420" stroke="#a855f7" strokeWidth="1" />
            <rect x="10" y="27" width="5" height="6" rx="2" fill="#0e1420" stroke="#a855f7" strokeWidth="1" />
            <rect x="19" y="27" width="5" height="6" rx="2" fill="#0e1420" stroke="#a855f7" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <p className="hm-heroSubtitle">
        <span ref={subtitleTextRef} aria-hidden="true" />
        <span ref={cursorRef} className="hm-cursor" aria-hidden="true">▌</span>
      </p>
      {/* Static text for assistive tech — the scramble/decode animation
          above is purely decorative and shouldn't be read character by
          character as it cycles through random glyphs. */}
      <span className="hm-srOnly">SATHYABAMA</span>
    </>
  );
}
