import PhotoSwipeLightbox from 'photoswipe/lightbox';
import PhotoSwipe from 'photoswipe';
import PhotoSwipeThumbs from 'photoswipe-thumbs-plugin';

const lightbox = new PhotoSwipeLightbox({
	gallery: 'body',
	children: 'a',
	pswpModule: PhotoSwipe,
	padding: { top: 0, bottom: 88, left: 0, right: 0 }
});

const getSize = (img) => {
	if (!img) {
		return null;
	}
	/* Fall back to the rendered size for SVG images, which often have no
	   natural width/height. */
	const width = img.naturalWidth || img.width;
	const height = img.naturalHeight || img.height;
	return width && height ? { width, height } : null;
};

const setSize = (link, img) => {
	const size = getSize(img);
	if (!link || !size) {
		return false;
	}
	link.dataset.pswpWidth = String(size.width);
	link.dataset.pswpHeight = String(size.height);
	return true;
};

/* PhotoSwipe needs the full image dimensions. The build only knows them
   for page resources, so copy them from the thumbnail once it loads. */
document.querySelectorAll('a.pswp-item img').forEach((img) => {
	const link = img.closest('a.pswp-item');
	const syncSize = () => { setSize(link, img); };
	if (img.complete) {
		syncSize();
	} else {
		img.addEventListener('load', syncSize, { once: true });
	}
});

lightbox.addFilter('domItemData', (itemData, element, linkEl) => {
	if (linkEl && (!itemData.width || !itemData.height)) {
		const size = getSize(linkEl.querySelector('img'));
		if (size) {
			itemData.width = itemData.w = size.width;
			itemData.height = itemData.h = size.height;
		}
	}
	return itemData;
});

/* If the thumbnail has not loaded yet, read the full image's dimensions
   before opening instead of handing PhotoSwipe a 0x0 slide. */
document.addEventListener('click', (event) => {
	const target = event.target instanceof Element ? event.target : null;
	const link = target ? target.closest('a.pswp-item') : null;
	if (!link || link.dataset.pswpWidth) {
		return;
	}
	if (setSize(link, link.querySelector('img'))) {
		return;
	}
	event.preventDefault();
	event.stopImmediatePropagation();
	const probe = new Image();
	probe.onload = () => {
		const size = getSize(probe);
		if (!size) {
			window.location.href = link.href;
			return;
		}
		link.dataset.pswpWidth = String(size.width);
		link.dataset.pswpHeight = String(size.height);
		link.click();
	};
	probe.onerror = () => { window.location.href = link.href; };
	probe.src = link.href;
}, true);

new PhotoSwipeThumbs(lightbox);

/* Images with a `gallery` name share that group. Images without one get an
   individual group, so each opens in its own single-image lightbox. */
const groups = new Map();
const groupByLink = new WeakMap();
const createGroup = () => {
	const source = document.createElement('div');
	source.hidden = true;
	document.body.appendChild(source);
	return { links: [], source };
};

document.querySelectorAll('a.pswp-item').forEach((link) => {
	const name = link.dataset.pswpGallery;
	let group;
	if (name) {
		group = groups.get(name);
		if (!group) {
			group = createGroup();
			groups.set(name, group);
		}
	} else {
		group = createGroup();
	}
	group.links.push(link);
	groupByLink.set(link, group);
});

const buildSource = (group) => {
	while (group.source.firstChild) {
		group.source.removeChild(group.source.firstChild);
	}
	group.links.forEach((link) => {
		const clone = link.cloneNode(false);
		clone.classList.remove('pswp-item');
		group.source.appendChild(clone);
	});
};

/* Open the clicked image's own group. The size handler above runs first and
   probes a missing image size before this handler sees the click. */
document.addEventListener('click', (event) => {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.pswp) {
		return;
	}
	const target = event.target instanceof Element ? event.target : null;
	const link = target ? target.closest('a.pswp-item') : null;
	if (!link) {
		return;
	}
	const group = groupByLink.get(link);
	if (!group) {
		return;
	}
	event.preventDefault();
	event.stopImmediatePropagation();
	buildSource(group);
	lightbox.options.gallery = group.source;
	const point = event.clientX || event.clientY ? { x: event.clientX, y: event.clientY } : null;
	lightbox.loadAndOpen(group.links.indexOf(link), { gallery: group.source }, point);
}, true);
