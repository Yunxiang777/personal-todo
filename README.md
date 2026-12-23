# Personal Todo｜個人待辦清單

一個簡潔、免登入的個人待辦清單。可以記下任務、設定到期日、追蹤完成狀態，並以篩選整理清單。資料存在目前使用的瀏覽器，不需要帳號、伺服器或額外套件。

**線上使用：**[開啟 Personal Todo](https://yunxiang777.github.io/personal-todo/)

## 功能

- 新增、編輯、完成及刪除待辦事項
- 為任務設定選填到期日，並標示已逾期的未完成事項
- 依「全部」、「待辦」和「已完成」篩選
- 清除已完成事項前會先確認
- 匯出 JSON 備份，或匯入備份取代目前清單
- 使用瀏覽器 `localStorage` 保存資料，不需登入或連接後端
- 適用桌面和手機瀏覽器

## 快速開始

### 在本機使用

1. 下載或 clone 這個 repository。
2. 用瀏覽器開啟專案根目錄的 `index.html`。
3. 新增任務即可開始使用。

本專案使用原生 HTML、CSS 和 JavaScript，沒有套件安裝或建置步驟。若使用 `file://` 直接開啟，瀏覽器仍會依其本機儲存規則保存資料。

### 使用 GitHub Pages

這是根目錄即可發佈的靜態網站。Repository 的 Pages 發佈來源設定為 `main` 分支和 `/ (root)` 資料夾；每次將更新推送到 `main` 後，GitHub Pages 會重新發布網站。

預設網址：<https://yunxiang777.github.io/personal-todo/>

GitHub Pages 官方設定說明：[設定發佈來源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 資料與備份

待辦資料只保存在目前瀏覽器的本機儲存空間，不會上傳到 GitHub，也不會自動同步到另一台裝置或另一個瀏覽器。清除瀏覽器網站資料可能會刪除清單。

從本機 `file://` 網址切換到 GitHub Pages 網址時，兩邊的瀏覽器儲存空間彼此獨立。要搬移清單，請先在原本的頁面使用「匯出備份」，再到新頁面使用「匯入備份」。匯入會取代目前清單，操作前會顯示確認提示。

## 專案檔案

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 頁面內容與待辦操作介面 |
| `style.css` | 版面、顏色與手機版樣式 |
| `app.js` | 任務操作、篩選、備份與本機儲存 |
| `README.md` | 專案介紹、使用方式與維護說明 |
| `AGENTS.md` | 提供 AI coding agent 的專案協作指引 |
| `.gitignore` | 排除不應提交的本機檔案 |
| `playwright.config.js`、`tests/` | Playwright 瀏覽器操作測試與本機測試伺服器 |
| `package.json`、`package-lock.json` | Playwright 開發依賴與測試指令 |

## 維護方式

在專案資料夾執行以下 Git 指令記錄並推送修改：

```bash
git add .
git commit -m "Describe the change"
git push
```

網站不需要編譯。修改 HTML、CSS 或 JavaScript 後，可直接在瀏覽器重新整理檢視；推送到 `main` 後 GitHub Pages 會更新線上版本。

### 使用 Playwright 驗證操作流程

本機可用 Playwright 在 Chromium 測試新增待辦、完成狀態、篩選、編輯、重新載入後保留資料，以及清除已完成事項前的確認提示。測試使用獨立的瀏覽器環境，不會碰到平常瀏覽器裡的待辦資料。

```bash
npm install
npx playwright install chromium
npm run test:e2e:visible
```

`test:e2e:visible` 會開啟可見的 Chromium 視窗並放慢操作，方便觀察測試步驟。也可執行 `npm run test:e2e:ui` 開啟 Playwright 測試介面，或執行 `npm run test:e2e` 在背景快速檢查。

## AI 協作與專案作者說明

本專案由擁有者提出需求並檢視變更，AI coding agent 協助規劃、撰寫、說明和維護程式碼。這點也記錄在 [`AGENTS.md`](AGENTS.md) 和 Git commit 歷史中。
