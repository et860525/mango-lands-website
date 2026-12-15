#!/usr/bin/env bash
# 部署後清除 Cloudflare 快取，讓 cf.mangolands.com（橘雲備援）的 Cache Rule 快取立即更新。
# 主網域 mangolands.com 為灰雲直連，不受 Cloudflare 快取影響；因此缺少設定時只警告、不讓 deploy 失敗。
# 需要環境變數（放在 .env，已被 .gitignore 排除）：
#   CF_ZONE_ID    mangolands.com 的 Zone ID（Dashboard 概觀頁右下角）
#   CF_API_TOKEN  只有 Zone.Cache Purge 權限的 API Token
set -euo pipefail

if [[ -z "${CF_ZONE_ID:-}" || -z "${CF_API_TOKEN:-}" ]]; then
  echo "purge-cloudflare: 缺少 CF_ZONE_ID 或 CF_API_TOKEN，略過清除快取（cf.mangolands.com 可能顯示舊版，可到 Cloudflare 手動 Purge Everything）。" >&2
  exit 0
fi

response=$(curl -sS -X POST "https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/purge_cache" \
  -H "Authorization: Bearer ${CF_API_TOKEN}" \
  -H "Content-Type: application/json" \
  --data '{"purge_everything":true}')

if [[ "$response" == *'"success":true'* ]]; then
  echo "purge-cloudflare: 已清除 Cloudflare 快取"
else
  echo "purge-cloudflare: 清除失敗：$response" >&2
  exit 1
fi
