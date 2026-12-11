#!/usr/bin/env bash
set -euo pipefail

# 用法: ./apply-overlay.sh [New-API仓库目录，默认 ./new-api]
TARGET_DIR="${1:-./new-api}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ ! -d "$TARGET_DIR/web/src/styles" ]; then
  echo ">>> 正在拉取官方 QuantumNous/new-api (v1.0.0-rc.52)..."
  git clone --depth 1 --branch v1.0.0-rc.52 https://github.com/QuantumNous/new-api.git "$TARGET_DIR"
fi

echo ">>> 注入 Apple / macOS 灰银光学玻璃覆盖层..."
cp -f "$SCRIPT_DIR/web/src/styles/axfree-macos.css" "$TARGET_DIR/web/src/styles/axfree-macos.css"
mkdir -p "$TARGET_DIR/web/src/components/axfree" "$TARGET_DIR/web/public/axfree"
cp -f "$SCRIPT_DIR/web/src/components/axfree/"*.tsx "$TARGET_DIR/web/src/components/axfree/"
cp -f "$SCRIPT_DIR/web/public/axfree/"*.webp "$TARGET_DIR/web/public/axfree/"
if [ -f "$SCRIPT_DIR/web/public/_redirects" ]; then
  cp -f "$SCRIPT_DIR/web/public/_redirects" "$TARGET_DIR/web/public/_redirects"
fi

INDEX_CSS="$TARGET_DIR/web/src/styles/index.css"
if ! grep -q "axfree-macos.css" "$INDEX_CSS"; then
  sed -i.bak "/theme-presets.css/a\\
@import './axfree-macos.css';" "$INDEX_CSS"
  rm -f "$INDEX_CSS.bak"
  echo ">>> 已在 web/src/styles/index.css 挂载 axfree-macos.css"
fi

echo ">>> 完成！接下来进入 $TARGET_DIR/web 执行 pnpm install && pnpm build 即可生成 dist/ 部署到 Cloudflare Pages。"
