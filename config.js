/**
 * CẤU HÌNH TRANG WEB TĨNH - RUTVITRASAU.COM
 * Điền số Zalo và thông tin Bot Telegram của bạn tại đây.
 */
window.SITE_CONFIG = {
    // 1. Thông tin liên hệ & Zalo (ấn nút Zalo hoặc sau khi điền form sẽ nhảy sang Zalo này)
    brandName: 'RUTVITRASAU.COM',
    hotlineDisplay: '0898.237.513',
    hotlineTel: '0898237513',
    zaloPhone: '0898237513', // Số điện thoại Zalo nhận tư vấn
    zaloUrl: '', // Để trống để tự dùng https://zalo.me/0898237513, hoặc nhập link Zalo OA riêng
    email: 'cskh@rutvitrasau.com',

    // 2. Cấu hình nhận thông báo Form qua Telegram Bot (gửi về người chủ)
    // Hướng dẫn nhanh:
    // - Tạo Bot tại @BotFather trên Telegram -> copy Bot Token dán vào telegramBotToken
    // - Nhắn /start cho Bot vừa tạo, sau đó lấy Chat ID qua @userinfobot dán vào telegramChatId
    telegramBotToken: '', // Ví dụ: '7123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
    telegramChatId: '',   // Ví dụ: '123456789' hoặc '-1001234567890'

    // 3. Tự động chuyển hướng khách hàng sang Zalo sau khi gửi thông báo Telegram thành công
    autoRedirectToZaloAfterSubmit: true,
    redirectDelayMs: 1500,

    // 4. Tỷ lệ phí tạm tính mặc định trên form (0.025 = 2.5%, khách thực nhận 97.5%)
    estimatedFeeRate: 0.025
};
