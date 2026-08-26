import { useEffect, useRef } from 'react';
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsapSetup';

/**
 * The hero identity: "THE ROBOTICS SOCIETY" / "SATHYABAMA".
 *
 * Driven by `active` (the splash intro finishing or Home page mounting).
 * - Title: The mini-robot hops letter to letter; each character appears
 *   (scale pop + fade) the instant the robot lands on it.
 * - Subtitle: "SATHYABAMA" decodes in from scrambled glyphs (GSAP ScrambleTextPlugin),
 *   finishing with a blinking terminal cursor.
 * - Replays smoothly every time the user enters/returns to the Home route.
 * - Responsive: dynamically scales for mobile and desktop screens.
 * - Cleans up all timelines, tweens, and SplitText DOM structures on unmount.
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
    const robotEl = robotRef.current;
    const wrapEl = titleWrapRef.current;
    if (!titleEl || !subtitleTextEl || !robotEl || !wrapEl) return;

    let cancelled = false;
    const live: {
      tl: gsap.core.Timeline | null;
      split: InstanceType<typeof SplitText> | null;
      idleTween: gsap.core.Tween | null;
      cursorTimer: gsap.core.Tween | null;
    } = { tl: null, split: null, idleTween: null, cursorTimer: null };

    const run = () => {
      if (cancelled) return;

      const isMobile = window.innerWidth <= 860;
      const robotSize = isMobile ? 26 : 34;
      const startOffsetX = isMobile ? 18 : 40;
      const startOffsetY = isMobile ? 14 : 24;
      const restOffsetX = isMobile ? 12 : 32;

      const reduced = prefersReducedMotion();

      if (reduced) {
        subtitleTextEl.textContent = 'SATHYABAMA';
        gsap.set(subtitleTextEl, { opacity: 1 });
        if (cursorEl) cursorEl.classList.add('hm-cursorActive', 'hm-cursorSettled');

        const split = new SplitText(titleEl, {
          type: 'words,chars',
          wordsClass: 'hd-word',
          charsClass: 'hd-char',
        });
        live.split = split;
        split.words.forEach((word, i) => word.classList.add('hm-word', `hm-w${i + 1}`));
        gsap.set(titleEl, { opacity: 1 });
        gsap.set(split.chars, { opacity: 1, scale: 1 });

        const wrapRect = wrapEl.getBoundingClientRect();
        const lastChar = split.chars[split.chars.length - 1];
        if (wrapRect && lastChar) {
          const r = lastChar.getBoundingClientRect();
          const maxRestX = wrapRect.width - robotSize - 4;
          const targetX = r.left + r.width / 2 - wrapRect.left - robotSize / 2 + restOffsetX;
          gsap.set(robotEl, {
            opacity: 1,
            x: Math.min(targetX, maxRestX),
            y: r.top - wrapRect.top - robotSize - 4,
            rotate: 0,
          });
          live.idleTween = gsap.to(robotEl, {
            y: '+=4',
            rotate: 3,
            duration: 1.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
        return;
      }

      // Reset initial text & cursor
      subtitleTextEl.textContent = '';
      if (cursorEl) cursorEl.classList.remove('hm-cursorActive', 'hm-cursorSettled');
      gsap.set(titleEl, { opacity: 1 });

      const split = new SplitText(titleEl, {
        type: 'words,chars',
        wordsClass: 'hd-word',
        charsClass: 'hd-char',
      });
      live.split = split;

      split.words.forEach((word, i) => {
        word.classList.add('hm-word', `hm-w${i + 1}`);
      });

      const wrapRect = wrapEl.getBoundingClientRect();
      const charSpots = split.chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2 - wrapRect.left, top: r.top - wrapRect.top };
      });

      // Hop cadence settings
      const charStagger = 0.28;
      const charDuration = 0.44;
      const impactFraction = 0.55;

      gsap.set(split.chars, {
        opacity: 0,
        scale: 0.55,
        transformOrigin: '50% 100%',
        force3D: true,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          if (cancelled) return;
          if (split?.chars) gsap.set(split.chars, { clearProps: 'willChange' });
        },
      });
      live.tl = tl;

      tl.addLabel('textDone', (charSpots.length ? (charSpots.length - 1) * charStagger : 0) + charDuration);

      if (charSpots.length) {
        const first = charSpots[0];
        gsap.set(robotEl, {
          opacity: 1,
          x: first.x - robotSize / 2 - startOffsetX,
          y: first.top - robotSize - startOffsetY,
          rotate: -8,
          scale: 1,
          force3D: true,
        });

        let prevLandTime = 0;
        charSpots.forEach((spot, i) => {
          const landTime = i * charStagger + charDuration * impactFraction;
          const landX = spot.x - robotSize / 2;
          const landY = spot.top - robotSize - 4;
          const segDuration = landTime - prevLandTime;
          const squashAt = Math.min(0.85, 1 - 0.05 / segDuration);

          tl.to(
            robotEl,
            {
              keyframes: {
                '0%': {},
                '50%': { y: spot.top - robotSize - (isMobile ? 20 : 28), rotate: 7, ease: 'power1.out' },
                [`${squashAt * 100}%`]: { x: landX, y: landY, rotate: -3, scaleX: 1.25, scaleY: 0.7, ease: 'power2.in' },
                '100%': { scaleX: 1, scaleY: 1, ease: 'power2.out' },
              },
              duration: segDuration,
              force3D: true,
            },
            prevLandTime
          );

          // Reveal character on robot touchdown
          tl.to(
            split.chars[i],
            {
              opacity: 1,
              scale: 1,
              duration: 0.2,
              ease: 'back.out(2.2)',
              force3D: true,
            },
            landTime
          );

          prevLandTime = landTime;
        });

        // Settle robot next to SOCIETY and begin idle bob
        const last = charSpots[charSpots.length - 1];
        const maxRestX = wrapRect.width - robotSize - 4;
        const restX = Math.min(last.x - robotSize / 2 + restOffsetX, maxRestX);
        const restY = last.top - robotSize - 4;

        tl.to(
          robotEl,
          {
            keyframes: {
              '0%': {},
              '50%': { y: restY - (isMobile ? 7 : 10), rotate: 5, ease: 'power1.out' },
              '100%': { x: restX, y: restY, rotate: 0, ease: 'power2.in' },
            },
            duration: 0.38,
            force3D: true,
          },
          prevLandTime + 0.12
        ).call(() => {
          if (cancelled) return;
          live.idleTween = gsap.to(robotEl, {
            y: '+=4',
            rotate: 3,
            duration: 1.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }

      // Terminal scramble decode for SATHYABAMA
      tl.to(
        subtitleTextEl,
        {
          duration: 0.75,
          scrambleText: {
            text: 'SATHYABAMA',
            chars: 'upperCase',
            revealDelay: 0.15,
            speed: 0.55,
          },
          ease: 'none',
        },
        'textDone-=0.12'
      ).call(() => {
        if (!cursorEl || cancelled) return;
        cursorEl.classList.add('hm-cursorActive');
        live.cursorTimer = gsap.delayedCall(2.2, () => {
          if (!cancelled && cursorEl) cursorEl.classList.add('hm-cursorSettled');
        });
      });
    };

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
      live.cursorTimer?.kill();
      live.split?.revert();
    };
  }, [active]);

  return (
    <>
      <div ref={titleWrapRef} className="hm-titleRow">
        <h1
          ref={titleRef}
          className="hm-bigTitle"
          style={prefersReducedMotion() ? undefined : { opacity: 0 }}
          aria-label="THE ROBOTICS SOCIETY"
        >
          <span className="hm-word hm-w1">THE</span>
          <span className="hm-word hm-w2">ROBOTICS</span>
          <span className="hm-word hm-w3">SOCIETY</span>
        </h1>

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
      <span className="hm-srOnly">SATHYABAMA</span>
    </>
  );
}
