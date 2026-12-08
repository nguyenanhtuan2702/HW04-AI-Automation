# Dữ liệu test tách riêng

Mỗi chức năng có một file JSON riêng. Mảng `cases` chứa ít nhất 12 bản ghi test thật, được đọc qua `utils/load-test-data.js`.

| File | Chức năng |
|---|---|
| `pool-a.json` | FR-01 Đăng ký tài khoản |
| `pool-b.json` | FR-09 Mã giảm giá |
| `pool-c.json` | FR-17 Quản lý mã giảm giá (admin) |

Cấu trúc một bản ghi (điều chỉnh theo từng chức năng):

```json
{
  "id": "A-01",
  "title": "Mô tả ngắn kịch bản",
  "type": "positive",
  "technique": "Kỹ thuật thiết kế test",
  "specRef": "Mục đặc tả liên quan",
  "input": { "field": "value" },
  "expected": { "outcome": "kết quả mong đợi" }
}
```

Chuỗi `{uid}` trong dữ liệu được thay lúc chạy bằng tên trình duyệt + thời gian + chuỗi ngẫu nhiên, để các trình duyệt chạy song song không trùng email hay mã coupon.

Không đưa mật khẩu thật, token hay thông tin cá nhân vào file dữ liệu được commit; tài khoản dùng chung lấy từ `.env`.
