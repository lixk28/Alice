document.addEventListener('DOMContentLoaded', () => {
	if (typeof GLightbox === 'undefined') {
		return;
	}
	GLightbox({
		selector: '.glightbox',
		touchNavigation: true,
		touchFollowAxis: true,
		keyboardNavigation: true,
		closeButton: true
	});
});
