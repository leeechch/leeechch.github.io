/* =========================================
   首頁 Header 捲動變色功能
========================================= */

// 取得首頁 Header
const header = document.querySelector('.home-header');

// 確認目前頁面具有首頁 Header
if (header) {

    // 根據捲動距離更新 Header 樣式
    function updateHeader() {

        if (window.scrollY > 50) {

            // 下滑超過 50px 時，Header 變白
            header.classList.add('scrolled');

        } else {

            // 回到頂端時，Header 恢復透明
            header.classList.remove('scrolled');

        }

    }

    // 監聽頁面捲動
    window.addEventListener('scroll', updateHeader);

    // 網頁載入時先確認 Header 狀態
    updateHeader();

}
