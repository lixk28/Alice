const path = require('path');
const { createRequire } = require('module');
const postcssImport = require('postcss-import');

/*
    pseudocode's published stylesheet begins with a CDN KaTeX @import. The
    theme ships its own KaTeX, so that import must not survive: postcss-import
    inlines the local package stylesheet, then this plugin removes the remote
    @import instead of letting the browser fetch a second KaTeX build.
*/
const removeRemoteImports = {
	postcssPlugin: 'alice-remove-remote-imports',
	Once(root) {
		root.walkAtRules('import', (rule) => {
			if (/^url\(\s*['"]?https?:\/\//i.test(rule.params)) {
				rule.remove();
			}
		});
	}
};

/*
    postcss-import's default resolver also probes web_modules as it walks up
    from the source file. Under Hugo's Node permission model that can hit a
    directory outside allowRead before it reaches the package. Hugo provides
    NODE_PATH for the site's node_modules; try that first, then resolve from
    the importing file.
*/
const resolveImport = (id, base) => {
	if (!id.startsWith('.')) {
		const nodePath = (process.env.NODE_PATH || '')
			.split(path.delimiter)
			.filter(Boolean);
		for (const dir of nodePath) {
			try {
				return Promise.resolve(require.resolve(id, { paths: [dir] }));
			} catch {
				/* try the next path */
			}
		}
	}
	const requireFrom = createRequire(path.join(base, 'noop.js'));
	return Promise.resolve(requireFrom.resolve(id));
};

module.exports = {
	plugins: [
		postcssImport({ resolve: resolveImport }),
		removeRemoteImports
	],
	map: false
};
