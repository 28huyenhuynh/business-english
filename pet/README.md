# PET B1 Preliminary: 30-day prep

Web ôn thi Cambridge B1 Preliminary (PET) trong 30 ngày: 17 chủ điểm ngữ pháp có quiz, 180 từ vựng B1 theo 12 chủ đề (flashcards, phát âm, quiz), 8 đề thi thử đủ 4 kỹ năng theo format từ 2020, lộ trình 30 ngày, mẹo Writing/Speaking, link đề mẫu chính thức của Cambridge. Có đăng nhập và dashboard cho giáo viên.

## Đưa lên GitHub Pages

1. Tạo repo mới, ví dụ `pet-b1`, chọn **Public**.
2. Upload **toàn bộ** file và thư mục `tests/` (index.html, style.css, pet.css, app.js, sync.js, firebase-config.js, data-grammar.js, data-learn.js, tests/test1-8.js, .nojekyll).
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
