/* Adopted and modified from https://lab.hakim.se/progress-nav */
window.addEventListener('DOMContentLoaded', function() {
    const TOP_MARGIN = 0.1;
    const BOTTOM_MARGIN = 0.1;
    const windowHeight = window.innerHeight;
    const article = document.querySelector("article");
    const articleBottom = article.getBoundingClientRect().bottom;

    var toc, huntland, snakePath;
    var tocItems = [];
    var tocItemDataArr = [];
    var pathLength, lastPathStart, lastPathEnd, lastPathLength;

    window.addEventListener('resize', function () {
        // console.log('resize');
        updateTOC();
        drawPath();
    });
    window.addEventListener('scroll', syncState);
    // The fold animation is CSS. Redraw after the grid-row transition settles,
    // and keep a timer fallback for reduced motion, where it is disabled.
    var tocRedrawTimer;
    function redrawTOC() {
        updateTOC();
        drawPath();
    }
    document.addEventListener('change', function (event) {
        if (!event.target.classList ||
            !event.target.classList.contains('toc-collapse-input')) return;
        var reduceMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var animated = !!(window.CSS && CSS.supports &&
            CSS.supports("selector(:has(*))"));
        clearTimeout(tocRedrawTimer);
        tocRedrawTimer = setTimeout(redrawTOC, reduceMotion || !animated ? 0 : 230);
    });
    document.addEventListener('transitionend', function (event) {
        if (event.propertyName !== 'grid-template-rows') return;
        if (!event.target.classList ||
            !event.target.classList.contains('toc-parent')) return;
        redrawTOC();
    });

    updateTOC();
    drawPath();

    function updateTOC() {
        const droptoc = document.querySelector("aside#droptoc");
        const sidetoc = document.querySelector("aside#sidetoc");
        if (!droptoc || !sidetoc)
            return;

        const droptocStyle = window.getComputedStyle(droptoc);
        const sidetocStyle = window.getComputedStyle(sidetoc);
        if (droptocStyle.display == 'none' && sidetocStyle.display == 'none')
            return;

        toc = droptocStyle.display == 'none' ? sidetoc : droptoc;

        huntland = toc.querySelector("div#toc-hunting-land");
        snakePath = huntland.querySelector("svg#toc-snake > path");
        // Skip anchors hidden by the display fallback or by a collapsed
        // ancestor. The CSS animation clips the group without taking it out
        // of layout, so the checkbox state is the reliable source.
        tocItems = Array.from(huntland.querySelectorAll("li")).filter(function (item) {
            if (item.offsetParent === null) return false;
            var node = item.parentElement;
            while (node && node !== huntland) {
                if (node.matches && node.matches("li.toc-parent")) {
                    var input = node.querySelector(":scope > .toc-collapse-input");
                    if (input && !input.checked) return false;
                }
                node = node.parentElement;
            }
            return true;
        });

        // Cache toc item data
        tocItemDataArr = tocItems.map(function (item) {
            const anchor = item.querySelector('a');
            // .slice(1) to Remove the leading '#'
            const target = anchor.getAttribute("href").slice(1);
            // FIXME: Configurable heading levels
            const heading = article.querySelector(`h2#${target}, h3#${target}, h4#${target}`);

            return {
                listItem: item,
                anchor: anchor,
                heading: heading
            };
        });
    }

    function drawPath() {
        var path = [];
		// var pathIndent;

        tocItemDataArr.forEach((item, i) => {
            var x = item.anchor.offsetLeft - 6,
                y = item.anchor.offsetTop,
                h = item.anchor.offsetHeight;

            if (i === 0) {
                path.push('M', x, y, 'L', x, y + h);
                item.pathStart = 0;
            } else {
                // if (pathIndent !== x)
                //     path.push('L', pathIndent, y);

                path.push('L', x, y);

				snakePath.setAttribute('d', path.join(' '));
				item.pathStart = snakePath.getTotalLength() || 0;

				path.push('L', x, y + h);
            }

            // pathIndent = x;
            snakePath.setAttribute('d', path.join(' '));
            item.pathEnd = snakePath.getTotalLength();
        });

        pathLength = snakePath.getTotalLength();
        syncState();
    }

    function syncState() {
        var pathStart = pathLength,
            pathEnd = 0;
        var nVisibleItems = 0;

        tocItemDataArr.forEach((item, i) => {
            var headingBounds = item.heading.getBoundingClientRect();
            var sectionTop = headingBounds.top,
                sectionBot = i + 1 < tocItemDataArr.length
                           ? tocItemDataArr[i + 1].heading.getBoundingClientRect().bottom
                           : articleBottom;

            if (sectionBot >= windowHeight * TOP_MARGIN &&
                sectionTop <= windowHeight * (1 - BOTTOM_MARGIN)) {
                pathStart = Math.min(item.pathStart, pathStart);
                pathEnd = Math.max(item.pathEnd, pathEnd);
                nVisibleItems += 1;
                item.listItem.classList.add('visible');
            } else {
                item.listItem.classList.remove('visible');
            }
        });

        if (nVisibleItems > 0 && pathStart < pathEnd) {
			if (pathStart !== lastPathStart || pathEnd !== lastPathEnd || pathLength !== lastPathLength) {
				snakePath.setAttribute('stroke-dashoffset', '1');
				snakePath.setAttribute('stroke-dasharray', '1, ' + pathStart + ', ' + (pathEnd - pathStart) + ', ' + pathLength);
				snakePath.setAttribute('opacity', 1);
			}
		} else {
			snakePath.setAttribute('opacity', 0);
		}

        lastPathStart = pathStart;
		lastPathEnd = pathEnd;
		lastPathLength = pathLength;
    }
});
