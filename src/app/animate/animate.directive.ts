import {
  afterNextRender,
  booleanAttribute,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from '@angular/core';

// Native replacement for @wizdm/animate's `wmAnimate` (same keyframes, easings and timings).
const BOUNCE_EASING = 'cubic-bezier(0.215, 0.61, 0.355, 1)';

const fade = (transform: string): Keyframe[] => [
  { opacity: 0, transform },
  { opacity: 1, transform: 'none' },
];

const bounceInFrom = (axis: 'X' | 'Y', sign: 1 | -1): Keyframe[] => [
  { opacity: 0, transform: `translate${axis}(${sign * 100}%)`, offset: 0 },
  { opacity: 1, transform: `translate${axis}(${-sign * 25}px)`, offset: 0.6 },
  { transform: `translate${axis}(${sign * 10}px)`, offset: 0.75 },
  { transform: `translate${axis}(${-sign * 5}px)`, offset: 0.9 },
  { opacity: 1, transform: `translate${axis}(0)`, offset: 1 },
];

export const ANIMATIONS: Record<string, { keyframes: Keyframe[]; easing: string }> = {
  fadeIn: { keyframes: fade('none'), easing: 'ease-in' },
  fadeInRight: { keyframes: fade('translateX(-20px)'), easing: 'ease-in' },
  fadeInLeft: { keyframes: fade('translateX(20px)'), easing: 'ease-in' },
  fadeInUp: { keyframes: fade('translateY(20px)'), easing: 'ease-in' },
  fadeInDown: { keyframes: fade('translateY(-20px)'), easing: 'ease-in' },
  bounceIn: {
    keyframes: [
      { transform: 'scale(0.3)', opacity: 0, offset: 0 },
      { transform: 'scale(1.1)', offset: 0.2 },
      { transform: 'scale(0.9)', offset: 0.4 },
      { transform: 'scale(1.03)', opacity: 1, offset: 0.6 },
      { transform: 'scale(0.97)', offset: 0.8 },
      { transform: 'scale(1)', opacity: 1, offset: 1 },
    ],
    easing: BOUNCE_EASING,
  },
  bounceInUp: { keyframes: bounceInFrom('Y', 1), easing: BOUNCE_EASING },
  bounceInDown: { keyframes: bounceInFrom('Y', -1), easing: BOUNCE_EASING },
  landing: {
    keyframes: [
      { transform: 'scale(1.2)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    easing: 'ease',
  },
};

export const SPEEDS: Record<string, number> = {
  slower: 3000,
  slow: 2000,
  normal: 1000,
  fast: 500,
  faster: 300,
};

/** A bare `aos` attribute means "animate when 50% visible"; omitting it animates immediately. */
function aosThreshold(value: unknown): number {
  if (value === '' || value === true) return 0.5;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0.5;
}

/**
 * Hides the host element and animates it into view, either immediately or when it
 * scrolls into the viewport (`aos`). Unless `once` is set, the element hides again
 * after fully leaving the viewport and replays the animation on its way back.
 *
 * Usage: `<div appAnimate="fadeIn" speed="fast" aos="0.1" once>`
 */
@Directive({ selector: '[appAnimate]' })
export class AnimateDirective {
  readonly animation = input.required<string>({ alias: 'appAnimate' });
  readonly speed = input<string>('normal');
  readonly aos = input(0, { transform: aosThreshold });
  readonly once = input(false, { transform: booleanAttribute });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private running?: Animation;
  private played = false;

  constructor() {
    this.el.style.opacity = '0';
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const threshold = this.aos();
      if (threshold <= 0 || typeof IntersectionObserver === 'undefined') {
        this.play();
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= threshold) {
            this.play();
            if (this.once()) observer.disconnect();
          } else if (entry.intersectionRatio <= 0) {
            this.reset();
          }
        },
        { threshold: [0, threshold] },
      );
      observer.observe(this.el);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    destroyRef.onDestroy(() => this.running?.cancel());
  }

  private play(): void {
    if (this.played) return;
    this.played = true;
    this.el.style.opacity = '';
    const config = ANIMATIONS[this.animation()];
    if (!config) return;
    this.running = this.el.animate?.(config.keyframes, {
      duration: SPEEDS[this.speed()] ?? SPEEDS['normal'],
      easing: config.easing,
    });
  }

  private reset(): void {
    if (!this.played) return;
    this.played = false;
    this.running?.cancel();
    this.el.style.opacity = '0';
  }
}
