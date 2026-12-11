# TASK-note-tool-mobile-session-review

## Feature

- FEAT-006-shared-backend-google-oauth-rollout

## Repo

- frontend（Note-Tool）

## Goal

- 查明頻繁要求重新登入及手機登入異常的可能原因，記錄後續驗證與修正範圍。

## Files

- `docs/tasks/TASK-note-tool-mobile-session-review.md`
- `lib/noteToolApi.ts`

## Plan

1. 對照前端 refresh 處理與共用後端的 Cookie 發放方式。
2. 記錄程式碼中已確認的登出條件，以及需要用正式網域與手機驗證的情境。
3. 保留續期的原始暫時性錯誤，並沿用回應攔截器處理後端明確回傳的 401。
4. 模擬斷線、逾時、伺服器錯誤、失效與成功續期，檢查登入狀態和原請求。
5. 排查帳密、Google、Discord 與 2FA 首次登入，核對 OAuth 回站網域、CORS 與第一個受保護請求。
6. 使用本機模擬使用者與 OAuth 回應驗證各後端入口，分開記錄正式環境與手機實機的驗證限制。

## Result

- Access token 有效期 15 分鐘，refresh token 有效期 30 天。後端 refresh 端點依賴 `HttpOnly` Cookie，成功時會更新兩種 token。
- 若前端網域和 Render API 屬於不同網站，手機 Safari 可能阻擋 refresh Cookie。OAuth callback 可以先採用回傳的 access token，因此可能先登入成功，約 15 分鐘後首次續期才出現 401。 [WebKit 跨站 Cookie 政策](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)
- 受保護 API 回傳 401 後，前端嘗試續期。如果續期因網路中斷、逾時或伺服器錯誤而失敗，該分支也會清除本機登入資料並要求重新登入。
- 已修正該分支，將暫時性續期錯誤交還原呼叫端並保留本機登入資料。後端續期回傳 401 時仍會清除資料並導回登入頁。
- 帳密、OAuth 與 2FA 成功後都依賴前端保存 access token。帳密與 2FA API 另外依賴部署網域出現在後端的 `CORS_ORIGIN`。OAuth 完成後回站使用後端設定的 `NOTE_TOOL_FRONTEND_URL`。
- Google 和 Discord 的 callback 在使用者取消授權時回傳 API 的 400 訊息，沒有導回前端顯示登入錯誤。Google 官方也說明部分 App 內嵌瀏覽器可能在授權畫面收到 `disallowed_useragent`。 [Google OAuth 文件](https://developers.google.com/identity/protocols/oauth2/native-app#disallowed-useragent)
- 發現 2FA 後端驗證缺陷。Note-Tool 和共用 auth 的驗證程式沒有等待 otplib v13 的結果，也沒有檢查其 `valid` 欄位。這是獨立的安全修復項目，尚未證實與手機首次登入失敗有關。 [otplib 遷移文件](https://otplib.yeojz.dev/guide/v12-adapter)

## Validation

- 已比對 `lib/noteToolApi.ts`、Google 與 Discord callback，以及共用後端 Note-Tool 的 token 有效期與 refresh 端點。
- 使用模擬 Axios 回應驗證 8 種情境，涵蓋 401 後續期、到期前續期、斷線後恢復、逾時、503、refresh 401 及成功重送。
- Lint 與 TypeScript 檢查通過。Lint 仍有 1 項既有的登入導向警告。
- 尚未從受影響手機取得登入流程與 refresh 回應，正式環境觸發條件待確認。
- 使用者補充手機在首次登入當下即發生問題。已檢查帳密表單、Google／Discord callback 與 2FA 入口。需要登入方式、手機瀏覽器與出錯畫面才能確認失敗階段。
- 在本機使用模擬使用者與 OAuth 供應商回應，驗證帳密成功與錯誤密碼、Google／Discord 入口和 callback、三條路徑的 2FA 交接與有效驗證碼、第一個受保護請求、續期和登出。
- 對公開 Render 入口進行唯讀檢查。Google 和 Discord 都回傳 302，供應商 callback 都指向 `backend.instantcheeseshao.com`。尚未使用正式測試帳號完成授權、取得該手機的請求，或核對 Vercel 正式網域與 Render `CORS_ORIGIN` 的實際組合。

## Notes

- 同源 API 或 Cookie 方案待決定，需涵蓋帳密、Google、Discord、2FA 與登出。
- 已在 LineLanguageBot 修正兩個 2FA 端點及 Google／Discord 取消授權的回站處理，等待正式部署與手機驗證。
