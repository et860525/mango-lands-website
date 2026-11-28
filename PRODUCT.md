# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **同好與讀者**：關注程式設計筆記或攝影紀錄的讀者，透過瀏覽器直接閱讀或以 RSS 閱讀器追蹤更新。
- **作者本人（宇釩 / Mango）**：撰寫、整理並長期保存個人技術筆記與攝影作品的數位空間。

## Product Purpose

Mango Lands（芒果大天地）是一個獨立自主的個人部落格與攝影紀錄站，用來存放程式設計筆記與攝影作品，取代容易充滿情緒與演算法干擾的社群媒體平台。

成功的標準是提供安靜、專注的閱讀與看圖體驗，讓內容本身成為焦點，並維持長期可持續的低維護運作。

## Positioning

遠離社群媒體演算法與情緒消耗的個人出版空間：完全自主託管、零追蹤、零廣告，透過標準 RSS 讓讀者主動訂閱，而非依賴第三方平台分發。

## Operating Context

- **寫作與發布流程**：在本地以 Markdown（Astro Content Collections）撰寫文章與管理原圖，透過 `bun run build` 產生靜態檔案，再以 `rsync` 部署至自架 Nginx 伺服器。
- **閱讀與訂閱情境**：桌面與行動端瀏覽器直接閱讀（支援深淺色切換、文章目錄與程式碼複製），或透過 `/rss.xml` 在 RSS 閱讀器接收更新。
- **主要內容分類**：程式設計（`/programming`）與攝影紀錄（`/photography`），搭配時間軸歸檔（`/archives`）、標籤（`/tags`）與關於頁（`/about`）。

## Capabilities and Constraints

- **純靜態架構**：Astro 5.x SSG + Bun + Biome，所有文章與圖片皆於本地管理與建置，無後端資料庫或動態執行期依賴。
- **完全自主與零外部依賴**：零追蹤腳本、零廣告、不依賴第三方社群平台或外部 CDN 字型（字型採本地自建）。
- **低維護成本**：新功能與改動不得引入高維護負擔的外部服務。
- **未決事項**：目前無站內搜尋、留言或電子報等互動功能，暫不預設加入。

## Brand Commitments

- **名稱**：Mango Lands / 芒果大天地
- **作者署名**：宇釩 / Mango
- **網域與聯絡**：`https://mangolands.com`、`et860525@mangolands.com`、GitHub (`et860525`)、Instagram (`mango70225`)
- **既有識別資產**：芒果頭像（`src/assets/avatar.png`、`src/assets/avatars-rmback.png`）
- **語氣**：真誠、平實、以繁體中文為主（技術名詞與程式碼維持原文）。

## Evidence on Hand

- **程式設計文章**：`src/content/posts/programming/website-build-1.md`、`website-build-2.md`（附圖位於 `public/images/astro-website/`）
- **攝影紀錄文章**：`src/content/posts/photography/20260807.md`、`20261030.md`（原圖位於 `src/assets/photography/`）
- **個人與裝備資料**：`src/pages/about.astro` 內含真實的程式語言經驗、電腦配置與相機／鏡頭規格。
- **不得虛構項目**：不虛構讀者數據、推薦語、合作客戶或不存在的文章與攝影集。

## Product Principles

1. **內容優先於介面**：版面與互動服務於閱讀與看圖，不喧賓奪主。
2. **安靜且無干擾**：拒絕演算法推薦、追蹤、廣告與非必要噪音。
3. **完全自主與長久保存**：文章、圖片、字型與 RSS 皆掌握在本地與自有主機，不綁定第三方平台。
4. **低維護高可靠**：以靜態建置與簡單檔案結構維持長期可維護性。
