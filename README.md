# CDP_Prototype

Kho lưu trữ (repository) các **prototype dạng trang HTML** của dự án CDP. Mọi người dùng repo này để đăng tải, chỉnh sửa, bình luận và lưu lịch sử phiên bản của prototype.

> 💡 Bạn **không cần biết code** và **không cần cài phần mềm gì**. Tất cả thao tác đều làm trực tiếp trên trang web GitHub.

---

## 🌐 Xem prototype

👉 **Trang xem:** https://cdp-prototype.netlify.app

- Trang chủ là một **gallery** liệt kê toàn bộ prototype. Bấm **Mở prototype** để xem, bấm **Sao chép link** để gửi cho người khác.
- Mục **Hiện hành** là các bản đang dùng. Mục **Lưu trữ** là các phiên bản cũ.
- Gallery **tự cập nhật** theo các file trong repo, bạn **không cần sửa `index.html`**. Sau khi đăng, xoá hoặc đổi tên file, đợi khoảng **1 phút** để trang cập nhật.

---

## 📁 Cấu trúc repo

```
CDP_Prototype/
├── prototypes/          ← các prototype đang dùng (.html)
├── archive/             ← các phiên bản cũ (.html)
├── index.html           ← trang gallery (không cần sửa)
├── build-manifest.js    ← tự quét file để tạo danh sách (không cần sửa)
├── netlify.toml         ← cấu hình Netlify (không cần sửa)
└── README.md            ← file này
```

Thư mục `prototypes/` chỉ là quy ước cho gọn. File `.html` đặt ở thư mục nào cũng được; chỉ có tên thư mục **`archive`** là có ý nghĩa đặc biệt.

---

## ✅ Quy tắc đặt file

| Quy tắc | Kết quả trên gallery |
|---|---|
| File có đuôi `.html`, đặt ở thư mục nào cũng được | Tự hiện trong gallery |
| File nằm trong thư mục `archive` | Thuộc mục **Lưu trữ** |
| File ở nơi khác | Thuộc mục **Hiện hành** |
| Tên file kết thúc bằng `_v2.10` | Hiện nhãn phiên bản **v2.10** |
| Tên file còn lại (bỏ phần phiên bản, dấu `_` thành khoảng trắng) | Làm **tiêu đề** của thẻ |

Ví dụ: `CDP_Demo_CDP_001_009_v2.10.html` hiện với tiêu đề **CDP Demo CDP 001 009** và nhãn **v2.10**.

Lưu ý khi đặt tên:
- Phiên bản so sánh theo **số**, nên `v2.10` mới hơn `v2.9`. Các bản cùng tên sẽ xếp liền nhau, bản mới nằm trên.
- Muốn tiêu đề đẹp thì đặt tên file đẹp, ví dụ `CDP Demo v2.10.html`. Tên có dấu cách hoặc tiếng Việt vẫn dùng được.
- Tên file **phân biệt chữ hoa, chữ thường** trong đường dẫn Netlify (`Demo.html` khác `demo.html`).

---

## 🛠️ Hướng dẫn thao tác

### Đăng prototype mới
1. Vào repo, bấm **Add file → Upload files**.
2. Kéo file `.html` vào ô upload. Muốn đặt vào thư mục (ví dụ `prototypes`), hãy kéo **cả thư mục** chứa file đó để giữ đúng đường dẫn.
3. Ghi lời nhắn ngắn (ví dụ `Thêm CDP Demo v2.11`) rồi bấm **Commit changes**.

### Đưa phiên bản cũ vào Lưu trữ
1. Mở file trong repo, bấm biểu tượng **bút chì** (Edit).
2. Ở ô tên file, đổi đường dẫn thành `archive/` + tên file. Ví dụ `prototypes/CDP_Demo_v2.9.html` thành `archive/CDP_Demo_v2.9.html`.
3. Bấm **Commit changes**.

> 💡 Nên **upload bản mới trước, rồi mới chuyển bản cũ**. Git không lưu thư mục rỗng, nên khi một thư mục hết file thì thư mục đó biến mất. Upload file vào đúng đường dẫn là thư mục tự có lại.

### Đổi tên hoặc chuyển file
Làm giống bước trên: mở file, bấm **bút chì**, sửa ô tên file hoặc đường dẫn, rồi **Commit changes**. Tiêu đề và nhãn phiên bản trên gallery sẽ đổi theo tên mới.

### Xoá file
Mở file, bấm nút **⋯** (ba chấm) ở góc phải, chọn **Delete file**, rồi **Commit changes**. File sẽ biến mất khỏi gallery. Lịch sử vẫn nằm trong **History** nên có thể lấy lại bản cũ khi cần.

### Xem lịch sử phiên bản
Mở file hoặc thư mục, bấm **History** để xem ai đã sửa gì, vào lúc nào.

---

## 👥 Mời người cùng tham gia

Dành cho chủ repo:
1. Vào **Settings → Collaborators → Add people**.
2. Nhập tên đăng nhập GitHub (hoặc email) của người cần mời.
3. Người được mời nhận email và phải bấm **Accept invitation** (lời mời hết hạn sau 7 ngày).

Cộng tác viên có quyền **ghi**: upload, sửa và xoá file. Người chỉ cần **xem** prototype thì không cần được mời, chỉ cần gửi link Netlify.

---

## 🔧 Khắc phục sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Đã upload nhưng gallery chưa đổi | Đợi khoảng 1 phút rồi nhấn **Ctrl + F5**. Xem dòng *"Danh sách được tạo lúc …"* ở cuối trang để biết danh sách mới nhất tạo lúc nào. Nếu vẫn cũ, chủ Netlify mở tab **Deploys** xem lần đăng gần nhất đã **Published** chưa. |
| Gallery báo *"Không tải được danh sách prototype"* | Kiểm tra repo còn đủ `netlify.toml` và `build-manifest.js` ở thư mục gốc. Trên Netlify, tab **Deploys** nếu có dòng **Failed** thì mở log để xem lỗi. |
| Bấm **Mở prototype** ra *"Page not found"* | File vừa bị đổi tên, chuyển hoặc xoá, hoặc Netlify chưa đăng xong. Tải lại gallery và mở từ đó. |
| File `.html` không hiện trong gallery | Kiểm tra đuôi file là `.html`. File `index.html` ở thư mục gốc là trang gallery nên không hiện như một prototype. Các thư mục `.git`, `.github`, `node_modules` không được quét. |
| Link gửi trước đó bị hỏng | Link trực tiếp tới một file sẽ hỏng khi file đổi tên hoặc chuyển thư mục. Hãy gửi **link gallery** để người nhận luôn thấy bản mới. |

---

## ⚠️ Lưu ý

- Link Netlify mở được với **bất kỳ ai có link**. Đừng đưa dữ liệu thật hoặc thông tin mật vào prototype.
- Không sửa hoặc xoá `index.html`, `build-manifest.js`, `netlify.toml` nếu không cần thiết, vì gallery sẽ ngừng hoạt động.
