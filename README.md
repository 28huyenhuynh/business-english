# Business English Practice

Trang web luyện tập tiếng Anh theo giáo trình **Business Result Pre-intermediate**: từ vựng và flashcard có phát âm, ghi chú ngữ pháp, bài test tự chấm, luyện phát âm (nghe phân biệt, trọng âm, đọc to có chấm điểm) và luyện nói.

## Đưa lên GitHub Pages

1. Đăng nhập GitHub, bấm **New repository**, đặt tên (ví dụ `business-english`), chọn **Public**, bấm **Create repository**.
2. Trong repo mới, bấm **uploading an existing file**, kéo thả 4 file `index.html`, `style.css`, `app.js`, `data.js` (và `README.md`) vào, bấm **Commit changes**.
3. Vào **Settings → Pages**. Ở mục **Branch**, chọn `main` và thư mục `/ (root)`, bấm **Save**.
4. Đợi 1-2 phút, link sẽ hiện ở đầu trang Pages, dạng `https://<tên-tài-khoản>.github.io/business-english/`.

## Thêm hoặc sửa nội dung

Toàn bộ nội dung nằm trong `data.js`:
- `units`: mỗi unit có `vocab` (từ, nghĩa, ví dụ), `notes` (ngữ pháp, mẫu câu), `speak` (câu hỏi luyện nói), `quiz` (câu hỏi).
- Câu trắc nghiệm: `{"t":"mc","q":"câu hỏi","o":["A","B","C"],"a":0,"e":"giải thích"}` (`a` là vị trí đáp án đúng, đếm từ 0).
- Câu điền từ: `{"t":"fill","q":"I work ___ VietnamWorks.","a":["for"],"e":"giải thích"}`.

Sửa xong, upload lại file `data.js` lên GitHub là trang tự cập nhật.

## Lưu ý

- Phát âm dùng giọng đọc có sẵn của trình duyệt. Chọn giọng và tốc độ ở nút cài đặt (bánh răng).
- Ghi âm và chấm phát âm chạy tốt nhất trên **Google Chrome**. Trình duyệt sẽ hỏi quyền dùng micro.
- Tiến độ (từ đã thuộc, điểm cao nhất, số ngày học) lưu trên trình duyệt của máy đang dùng.

## Đăng nhập và dashboard (Firebase)

- `firebase-config.js`: dán `firebaseConfig` của dự án Firebase và email giáo viên vào `ADMIN_EMAILS`.
- `firestore.rules`: copy vào Firebase Console → Firestore → Rules (sửa email giáo viên).
- Tạo tài khoản học viên ở Firebase Console → Authentication → Users → Add user (web không có trang đăng ký).
- Nếu `FIREBASE_CONFIG = null`, web chạy như cũ, chỉ lưu tiến độ trên máy.
