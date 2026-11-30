/*
    pseudocode.js entry, bundled by js.Build.

    Import the prebuilt browser bundle rather than the package's CommonJS main:
    the main module statically requires katex, which would pull a second KaTeX
    into this bundle even though the active engine already set window.katex.
    The browser bundle keeps that require behind a runtime typeof check and
    falls back to the same global, so it stays small and uses the engine's copy.

    It is loaded through require() and built as an IIFE, not as an ES module:
    the browser bundle predates strict mode and assigns a few undeclared
    variables (attrVal, ifCond, ...). A classic script tolerated those implicit
    globals; an ES module would throw on the first one.

    window.pseudocode and window.renderAlgorithm are kept because the classic
    script this replaces exposed both; the engine entries call renderAlgorithm
    once the page is ready.
*/
const pseudocode = require('pseudocode/build/pseudocode.min.js');

window.pseudocode = pseudocode;

window.renderAlgorithm = () => {
	pseudocode.renderClass('algorithm', window.ALICE_PSEUDOCODE_OPTIONS || {});
};
