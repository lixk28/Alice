/*
    KaTeX entry for the build-time ("hugo") engine, bundled by js.Build.

    transform.ToMath renders the formulas at build time, so this file only
    exists for tex.algorithm: pseudocode.js typesets its math through the
    client-side `katex` global, and it must use the KaTeX copy that matches the
    stylesheet Hugo's output relies on (params.tex.hugo.version).
*/
import katex from 'katex-hugo';

window.katex = katex;

if (window.ALICE_TEX && window.ALICE_TEX.algorithm && typeof window.renderAlgorithm === 'function') {
	if (document.readyState === 'complete') {
		window.renderAlgorithm();
	} else {
		document.addEventListener('DOMContentLoaded', window.renderAlgorithm, { once: true });
	}
}
