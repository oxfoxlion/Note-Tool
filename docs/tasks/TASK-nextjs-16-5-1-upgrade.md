# TASK-nextjs-16-5-1-upgrade

## Feature

- Next.js 安全維護

## Repo

- frontend（Note-Tool）

## Goal

- 升級至 Next.js 16.5.1 並驗證正式建置。

## Files

- `package.json`
- `package-lock.json`
- `README.md`
- `tsconfig.json`
- `app/favicon.ico`
- `docs/tasks/TASK-nextjs-16-5-1-upgrade.md`
- `app/shared-card/[token]/page.tsx`
- `app/shared-card/[token]/unlock/page.tsx`
- `app/shared-board/[token]/layout.tsx`
- `app/shared-board/[token]/unlock/page.tsx`

- `app/(app)/boards/[id]/page.tsx`
- `app/(app)/cards/page.tsx`
- `app/shared-board/[token]/page.tsx`
- `components/CardOverlay.tsx`
- `hooks/useCardDetailState.ts`

## Plan

1. 更新 Next.js、對應 ESLint 設定及鎖定檔。
2. 升級 React 與 React DOM，遷移分享路由的非同步參數，並同步 README。
3. 以 Node.js 26 執行建置與 lint，回填驗證結果。

4. 修正升級前後的 lint 問題，保留表單、分享與互動行為。
5. 將 favicon 的 ICO 內嵌 PNG 轉為 RGBA，驗證像素、透明度與 Turbopack 解碼相容性。

## Result

- 已將 `next` 和 `eslint-config-next` 固定為 16.5.1，並更新 npm 鎖定檔。
- 已升級 React 與 React DOM 至 19.3.1、調整卡片和白板分享路由的非同步參數，並同步 README。
- Next.js 16 建置將 TypeScript 的 JSX 模式更新為 `react-jsx`。
- 已將 favicon 內的 256×256 索引色 PNG 重新編碼為 8-bit RGBA PNG。

- 將白板卡片尺寸與自動儲存快照納入 React 狀態，並調整篩選和瀏覽器偏好設定的同步方式。

## Validation

- Node.js 26.15.0 執行 `npm run build -- --webpack` 通過，包含 TypeScript 檢查及頁面產生。
- `npm run lint` 通過，0 個錯誤、1 個警告。
- 先前預設 Turbopack 建置受本機連接埠權限限制，正式部署仍待驗證。
- 版本宣告與鎖定檔一致，`git diff --check` 通過。
- ImageMagick 比對新舊 favicon 的像素，差異為 0。同版 Turbopack 的最小 App Router 建置使用原檔可重現 Vercel 的 RGBA 錯誤，換上新檔後建置通過。
- Note-Tool 完整的 Turbopack 建置仍受本機 CSS 工作者的連接埠權限限制，Vercel 部署待重驗。

## Notes

- 12 月 15 日預告的資安修補公布後，需再核對官方版本。 [Next.js 官方預告](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026)
