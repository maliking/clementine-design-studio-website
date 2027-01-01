export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  // IndexNow key (lets OpenSEO tell Bing and others when a page changes). Added 11/25.
  eleventyConfig.addPassthroughCopy({ "src/a1cefb92303848fb980444ad47d7f6e5.txt": "a1cefb92303848fb980444ad47d7f6e5.txt" });
  // C4 Leaders podcast editor at /podcast/ (added 12/31). Five finished files, copied as is: no header, footer, analytics or sitemap entry. Update all five together.
  eleventyConfig.ignores.add("src/podcast/**");
  eleventyConfig.addPassthroughCopy({ "src/podcast": "podcast" });
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  // While the site is only a preview, every page asks search engines not to list it.
  eleventyConfig.addGlobalData("preview", () => process.env.SITE_LIVE !== "true");
  // Blog categories (12/25). Names and closing boxes are in src/_data/blogCategories.json; each post names its `category` in blogPosts.json.
  eleventyConfig.addFilter("categoryLabel", (key, groups) => {
    if (!key) return "";
    const group = groups.find((g) => g.key === key);
    if (!group) throw new Error(`Unknown blog category "${key}"`);
    return group.label;
  });
  // Three related posts: the ones a post lists in `related`, or the next three in its category. The list wraps around, so older posts get links too.
  eleventyConfig.addFilter("relatedPosts", (post, posts) => {
    if (post.related) {
      return post.related.map((slug) => {
        const match = posts.find((p) => p.slug === slug);
        if (!match) throw new Error(`Unknown related post "${slug}" in "${post.slug}"`);
        return match;
      });
    }
    if (!post.category) return [];
    const same = posts.filter((p) => p.category === post.category);
    const at = same.findIndex((p) => p.slug === post.slug);
    return [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 3);
  });
  // These five pages live at folder addresses ending in "/" (like /about/). Links written without the "/" made every click
  // go through a redirect, and kept pointing Google at the old Squarespace addresses. This adds the "/" to every such link. Added 11/26.
  eleventyConfig.addTransform("slash-links", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/href="(https:\/\/clementinedesign\.studio)?\/(about|services|contact|consultation|example-sites)(?=["#?])/g, 'href="$1/$2/');
  });
  return { dir: { input: "src", includes: "_includes", data: "_data", output: "_site" } };
}
