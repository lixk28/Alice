/*
    MathJax 3 entry, bundled by js.Build.

    The page-specific values (switches, delimiters, and the font URL) arrive in
    window.ALICE_TEX, emitted by layouts/_partials/tex.html: they differ per
    page, so they cannot live in this cacheable bundle.

    The CHTML bundle is imported dynamically on purpose. MathJax reads
    window.MathJax when it starts, and a static import would execute before this
    file could set it.
*/
const config = window.ALICE_TEX || {};

const DEFAULT_INLINE = ['\\(', '\\)'];
const DEFAULT_BLOCK = ['\\[', '\\]'];

const inlineMath = [];
const displayMath = [];

if (config.math) {
	inlineMath.push([config.inlineBegin, config.inlineEnd]);
	displayMath.push([config.blockBegin, config.blockEnd]);

	/* Keep the default backslash pair as a fallback when the page picks a
	   different delimiter, matching the behaviour of the old inline config. */
	if (config.inlineBegin !== DEFAULT_INLINE[0] || config.inlineEnd !== DEFAULT_INLINE[1]) {
		inlineMath.push(DEFAULT_INLINE);
	}
	if (config.blockBegin !== DEFAULT_BLOCK[0] || config.blockEnd !== DEFAULT_BLOCK[1]) {
		displayMath.push(DEFAULT_BLOCK);
	}
}

window.MathJax = {
	tex: {
		inlineMath: config.math ? inlineMath : [],
		displayMath: config.math ? displayMath : [],
		processEnvironments: Boolean(config.math),
		processEscapes: true
	},
	chtml: config.fontURL ? { fontURL: config.fontURL } : {},
	loader: config.mathjaxRoot ? { paths: { mathjax: config.mathjaxRoot } } : {},
	startup: {
		ready: () => {
			window.MathJax.startup.defaultReady();
			if (config.algorithm && typeof window.renderAlgorithm === 'function') {
				window.renderAlgorithm();
			}
		}
	}
};

import('mathjax/es5/tex-chtml-full.js');
