# Axfree Studio · GitHub Actions 全自动构建与 Render 自动部署包

本覆盖包支持 **改代码推送 → GitHub Actions 自动编译 GHCR 镜像 → 自动触发 Render 拉取重启** 的全链路免手动自动部署。

## 一次性配置步骤

1. 将本压缩包内的 `web/`、`apply-overlay.sh` 和 `.github/workflows/build-docker.yml` 上传到你的 `zbaku/axfree-keepalive` 仓库 `main` 分支。
2. 等待首次 `Build & Push Axfree Custom New API Docker Image` 跑绿后，在仓库右侧 **Packages → `axfree-new-api`** 中将其可见性改为 **Public**。
3. 打开 Render 的 `axfree` 服务 → **Settings**：
   - 将 **Image URL** 改为 `ghcr.io/zbaku/axfree-new-api:latest` 并保存。
   - 向下滚动找到 **Deploy Hook**，复制该 URL。
4. 回到 GitHub `zbaku/axfree-keepalive` 仓库 → **Settings → Secrets and variables → Actions → New repository secret**：
   - Name 填：`RENDER_DEPLOY_HOOK`
   - Secret 填：刚才复制的 Render Deploy Hook URL。

## 后续日常使用（全自动）

- **实时联调改样式**：直接修改 `web/src/styles/axfree-macos.css` 并提交，GitHub Actions 会自动重建镜像并通知 Render 自动部署到 `https://axfree.onrender.com/`。
- **升级官方新版**：在 Actions 页面点击 **Run workflow**，填入最新官方版本号（如 `v1.0.0-rc.55`），自动完成编译与上线。
