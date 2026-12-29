# Render HTTPS 假資料測試限定
啟用環境變數 BINGO_FIXTURE_MODE=1、BINGO_FIXTURE_KEY（自行設定至少16字元的測試專用碼，不得使用真實LINE密碼）；Render 提供 RENDER=true、RENDER_EXTERNAL_URL、PORT。Node 24，無額外npm相依。GET /health 為健康檢查。僅隔離測試，不接正式資料/LINE。Render免費實例重啟時本機SQLite可能清除；正式版需持久化儲存另行驗收。
