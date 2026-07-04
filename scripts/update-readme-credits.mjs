import { readdir, readFile, writeFile } from "node:fs/promises";

const readmePath = new URL("../README.md", import.meta.url);
const packagePath = new URL("../package.json", import.meta.url);
const contentPath = new URL("../src/content/", import.meta.url);

const startMarker = "<!-- credits:start -->";
const endMarker = "<!-- credits:end -->";

const packageCredits = {
	"@11ty/eleventy-img": {
		name: "Eleventy Image",
		url: "https://www.11ty.dev/docs/plugins/image/",
		thanks: "for image optimization, responsive image output, and WebP generation.",
	},
	"@11ty/eleventy-plugin-rss": {
		name: "Eleventy RSS",
		url: "https://www.11ty.dev/docs/plugins/rss/",
		thanks: "for feed helpers and Atom/RSS support.",
	},
	"@awesome.me/buildawesome": {
		name: "Build Awesome",
		url: "https://www.npmjs.com/package/@awesome.me/buildawesome",
		thanks: "for the Eleventy-powered build system.",
	},
	"eleventy-plugin-toc": {
		name: "eleventy-plugin-toc",
		url: "https://github.com/jdsteinbach/eleventy-plugin-toc",
		thanks: "for table of contents generation.",
	},
	"js-yaml": {
		name: "js-yaml",
		url: "https://github.com/nodeca/js-yaml",
		thanks: "for YAML data parsing.",
	},
	"markdown-it": {
		name: "markdown-it",
		url: "https://github.com/markdown-it/markdown-it",
		thanks: "for Markdown rendering.",
	},
	"markdown-it-anchor": {
		name: "markdown-it-anchor",
		url: "https://github.com/valeriangalliat/markdown-it-anchor",
		thanks: "for heading anchors.",
	},
	"markdown-it-attrs": {
		name: "markdown-it-attrs",
		url: "https://github.com/arve0/markdown-it-attrs",
		thanks: "for Markdown attributes.",
	},
	"markdown-it-footnote": {
		name: "markdown-it-footnote",
		url: "https://github.com/markdown-it/markdown-it-footnote",
		thanks: "for footnote support.",
	},
	"markdown-it-image-figures": {
		name: "markdown-it-image-figures",
		url: "https://github.com/Antonio-Laguna/markdown-it-image-figures",
		thanks: "for figure and caption handling.",
	},
};

const staticCredits = [
	{
		name: "Pagefind",
		url: "https://pagefind.app/",
		thanks: "for static site search.",
	},
];

const imageCreditPatterns = [
	/attribution/i,
	/commons\.wikimedia\.org/i,
	/credit/i,
	/eia/i,
	/istock/i,
	/nasa/i,
	/noaa/i,
	/nps/i,
	/pexels/i,
	/photo/i,
	/pixabay/i,
	/public domain/i,
	/source/i,
	/wikipedia/i,
	/wikimedia commons/i,
];

function sortedEntries(dependencies = {}) {
	return Object.entries(dependencies).sort(([a], [b]) => a.localeCompare(b));
}

function creditForPackage(packageName, version) {
	const credit = packageCredits[packageName] ?? {
		name: packageName,
		url: `https://www.npmjs.com/package/${encodeURIComponent(packageName)}`,
		thanks: "for supporting the site build.",
	};

	return `- [${credit.name}](${credit.url}) (${version}) ${credit.thanks}`;
}

async function contentFiles(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = await Promise.all(entries.map(async (entry) => {
		const path = new URL(entry.name, `${directory.href}${directory.href.endsWith("/") ? "" : "/"}`);

		if (entry.isDirectory()) {
			return contentFiles(path);
		}

		return /\.(html|md|njk)$/i.test(entry.name) ? [path] : [];
	}));

	return files.flat();
}

function cleanMarkdown(value) {
	return value
		.replace(/&quot;/g, "\"")
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
		.replace(/[*`]/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

function truncate(value, length = 220) {
	return value.length > length ? `${value.slice(0, length - 1).trim()}...` : value;
}

function hasImageCredit(title) {
	return imageCreditPatterns.some((pattern) => pattern.test(title));
}

async function imageCreditsFromContent() {
	const files = await contentFiles(contentPath);
	const credits = new Map();

	await Promise.all(files.map(async (file) => {
		const content = await readFile(file, "utf8");
		const imageMatches = content.matchAll(/!\[([^\]]*)\]\((\S+)\s+"([^"]+)"\)/g);

		for (const match of imageMatches) {
			const [, alt, src, title] = match;
			const cleanTitle = cleanMarkdown(title);

			if (!src.startsWith("/assets/img/") || !hasImageCredit(cleanTitle)) {
				continue;
			}

			const label = cleanMarkdown(alt) || src.split("/").pop();
			credits.set(src, `- \`${src}\` — ${truncate(label, 90)}. ${truncate(cleanTitle)}`);
		}
	}));

	return [...credits.entries()]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([, credit]) => credit);
}

async function renderCredits(packageJson) {
	const runtimeCredits = sortedEntries(packageJson.dependencies).map(([name, version]) => creditForPackage(name, version));
	const devCredits = sortedEntries(packageJson.devDependencies).map(([name, version]) => creditForPackage(name, version));
	const staticCreditLines = staticCredits.map((credit) => `- [${credit.name}](${credit.url}) ${credit.thanks}`);
	const imageCreditLines = await imageCreditsFromContent();
	const imageCredits = imageCreditLines.length
		? imageCreditLines.join("\n")
		: "- Image credits are listed in the page captions where available.";

	return `${startMarker}
This section is generated from \`package.json\` and image metadata in \`src/content\`. Run \`npm run update:credits\` after changing npm dependencies or image captions.

Thank you to the open-source projects that make this site possible:

${runtimeCredits.join("\n")}

Development dependencies:

${devCredits.join("\n")}

Site services and tools:

${staticCreditLines.join("\n")}

Icon credits:

- [Phosphor Icons](https://phosphoricons.com/) provides the RSS and Explore icons used in the site chrome. Phosphor is a passion project by [Helena Zhang](https://helenazhang.com/) and [Tobias Fried](https://tobiasfried.com/).

Image credits:

${imageCredits}
${endMarker}`;
}

const [readme, packageFile] = await Promise.all([
	readFile(readmePath, "utf8"),
	readFile(packagePath, "utf8"),
]);

const packageJson = JSON.parse(packageFile);
const generatedCredits = await renderCredits(packageJson);

const creditsBlockPattern = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);

let nextReadme;
if (creditsBlockPattern.test(readme)) {
	nextReadme = readme.replace(creditsBlockPattern, generatedCredits);
} else {
	nextReadme = readme.replace(
		/## Credits\s+[\s\S]*?(?=\n## |$)/,
		`## Credits\n\n${generatedCredits}\n`
	);
}

if (nextReadme !== readme) {
	await writeFile(readmePath, nextReadme);
}
