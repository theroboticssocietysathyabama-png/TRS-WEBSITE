import { useLayoutEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapSetup';

/**
 * Drives every scroll-reveal / parallax / stagger animation on the site from
 * plain data-attributes so individual pages never need bespoke GSAP code.
 *
 * Supported attributes (all optional, applied within the container):
 *
 *   data-reveal="up|down|left|right|fade|scale|clip-y|clip-x"
 *     Entrance animation played once the element scrolls into view.
 *   data-reveal-delay="0.15"      extra delay (seconds) before this element plays
 *   data-reveal-duration="1.1"    override duration (seconds)
 *
 *   data-reveal-group             wraps a set of children to stagger together
 *   data-reveal-item              a child of a data-reveal-group, animated with the group
 *   data-reveal-stagger="0.08"    stagger step for the group (default 0.1)
 *   data-reveal (on the group's items individually) sets the per-item style, default "up"
 *
 *   data-parallax="0.2"           scroll-scrubbed vertical parallax drift (fraction of travel)
 *   data-parallax-scale="0.08"    optional scroll-scrubbed subtle scale-up as it parallaxes
 *
 *   data-timeline-line            a connector line that draws (scaleY 0→1) as its
 *                                 parent scrolls through view, scrubbed to scroll position
 *   data-timeline-dot             (optional) siblings of the line's timeline items — lit up
 *                                 with a glow/scale pulse as the draw progresses past them
 *
 * Everything is wrapped in a gsap.context() scoped to the container so it is
 * fully cleaned up (killing tweens + ScrollTriggers) on unmount/route change,
 * and every animation is skipped in favour of a plain, fully-visible state
 * when the user has requested reduced motion.
 */
export function useScrollAnimations(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    const hoverCleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-reveal], [data-reveal-item]', { clearProps: 'all' });
        gsap.set('[data-timeline-line]', { clearProps: 'all' });
        return;
      }

      const fromVarsFor = (style: string): gsap.TweenVars => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        switch (style) {
          case 'down':    return { opacity: 0, y: -48 };
          case 'left':    return { opacity: 0, x: isMobile ? 0 : -60, y: isMobile ? 40 : 0 };
          case 'right':   return { opacity: 0, x: isMobile ? 0 : 60, y: isMobile ? 40 : 0 };
          case 'fade':    return { opacity: 0 };
          case 'scale':   return { opacity: 0, scale: 0.86 };
          case 'clip-y':  return { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' };
          case 'clip-x':  return { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' };
          case 'up':
          default:        return { opacity: 0, y: isMobile ? 40 : 56 };
        }
      };
      const toVarsFor = (style: string): gsap.TweenVars => {
        if (style === 'clip-y' || style === 'clip-x') return { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' };
        return { opacity: 1, x: 0, y: 0, scale: 1 };
      };

      // ── standalone reveals ────────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal]', container).forEach((el) => {
        if (el.closest('[data-reveal-group]')) return; // handled by the group pass below
        const style = el.dataset.reveal || 'up';
        const delay = parseFloat(el.dataset.revealDelay || '0');
        const duration = parseFloat(el.dataset.revealDuration || (style.startsWith('clip') ? '1.1' : '0.9'));
        gsap.fromTo(
          el,
          fromVarsFor(style),
          {
            ...toVarsFor(style),
            duration,
            delay,
            ease: style.startsWith('clip') ? 'power4.out' : 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // ── staggered groups ──────────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]', container).forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal-item]'));
        if (!items.length) return;
        const stagger = parseFloat(group.dataset.revealStagger || '0.1');
        // items may mix styles; group by style so clip-path items get correct from/to vars
        const byStyle = new Map<string, HTMLElement[]>();
        items.forEach((el) => {
          const style = el.dataset.reveal || 'up';
          if (!byStyle.has(style)) byStyle.set(style, []);
          byStyle.get(style)!.push(el);
        });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
        byStyle.forEach((els, style) => {
          tl.fromTo(
            els,
            fromVarsFor(style),
            {
              ...toVarsFor(style),
              duration: style.startsWith('clip') ? 1.0 : 0.85,
              ease: style.startsWith('clip') ? 'power4.out' : 'power3.out',
              stagger,
            },
            0
          );
        });
      });

      // ── scroll-scrubbed parallax ────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-parallax]', container).forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.2');
        const scaleAmt = parseFloat(el.dataset.parallaxScale || '0');
        const scrollParent = el.closest<HTMLElement>('section') || el.parentElement || el;
        const vars: gsap.TweenVars = { yPercent: speed * 100, ease: 'none' };
        if (scaleAmt) vars.scale = 1 + scaleAmt;
        gsap.to(el, {
          ...vars,
          scrollTrigger: {
            trigger: scrollParent,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
      // ── scroll-drawn timeline line ────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-timeline-line]', container).forEach((line) => {
        const wrap = line.parentElement || line;
        gsap.set(line, { scaleY: 0, transformOrigin: 'top center' });
        gsap.to(line, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        });

        // Light up each dot as the drawn line reaches it.
        const dots = Array.from(wrap.querySelectorAll<HTMLElement>('[data-timeline-dot]'));
        dots.forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0.5, opacity: 0.35, boxShadow: '0 0 0px rgba(0,212,255,0)' },
            {
              scale: 1,
              opacity: 1,
              boxShadow: '0 0 14px rgba(0,212,255,0.8)',
              ease: 'none',
              scrollTrigger: {
                trigger: dot,
                start: 'top 75%',
                end: 'top 55%',
                scrub: 0.6,
              },
            }
          );
        });
      });

      // ── hover micro-interactions ───────────────────────────────
      // data-hover-tilt: subtle magnetic tilt/lift, purely additive to
      // whatever CSS :hover state already exists on the element.
      gsap.utils.toArray<HTMLElement>('[data-hover-tilt]', container).forEach((el) => {
        const quickX = gsap.quickTo(el, 'rotateY', { duration: 0.5, ease: 'power3.out' });
        const quickY = gsap.quickTo(el, 'rotateX', { duration: 0.5, ease: 'power3.out' });
        const quickLift = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
        gsap.set(el, { transformPerspective: 800, transformStyle: 'preserve-3d' });

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          quickX(px * 8);
          quickY(-py * 8);
        };
        const onEnter = () => quickLift(-4);
        const onLeave = () => {
          quickX(0);
          quickY(0);
          quickLift(0);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerenter', onEnter);
        el.addEventListener('pointerleave', onLeave);
        hoverCleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerenter', onEnter);
          el.removeEventListener('pointerleave', onLeave);
        });
      });
    }, container);

    // Recompute trigger positions once layout (fonts/images/data) settles.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      window.clearTimeout(refresh);
      hoverCleanups.forEach((fn) => fn());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
