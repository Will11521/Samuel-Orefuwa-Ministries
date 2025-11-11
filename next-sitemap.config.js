/** @type {import('next-sitemap').IConfig} */
const siteUrl = "https://www.samuelorefuwa.org";

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  exclude: ["/api/*"],
  sitemapSize: 5000,
  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: path === "/" ? "daily" : "weekly",
      priority: path === "/" ? 1 : 0.7,
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
