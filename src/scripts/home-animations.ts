import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const belowScreen = (element: HTMLElement) =>
	element.getBoundingClientRect().top > window.innerHeight;

/** Words rise into place one after another; the original text is restored at the end. */
function riseWords(element: HTMLElement, vars: gsap.TweenVars = {}) {
	const split = SplitText.create(element, { type: 'words', mask: 'words' });
	return gsap.from(split.words, {
		yPercent: 110,
		duration: 0.8,
		ease: 'power3.out',
		stagger: 0.06,
		...vars,
		onComplete: () => split.revert(),
	});
}

/** Hero text comes in on load; headings and panels come in as they are scrolled to. */
export function startHomeAnimations() {
	const root = document.documentElement;

	// If the safety timeout already revealed the text, don't hide it again.
	if (root.classList.contains('hero-pending')) {
		riseWords(document.querySelector<HTMLElement>('.opsore-hero h1')!, { duration: 1, stagger: 0.12 });
		gsap.from('.opsore-hero :is(.tagline, .hero-search, .actions)', {
			y: 28,
			autoAlpha: 0,
			duration: 0.8,
			delay: 0.35,
			ease: 'power3.out',
			stagger: 0.14,
			clearProps: 'all',
		});
		root.classList.remove('hero-pending');
	}

	// Only things still below the screen, so nothing already visible blinks out.
	for (const heading of gsap.utils.toArray<HTMLElement>('[data-split]').filter(belowScreen)) {
		riseWords(heading, { scrollTrigger: { trigger: heading, start: 'top 90%', once: true } });
	}

	const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter(belowScreen);
	if (!blocks.length) return;

	gsap.set(blocks, { y: 48, opacity: 0 });
	const show = (batch: Element[]) =>
		gsap.to(batch, {
			y: 0,
			opacity: 1,
			duration: 0.8,
			ease: 'power2.out',
			stagger: 0.12,
			overwrite: true,
			clearProps: 'transform,opacity',
		});
	ScrollTrigger.batch(blocks, { start: 'top 90%', once: true, onEnter: show });

	// Keyboard users can reach a block before it is scrolled into view.
	for (const block of blocks) block.addEventListener('focusin', () => show([block]), { once: true });
}
