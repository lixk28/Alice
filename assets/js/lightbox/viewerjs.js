import Viewer from 'viewerjs';

/* A hidden source holds one <img> per viewer item. Viewer.js needs images,
   while the page markup uses linked thumbnails. */
const source = document.createElement('div');
source.hidden = true;
document.body.appendChild(source);

let viewer = null;
let pendingIndex = 0;

const groups = new Map();
const groupByLink = new WeakMap();
const createGroup = () => ({ links: [] });

document.querySelectorAll('a.viewerjs-item').forEach((link) => {
	const name = link.dataset.viewerGallery;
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
	while (source.firstChild) {
		source.removeChild(source.firstChild);
	}
	group.links.forEach((link) => {
		const original = link.querySelector('img');
		const image = document.createElement('img');
		image.src = original ? (original.currentSrc || original.src) : link.href;
		image.alt = original ? original.alt : '';
		image.dataset.fullSrc = link.href;
		source.appendChild(image);
	});
};

const createViewer = (index) => {
	pendingIndex = index;
	viewer = new Viewer(source, {
		className: 'alice-viewer',
		initialCoverage: 1,
		initialViewIndex: index,
		navigation: true,
		autoplay: false,
		navbar: { show: true, size: 'medium', position: 'bottom' },
		zoomOnWheel: 'ctrl',
		toolbar: {
			position: 'top',
			zoomIn: { show: true, size: 'large' },
			zoomOut: { show: true, size: 'large' },
			oneToOne: { show: true, size: 'large' },
			reset: { show: true, size: 'large' }
		},
		transition: { show: false },
		url: (image) => image.dataset.fullSrc || image.src,
		shown() {
			viewer.view(pendingIndex);
		}
	});
	viewer.show();
};

document.addEventListener('click', (event) => {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
		return;
	}
	const target = event.target instanceof Element ? event.target : null;
	const link = target ? target.closest('a.viewerjs-item') : null;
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
	const index = group.links.indexOf(link);
	if (!viewer) {
		createViewer(index);
		return;
	}
	viewer.update();
	pendingIndex = index;
	viewer.view(index);
}, true);
