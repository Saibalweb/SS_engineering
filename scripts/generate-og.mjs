import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const productOutputDir = path.join(publicDir, "images/og/products");

const WIDTH = 1200;
const HEIGHT = 630;
const BRAND_FONT = "DejaVu Sans, Noto Sans, Liberation Sans, Arial, sans-serif";
const MONO_FONT = "DejaVu Sans Mono, Liberation Mono, Noto Sans Mono, monospace";

const escapeXml = (value) =>
  value.replace(
    /[<>&"']/g,
    (character) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
      })[character],
  );

const truncate = (value, maxLength) =>
  value.length <= maxLength ? value : `${value.slice(0, maxLength - 1).trimEnd()}…`;

const wrapText = (value, maxChars, maxLines = 2) => {
  const words = value.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;

    if (next.length <= maxChars || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;

  const clipped = lines.slice(0, maxLines);
  clipped[maxLines - 1] = truncate(clipped[maxLines - 1], maxChars - 1);
  return clipped;
};

const loadTsModule = async (relativePath) => {
  const filePath = path.join(root, relativePath);
  const source = await readFile(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filePath,
  });
  const dataUrl = `data:text/javascript;base64,${Buffer.from(outputText).toString(
    "base64",
  )}`;

  return import(dataUrl);
};

const buildOverlay = ({ eyebrow, title, subtitle, siteHost }) => {
  const titleLines = wrapText(title, 26, 2);
  const titleBaseline = 474;
  const lineHeight = 58;
  const lastTitleBaseline = titleBaseline + (titleLines.length - 1) * lineHeight;
  const subtitleBaseline = lastTitleBaseline + 62;

  const titleMarkup = titleLines
    .map(
      (line, index) =>
        `<text x="64" y="${titleBaseline + index * lineHeight}" font-family="${BRAND_FONT}" font-size="54" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join("\n");

  return `<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1730" stop-opacity="0.18" />
      <stop offset="0.42" stop-color="#0b1730" stop-opacity="0.22" />
      <stop offset="1" stop-color="#0b1730" stop-opacity="0.94" />
    </linearGradient>
    <linearGradient id="top-scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1730" stop-opacity="0.62" />
      <stop offset="1" stop-color="#0b1730" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)" />
  <rect width="${WIDTH}" height="260" fill="url(#top-scrim)" />
  <rect x="64" y="52" width="8" height="36" rx="4" fill="#f59e0b" />
  <text x="88" y="78" font-family="${BRAND_FONT}" font-size="21" font-weight="700" letter-spacing="3.5" fill="#ffffff">SS ENGINEERING WORKS</text>
  <text x="88" y="104" font-family="${BRAND_FONT}" font-size="14" letter-spacing="2" fill="#c9d6ee">PRECISION COMPONENTS · HOWRAH</text>
  <text x="1136" y="78" text-anchor="end" font-family="${MONO_FONT}" font-size="15" fill="#dbe4f5" opacity="0.85">${escapeXml(siteHost)}</text>
  <rect x="64" y="382" width="80" height="4" rx="2" fill="#f59e0b" />
  <text x="64" y="414" font-family="${BRAND_FONT}" font-size="17" font-weight="700" letter-spacing="2.4" fill="#fbbf24">${escapeXml(eyebrow.toUpperCase())}</text>
  ${titleMarkup}
  <text x="64" y="${subtitleBaseline}" font-family="${BRAND_FONT}" font-size="21" fill="#e5ecfa" opacity="0.95">${escapeXml(truncate(subtitle, 92))}</text>
</svg>`;
};

const createOgImage = async ({
  sourceImage,
  outputFile,
  eyebrow,
  title,
  subtitle,
  siteHost,
}) => {
  const image = await sharp(sourceImage)
    .rotate()
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
    .toBuffer();

  await sharp(image)
    .composite([
      {
        input: Buffer.from(buildOverlay({ eyebrow, title, subtitle, siteHost }), "utf8"),
        top: 0,
        left: 0,
      },
    ])
    .jpeg({
      quality: 82,
      progressive: true,
      mozjpeg: true,
      chromaSubsampling: "4:4:4",
    })
    .toFile(outputFile);
};

const { products } = await loadTsModule("src/data/products.ts");
const { site } = await loadTsModule("src/data/site.ts");

const siteHost = new URL(site.url).host;
const publicPath = (assetPath) => path.join(publicDir, assetPath.replace(/^\//, ""));

await mkdir(productOutputDir, { recursive: true });

for (const product of products) {
  const outputFile = path.join(productOutputDir, `${product.slug}.jpg`);

  await createOgImage({
    sourceImage: publicPath(product.image.src),
    outputFile,
    eyebrow: `${product.ref} · Manufactured to drawing`,
    title: product.name,
    subtitle: product.shortDesc,
    siteHost,
  });

  console.log(`Generated ${path.relative(root, outputFile)}`);
}

const defaultOutput = path.join(publicDir, "images/og/og-default.jpg");

await createOgImage({
  sourceImage: publicPath("/images/hero/hero-mark-iv.jpeg"),
  outputFile: defaultOutput,
  eyebrow: "Precision machining · Howrah",
  title: "Precision parts, built to drawing",
  subtitle: site.tagline,
  siteHost,
});

console.log(`Generated ${path.relative(root, defaultOutput)}`);
console.log(`Generated ${products.length} product OG images and 1 default OG image.`);
