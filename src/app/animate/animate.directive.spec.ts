import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AnimateDirective } from './animate.directive';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  disconnected = false;

  constructor(
    readonly callback: ObserverCallback,
    readonly options: IntersectionObserverInit,
  ) {
    FakeIntersectionObserver.instances.push(this);
  }

  observe(): void {}
  disconnect(): void {
    this.disconnected = true;
  }
  emit(intersectionRatio: number): void {
    this.callback([{ intersectionRatio }]);
  }
}

@Component({
  imports: [AnimateDirective],
  template: `
    <div id="immediate" appAnimate="fadeIn" speed="fast"></div>
    <div id="scroll" appAnimate="fadeInLeft" aos="0.1"></div>
    <div id="bare" appAnimate="fadeIn" aos></div>
    <div id="once" appAnimate="bounceInUp" aos="0.1" once></div>
  `,
})
class HostComponent {}

describe('AnimateDirective', () => {
  let animate: ReturnType<typeof vi.fn>;

  function render() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.tick();
    const el = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
    const observerFor = (threshold: number) =>
      FakeIntersectionObserver.instances.find(
        (o) => (o.options.threshold as number[])[1] === threshold && !o.disconnected,
      )!;
    return { el, observerFor };
  }

  beforeEach(() => {
    FakeIntersectionObserver.instances = [];
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    animate = vi.fn(() => ({ cancel: vi.fn() }));
    HTMLElement.prototype.animate = animate as unknown as HTMLElement['animate'];
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('plays immediately when no aos threshold is given', () => {
    const { el } = render();
    expect(el('immediate').style.opacity).toBe('');
    expect(animate).toHaveBeenCalledWith(expect.any(Array), { duration: 500, easing: 'ease-in' });
  });

  it('stays hidden until scrolled past the aos threshold, then replays after leaving view', () => {
    const { el, observerFor } = render();
    const scroll = el('scroll');
    const observer = observerFor(0.1);
    expect(scroll.style.opacity).toBe('0');

    observer.emit(0.05);
    expect(scroll.style.opacity).toBe('0');

    observer.emit(0.1);
    expect(scroll.style.opacity).toBe('');

    observer.emit(0);
    expect(scroll.style.opacity).toBe('0');

    observer.emit(0.5);
    expect(scroll.style.opacity).toBe('');
  });

  it('treats a bare aos attribute as a 50% threshold', () => {
    const { observerFor } = render();
    expect(observerFor(0.5)).toBeDefined();
  });

  it('only animates once when `once` is set', () => {
    const { el, observerFor } = render();
    const observers = FakeIntersectionObserver.instances.filter(
      (o) => (o.options.threshold as number[])[1] === 0.1,
    );
    const onceObserver = observers[1];
    onceObserver.emit(1);

    expect(el('once').style.opacity).toBe('');
    expect(onceObserver.disconnected).toBe(true);
    expect(observerFor(0.1)).toBe(observers[0]);
  });
});
