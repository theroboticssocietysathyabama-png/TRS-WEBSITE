import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

/**
 * Auto-rotating technical topic shown directly under the stable hero title.
 * Runs entirely on its own timer — no ScrollTrigger, no scroll dependency —
 * starting once `active` flips true (driven by the splash intro finishing)
 * and looping indefinitely until the component unmounts.
 */
const TOPICS = [
  'MACHINE LEARNING',
  'ROBOTICS',
  'ARTIFICIAL INTELLIGENCE',
  'COMPUTER VISION',
  'AUTONOMOUS SYSTEMS',
  'EMBEDDED SYSTEMS',
  'DRONE TECHNOLOGY',
  'IoT',
];

const ENTER_DURATION = 0.7;
const HOLD_DURATION = 1.7;
const EXIT_DURATION = 0.6;

export default function HeroTopicRotator({ active }: { active: boolean }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef(0);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    cancelledRef.current = false;
    const reduced = prefersReducedMotion();

    const playNext = () => {
      if (cancelledRef.current) return;
      const el = textRef.current;
      if (!el) return;

      el.textContent = TOPICS[indexRef.current];

      const tl = gsap.timeline({
        onComplete: () => {
          if (cancelledRef.current) return;
          indexRef.current = (indexRef.current + 1) % TOPICS.length;
          playNext();
        },
      });
      timelineRef.current = tl;

      if (reduced) {
        // prefers-reduced-motion: keep the topics changing, but as a plain
        // crossfade — no vertical movement, scale, or blur.
        gsap.set(el, { opacity: 0, y: 0, scale: 1, filter: 'none' });
        tl.to(el, { opacity: 1, duration: 0.4, ease: 'none' })
          .to(el, {}, `+=${HOLD_DURATION}`)
          .to(el, { opacity: 0, duration: 0.4, ease: 'none' });
      } else {
        gsap.set(el, { opacity: 0, y: 22, scale: 0.96, filter: 'blur(6px)' });
        tl.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: ENTER_DURATION,
          ease: 'power3.out',
        })
          .to(el, {}, `+=${HOLD_DURATION}`)
          .to(el, {
            opacity: 0,
            y: -18,
            scale: 0.97,
            filter: 'blur(5px)',
            duration: EXIT_DURATION,
            ease: 'power2.in',
          });
      }
    };

    playNext();

    return () => {
      cancelledRef.current = true;
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, [active]);

  return (
    <div className="hm-topicRotator">
      {/* The animated word itself is decorative/redundant motion — hide it
          from assistive tech so screen readers aren't read a new word every
          ~3s, and give them one static, complete summary instead. */}
      <span ref={textRef} className="hm-topicWord" aria-hidden="true" />
      <span className="hm-srOnly">
        Exploring machine learning, robotics, artificial intelligence, computer vision,
        autonomous systems, embedded systems, drone technology, and IoT.
      </span>
    </div>
  );
}
