// @ts-check
import { defineConfig } from "astro/config";
import rehypeResponsiveImages from "./src/plugins/rehype-responsive-images.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://mangolands.com",
  // 札記列表頁由 /programming 搬到 /posts，保留舊網址轉址避免外部連結失效
  redirects: {
    "/programming": "/posts",
  },
  markdown: {
    rehypePlugins: [rehypeResponsiveImages],
    shikiConfig: {
      theme: "dracula",
      transformers: [
        {
          // 移除 Shiki 寫在 <pre> 上的行內底色，改由 global.css 的 --code-bg 控制
          pre(node) {
            const style = node.properties.style;
            if (typeof style === "string") {
              node.properties.style = style.replace(
                /background-color:[^;]+;?/,
                "",
              );
            }
          },
        },
      ],
    },
  },
  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
});
