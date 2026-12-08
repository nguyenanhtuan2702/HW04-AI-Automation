# Ghi chú cài đặt SUT EShop

Repo chính thức: https://github.com/ttbhanh/eshop-sut  
Đề bài chỉ kiểm thử phần **web**, không kiểm thử ứng dụng mobile.

## Thành phần và cổng mặc định

| Thành phần | URL mặc định | Thư mục |
|---|---|---|
| Backend API | `http://localhost:3000` | `backend/` |
| Web người dùng | `http://localhost:5173` | `frontend-web/` |
| Web admin | `http://localhost:5174` | `frontend-admin/` |
| Ứng dụng mobile | Không dùng cho HW04 | `frontend-mobile/` |

## Chạy SUT trên Windows PowerShell

Trước tiên clone mã nguồn từ thư mục gốc workspace bằng `scripts/clone-sut.ps1`.

**Terminal 1 — backend**

```powershell
cd .\eshop-sut\backend
npm install
node .\database.js
node .\server.js
```

**Terminal 2 — web người dùng**

```powershell
cd .\eshop-sut\frontend-web
npm install
npm run dev
```

**Terminal 3 — web admin**

```powershell
cd .\eshop-sut\frontend-admin
npm install
npm run dev
```

Giữ cả 3 terminal chạy trong lúc chạy test. Kiểm tra URL thực tế mà Vite in ra.

## Tài khoản và reset dữ liệu (đã kiểm tra trong mã nguồn ngày 2026-12-08)

`backend/database.js` tạo sẵn `admin@eshop.com` / `Admin123!` (admin) và `test@eshop.com` / `Test1234!` (user). Mật khẩu `admin123` trong setup guide của SUT đã cũ. Chỉ ghi các mật khẩu này vào file `.env` cục bộ (đã bị Git bỏ qua).

`database.js` **xoá và tạo lại toàn bộ bảng mỗi lần `node server.js` khởi động** (vì server `require` file này). Muốn có dữ liệu sạch trước mỗi lần chạy test, chỉ cần khởi động lại backend; không cần chạy riêng `node database.js`.

## Đích kiểm thử

- Pool A và Pool B chạy trên web người dùng.
- Pool C chạy trên web admin (runner đã cấu hình sẵn).
- Nếu cổng Vite trên máy khác mặc định, sửa URL trong `.env`.

## Tài liệu gốc

Xem `setup_guide.md`, `README.md` và `api_specification.md` trong repo SUT. Kiểm tra lại sau khi clone vì repo có thể thay đổi.
