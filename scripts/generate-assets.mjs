// Generates the static share images and PWA icons. Run with `npm run assets`.
// The output is committed so GitHub Pages serves it without a build step.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import nextOg from "next/og.js";
import React from "react";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const h = React.createElement;

const color = {
  background: "#0C0A09",
  foreground: "#FAFAF9",
  muted: "#A8A29E",
  border: "#292524",
  accent: "#F59E0B",
};

const locales = [
  {
    file: "og-id.png",
    language: "BAHASA INDONESIA",
    description:
      "Sistem enterprise: HR, ERP, dan manajemen aset perkeretaapian.",
  },
  {
    file: "og-en.png",
    language: "ENGLISH",
    description: "Enterprise systems: HR, ERP, and railway asset management.",
  },
];

function loadFont(name, relativePath, weight, style = "normal") {
  return readFile(`${root}/node_modules/geist/dist/fonts/${relativePath}`).then(
    (buffer) => ({
      name,
      data: buffer.buffer.slice(
        buffer.byteOffset,
        buffer.byteOffset + buffer.byteLength,
      ),
      weight,
      style,
    }),
  );
}

const fonts = await Promise.all([
  loadFont("Geist", "geist-sans/Geist-Regular.ttf", 400),
  loadFont("Geist", "geist-sans/Geist-Bold.ttf", 700),
  loadFont("Geist Mono", "geist-mono/GeistMono-Regular.ttf", 400),
  loadFont("Geist Mono", "geist-mono/GeistMono-Medium.ttf", 500),
]);

function shareImage(locale) {
  return h(
    "div",
    {
      style: {
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        backgroundColor: color.background,
        color: color.foreground,
        fontFamily: "Geist",
      },
    },
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
        },
      },
      // Prompt line: the site's terminal identity, in the accent color.
      h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontFamily: "Geist Mono",
            fontSize: 24,
            fontWeight: 500,
          },
        },
        h("span", { style: { color: color.accent } }, "ady@portfolio:~$"),
        h("span", { style: { color: color.foreground } }, "whoami"),
        h("span", {
          style: {
            display: "block",
            width: 10,
            height: 24,
            backgroundColor: color.accent,
          },
        }),
      ),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column" } },
        h(
          "span",
          {
            style: {
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
            },
          },
          "Ady Shaputra",
        ),
        h(
          "span",
          {
            style: {
              marginTop: 18,
              fontSize: 32,
              fontWeight: 400,
              color: color.muted,
            },
          },
          "Fullstack Software Engineer",
        ),
        h(
          "span",
          {
            style: {
              marginTop: 22,
              maxWidth: 760,
              fontSize: 26,
              fontWeight: 400,
              lineHeight: 1.45,
              color: color.muted,
            },
          },
          locale.description,
        ),
      ),
      h(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          },
        },
        h(
          "span",
          {
            style: {
              fontFamily: "Geist Mono",
              fontSize: 22,
              color: color.muted,
            },
          },
          "adyshaputraa.github.io",
        ),
        h(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "10px",
            },
          },
          h(
            "span",
            {
              style: {
                fontFamily: "Geist Mono",
                fontSize: 16,
                fontWeight: 500,
                letterSpacing: "0.16em",
                color: color.muted,
              },
            },
            locale.language,
          ),
          h(
            "span",
            {
              style: {
                fontFamily: "Geist Mono",
                fontSize: 72,
                fontWeight: 500,
                lineHeight: 1,
                color: color.accent,
              },
            },
            ">_",
          ),
        ),
      ),
    ),
  );
}

await mkdir(`${root}/public/og`, { recursive: true });

for (const locale of locales) {
  const image = new nextOg.ImageResponse(shareImage(locale), {
    width: 1200,
    height: 630,
    fonts,
  });
  await writeFile(
    `${root}/public/og/${locale.file}`,
    Buffer.from(await image.arrayBuffer()),
  );
  console.log(`public/og/${locale.file}`);
}

const icon = await readFile(`${root}/public/icon.svg`);
for (const size of [192, 512]) {
  await sharp(icon)
    .resize(size, size)
    .png()
    .toFile(`${root}/public/icon-${size}.png`);
  console.log(`public/icon-${size}.png`);
}
