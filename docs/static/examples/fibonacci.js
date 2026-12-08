'use strict';

function fibonacci(n) {
	if (n < 0) {
		throw new RangeError('n must be non-negative');
	}
	if (n <= 1) {
		return n;
	}
	return fibonacci(n - 1) + fibonacci(n - 2);
}

module.exports = { fibonacci };
