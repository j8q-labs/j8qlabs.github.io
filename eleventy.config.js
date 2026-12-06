import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(fileURLToPath(import.meta.url));

// Reading speed used for every "N min read" label on the site.
const WORDS_PER_MINUTE = 230;

function countWords(text) {
  return text
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

export default function (eleventyConfig) {
  // Files served as they are: styles, scripts, images, the domain file,
  // and the report documents that posts link to.
  eleventyConfig.addPassthroughCopy({
    "src/assets": "assets",
    "src/CNAME": "CNAME",
    "src/favicon.png": "favicon.png",
    "src/logo.png": "logo.png",
    "src/reports/*.{pdf,md,docx}": "reports",
    "src/reports/ml-governance-whitepaper.html": "reports/ml-governance-whitepaper.html",
  });
  // The whitepaper is a standalone styled document, not a site page.
  eleventyConfig.ignores.add("src/reports/ml-governance-whitepaper.html");
  eleventyConfig.ignores.add("src/reports/*.md");

  // Every post (deep dive or brief), newest first.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/p/*.md").sort((a, b) => b.date - a.date),
  );

  // Topics that have at least one post. Topic pages and tabs are built only
  // for these, so the site never shows an empty topic as if it had content.
  eleventyConfig.addCollection("activeTopics", (api) => {
    const posts = api.getFilteredByGlob("src/p/*.md");
    const topics = api.getAll()[0]?.data?.topics ?? [];
    return topics.filter((t) => posts.some((p) => p.data.topic === t.slug));
  });

  eleventyConfig.addFilter("readableDate", (date) =>
    new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(date),
  );
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));

  eleventyConfig.addFilter("byType", (posts, type) =>
    posts.filter((p) => p.data.type === type),
  );
  eleventyConfig.addFilter("byTopic", (posts, slug) =>
    posts.filter((p) => p.data.topic === slug),
  );
  eleventyConfig.addFilter("except", (posts, url) =>
    posts.filter((p) => p.url !== url),
  );
  eleventyConfig.addFilter("topicName", (slug, topics) => {
    const topic = topics.find((t) => t.slug === slug);
    if (!topic) throw new Error(`Unknown topic "${slug}". Add it to src/_data/topics.json.`);
    return topic.name;
  });

  // Minutes to read a post. A deep dive's read time is the document's,
  // read from the Markdown copy named in `readFrom`; otherwise the post body's.
  eleventyConfig.addFilter("readMinutes", function (content, readFrom) {
    let text = content ?? "";
    if (readFrom) {
      text = readFileSync(path.join(root, "src", readFrom), "utf8");
    }
    return Math.max(1, Math.round(countWords(text) / WORDS_PER_MINUTE));
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"],
  };
}
