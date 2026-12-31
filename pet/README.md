# PET B1 Preliminary: 30-day prep

Web ôn thi Cambridge B1 Preliminary (PET) trong 30 ngày: 33 chủ điểm ngữ pháp có quiz, 180 từ vựng B1 theo 12 chủ đề (flashcards, phát âm, quiz), 8 đề thi thử đủ 4 kỹ năng theo format từ 2020, lộ trình 30 ngày, mẹo Writing/Speaking, link đề mẫu chính thức của Cambridge. Có đăng nhập và dashboard cho giáo viên.

## Đưa lên GitHub Pages

1. Tạo repo mới, ví dụ `pet-b1`, chọn **Public**.
2. Upload **toàn bộ** file và thư mục `tests/` (index.html, style.css, pet.css, app.js, sync.js, firebase-config.js, data-grammar.js, data-learn.js, data-more.js, data-advanced.js, data-grammar-plus.js, data-grammar-extra.js, data-plan-x3.js, tests/test1-8.js, .nojekyll).
3. **Settings → Pages** → Branch `main`, thư mục `/ (root)` → Save.
4. Link sẽ là `https://28huyenhuynh.github.io/pet-b1/`.

## Đăng nhập (Firebase)

Web dùng chung project Firebase và chung tài khoản với web Business English. Tiến độ PET lưu ở các trường riêng (`pet`, `petFeedback`) trong cùng document `users/{uid}`, nên hai web không ghi đè lên nhau.

- **Đăng nhập + lưu tiến độ + dashboard**: chạy luôn, không cần sửa gì trong Firebase.
- **Tạo tài khoản học viên**: Firebase Console → Authentication → Users → Add user.
- **Gửi nhận xét bài Writing**: cần cập nhật Firestore Rules một lần. Vào Firestore → Rules, dán nội dung `firestore.rules` rồi bấm Publish.

## Dashboard giáo viên

- Xem tiến độ lộ trình, streak, số từ đã thuộc, ngày thi.
- Bảng điểm Reading/Listening từng đề và từng Part, điểm ngữ pháp, hoạt động gần đây.
- Đọc bài Writing học viên đã nộp và **gửi nhận xét**. Học viên thấy nhận xét ngay trên trang Writing của đề đó.

## Thêm đề

Mỗi đề là một file trong `tests/`. Copy `test8.js` thành `test9.js`, đổi `id: "t9"` và nội dung, rồi thêm dòng `<script src="tests/test9.js"></script>` vào `index.html`.
- `a` là vị trí đáp án đúng, đếm từ 0 (A = 0, B = 1...).
- Reading Part 6 và Listening Part 3 cho phép nhiều đáp án: `["because", "as", "since"]`.
- Bài nghe là các dòng `"M: ..."`, `"W: ..."`; web tự đọc bằng 2 giọng khác nhau.

## Lưu ý

- Listening dùng giọng đọc của trình duyệt (Chrome/Edge/Safari). Chọn giọng **en-GB** ở nút bánh răng để giống giọng thi thật hơn.
- Ghi âm Speaking chỉ lưu trên máy, không tải lên.
- Điểm đạt B1 (23/32 Reading, 18/25 Listening) là ước lượng, không phải quy đổi chính thức của Cambridge.

## Nhận xét Writing tự động

Bấm **Save & submit** (hoặc nút **🤖 Nhận xét tự động**) là có nhận xét ngay:
- **Luôn có, miễn phí:** kiểm tra theo đề PET (số từ, chia đoạn, chào và kết email, các ý của đề, câu mở đầu của Story, từ nối) và lỗi ngữ pháp, chính tả từ LanguageTool (api.languagetool.org, giới hạn khoảng 20 lần mỗi phút).
- **AI chấm (tuỳ chọn):** chấm 4 tiêu chí Cambridge, nhận xét tiếng Việt, sửa lỗi, viết lại bài. Cần một API key, và key được giữ trong Cloudflare Worker để không lộ trên web.

### Bật AI (khoảng 10 phút)
1. Lấy API key: Claude tại console.anthropic.com (trả theo lượt dùng, mỗi bài chỉ tốn rất ít), hoặc Gemini tại aistudio.google.com (có gói miễn phí).
2. Vào dash.cloudflare.com (tạo tài khoản miễn phí) → **Workers & Pages** → **Create** → **Create Worker** → Deploy → **Edit code**, xoá code mẫu, dán toàn bộ `ai-worker.js` → **Deploy**.
3. Worker → **Settings → Variables and Secrets** → **Add** → loại *Secret*, tên `ANTHROPIC_API_KEY` (hoặc `GEMINI_API_KEY`), dán key → Save.
   Tuỳ chọn: thêm biến `MODEL` nếu muốn đổi model (xem tên model hiện hành trên trang của nhà cung cấp).
4. Copy địa chỉ Worker (dạng `https://ten-worker.ten-ban.workers.dev`), dán vào `window.AI_FEEDBACK_URL` trong `firebase-config.js`.

Worker chỉ nhận yêu cầu từ `https://28huyenhuynh.github.io`. Nhận xét tự động cũng được lưu, nên giáo viên xem được trong Dashboard.
