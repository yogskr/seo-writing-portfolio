import rss from "@astrojs/rss";

import { blogData, siteData } from "../data";
import { getPostPath, getVisiblePosts } from "../lib/blog";

export async function GET(context) {
  const posts = await getVisiblePosts();

  return rss({
    title: `${siteData.name}: ${blogData.title}`,
    description: blogData.description,
    site: context.site,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedDate,
      link: getPostPath(post),
    })),
    customData: "<language>en</language>",
  });
}
