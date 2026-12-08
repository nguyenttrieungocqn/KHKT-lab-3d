# Chạy ChemLab (bản đầy đủ đã vá CSV)

Giải nén ZIP vào thư mục mới, mở thư mục chứa backend-node và frontend bằng VS Code. Không cần merge thêm patch.

Terminal 1 (PowerShell):

```powershell
cd backend-node
npm ci
.\node_modules\.bin\prisma.cmd generate
npm run dev
```

Terminal 2 (tại thư mục gốc):

```powershell
cd frontend
npm ci
npm run dev
```

Mở http://localhost:3000/chemlab/simulation. Giữ nguyên cấu hình .env và database gốc; không công khai chúng.

Nguồn: ZIP ChemLab gốc + bản tích hợp + bản vá CSV đã cung cấp trước đó. Không clone được GitHub do lỗi DNS, nên không xác nhận đồng nhất với commit mới nhất. Chưa chạy npm ci hoặc kiểm thử trình duyệt trong môi trường đóng gói.
