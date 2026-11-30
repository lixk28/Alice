/*
    Client-side KaTeX entry, bundled by js.Build.

    window.ALICE_TEX (emitted by layouts/_partials/tex.html) carries the
    page-specific switches and delimiters. window.katex is exposed because
    pseudocode.js and Waline's texRender both reach for the `katex` global.
*/
import katex from 'katex';
import renderMathInElement from 'katex/contrib/auto-render';

const config = window.ALICE_TEX || {};

window.katex = katex;
/* The classic scripts this bundle replaces exposed both globals; keep them so
   page scripts and comment widgets that call them keep working. */
window.renderMathInElement = renderMathInElement;

const DEFAULT_INLINE = ['\\(', '\\)'];
const DEFAULT_BLOCK = ['\\[', '\\]'];

const delimiters = [];

if (config.math) {
	/* Block delimiters must come before the inline ones: rules are processed
	   in order, so "$$" would otherwise be read as an empty "$...$". */
	delimiters.push({ left: config.blockBegin, right: config.blockEnd, display: true });
	if (config.blockBegin !== DEFAULT_BLOCK[0] || config.blockEnd !== DEFAULT_BLOCK[1]) {
		delimiters.push({ left: DEFAULT_BLOCK[0], right: DEFAULT_BLOCK[1], display: true });
	}
	delimiters.push({ left: config.inlineBegin, right: config.inlineEnd, display: false });
	if (config.inlineBegin !== DEFAULT_INLINE[0] || config.inlineEnd !== DEFAULT_INLINE[1]) {
		delimiters.push({ left: DEFAULT_INLINE[0], right: DEFAULT_INLINE[1], display: false });
	}
}

const onReady = (fn) => {
	if (document.readyState === 'complete') {
		fn();
	} else {
		document.addEventListener('DOMContentLoaded', fn, { once: true });
	}
};

onReady(() => {
	if (config.math) {
		renderMathInElement(document.body, {
			// https://katex.org/docs/autorender.html
			delimiters,
			throwOnError: false
		});
	}
	if (config.algorithm && typeof window.renderAlgorithm === 'function') {
		window.renderAlgorithm();
	}
});
