// 讓 Markdown 文章內的本地圖片輸出響應式 srcset，而非原始解析度單檔。
// 必須在 Astro 內建的 rehypeImages 之前執行：其會把 <img> 的所有屬性
// 轉交給 getImage()，因此這裡設定的 width / widths / sizes 會直接生效。

// 文章內容欄最大寬度：main 1024px − 左右 1.5rem − article 左右 2rem = 912px
const CONTENT_MAX_WIDTH = 912;
const WIDTHS = [640, 960, 1280, CONTENT_MAX_WIDTH * 2];
const SIZES = `(min-width: 1024px) ${CONTENT_MAX_WIDTH}px, calc(100vw - 7rem)`;

const isLocalSrc = (src) =>
  typeof src === "string" &&
  !/^(?:[a-z]+:)?\/\//i.test(src) &&
  !src.startsWith("/");

const walk = (node) => {
  if (node.type === "element" && node.tagName === "img") {
    const props = node.properties ?? {};
    if (isLocalSrc(props.src) && props.width == null && props.widths == null) {
      node.properties = {
        ...props,
        width: WIDTHS[WIDTHS.length - 1],
        widths: WIDTHS,
        sizes: SIZES,
      };
    }
  }
  for (const child of node.children ?? []) walk(child);
};

export default function rehypeResponsiveImages() {
  return (tree) => walk(tree);
}
