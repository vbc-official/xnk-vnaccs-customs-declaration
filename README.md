# Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng

> **Nhóm chuyên môn:** Xuất Nhập Khẩu, Hải quan & Logistics | **Kho độc lập:** `vbc-official/xnk-vnaccs-customs-declaration` | **Giấy phép:** MIT

Lập bảng nháp dữ liệu khai báo hải quan điện tử trên hệ thống VNACCS/VCIS (IDA/EDA), chọn đúng mã loại hình XNK, chuẩn bị bộ hồ sơ theo luồng Xanh - Vàng - Đỏ và xử lý sửa đổi bổ sung tờ khai.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi chuẩn bị truyền tờ khai nhập khẩu hoặc xuất khẩu chính thức trên phần mềm khai hải quan (ECUS5/VNACCS).
- Khi cần xác định đúng Mã loại hình XNK (A11, A12, B11, E21, E31, G11...) để tránh bị bác bỏ tờ khai.
- Khi tờ khai phân luồng Vàng (kiểm tra hồ sơ) hoặc luồng Đỏ (kiểm tra thực tế hàng hóa) cần chuẩn bị thủ tục thông quan nhanh.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `xnk-vnaccs-customs-declaration` để thực hiện: Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Hải quan 2014 và Nghị định 08/2015/NĐ-CP (sửa đổi bởi Nghị định 59/2018/NĐ-CP).
- Thông tư 38/2015/TT-BTC và Thông tư 39/2018/TT-BTC hướng dẫn thủ tục hải quan.
- Quyết định 1357/QĐ-TCHQ năm 2021 về Bảng mã loại hình xuất khẩu, nhập khẩu.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Bộ chứng từ thương mại & vận tải** | Sales Contract, Commercial Invoice, Packing List, B/L hoặc AWB, Giấy báo hàng đến (Arrival Notice). |
| **Mục đích nhập/xuất khẩu** | Kinh doanh thương mại (A11), nhập sản xuất (A12), gia công (E21), SXXK (E31), phi mậu dịch (H11)... |
| **Mã HS, thuế suất & C/O (nếu có)** | Mã HS 8 số, mã biểu thuế (B01, B02, B05...), số C/O và ngày cấp. |
| **Chứng từ chuyên ngành (nếu có)** | Số đăng ký kiểm tra chất lượng, kiểm dịch, giấy phép nhập khẩu trên Cổng thông tin một cửa quốc gia. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Bộ chứng từ thương mại & vận tải": "<Sales Contract, Commercial Invoice, Packing List>",
  "Mục đích nhập/xuất khẩu": "<Kinh doanh thương mại (A11), nhập sản xuất (A12)>",
  "Mã HS, thuế suất & C/O (nếu có)": "<Mã HS 8 số, mã biểu thuế (B01, B02, B05...), số >",
  "Chứng từ chuyên ngành (nếu có)": "<Số đăng ký kiểm tra chất lượng, kiểm dịch, giấy >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định đúng Mã loại hình và Chi cục hải quan đăng ký
  - Tra cứu Quyết định 1357/QĐ-TCHQ để chọn mã loại hình chính xác (ví dụ: A11 nhập kinh doanh tiêu dùng, A12 nhập kinh doanh sản xuất, B11 xuất kinh doanh).
  - Chọn đúng mã Chi cục hải quan cửa khẩu hoặc ngoài cửa khẩu nơi làm thủ tục.

### Bước 2: Chuẩn bị dữ liệu khai nháp (IDA/EDA) và kiểm tra trị giá
  - Nhập đầy đủ thông tin: Số vận đơn (đối với đường biển phải gắn đúng định dạng năm + số B/L theo quy định), số lượng kiện, trọng lượng, mã địa điểm lưu kho hàng chờ thông quan dự kiến.
  - Khai báo chính xác mã phân loại trị giá, các khoản điều chỉnh cộng/trừ (cước biển, bảo hiểm nếu mua FOB/EXW) để tính đúng trị giá tính thuế.

### Bước 3: Kiểm tra bản nháp (Check tờ khai nháp) trước khi truyền chính thức
  - Rà soát toàn bộ thông tin trên bản in tờ khai nháp: Tên hàng (phải chi tiết quy cách, model, xuất xứ), Mã HS, Số lượng, Đơn giá, Mã miễn/giảm/không chịu thuế (nếu có).
  - Truyền chính thức (IDC/EDC) và nhận kết quả phân luồng.

### Bước 4: Xử lý thông quan theo kết quả phân luồng
  - Luồng Xanh (1): Nộp thuế (nếu có) và in mã vạch qua khu vực giám sát để lấy hàng.
  - Luồng Vàng (2): Đính kèm bộ chứng từ ký số lên hệ thống V5 (HYS) để công chức hải quan kiểm tra hồ sơ.
  - Luồng Đỏ (3): Đăng ký kiểm hóa thực tế hàng hóa tại cảng/kho (soi chiếu container hoặc mở kiểm thủ công).

### Bước 5: Lưu trữ hồ sơ hải quan và xử lý sau thông quan
  - Tải và lưu trữ Tờ khai thông quan, Tờ khai trị giá, Giấy nộp tiền thuế vào ngân sách và toàn bộ chứng từ đính kèm tối thiểu 5 năm.
  - Đối chiếu số liệu tờ khai đã thông quan với bộ phận kế toán để hạch toán nhập kho và khấu trừ thuế GTGT kịp thời.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tờ khai nhập khẩu có giá trị làm thủ tục hải quan trong thời hạn 15 ngày kể từ ngày đăng ký; quá hạn sẽ bị hủy tờ khai.
- Doanh nghiệp phải nộp tờ khai nhập khẩu trong vòng 30 ngày kể từ ngày hàng hóa đến cửa khẩu (quá hạn sẽ bị xử phạt vi phạm hành chính).
- Nếu khai sai tên hàng, mã HS, số lượng, trị giá trước khi thông quan có thể thực hiện khai sửa đổi bổ sung (AMA) theo quy định.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chọn nhầm mã loại hình (ví dụ: nhập nguyên liệu về sản xuất bán nội địa nhưng khai nhầm A11 thay vì A12, hoặc nhầm với E31).
- [!] Quên cộng phí cước vận tải quốc tế và bảo hiểm vào trị giá tính thuế khi nhập khẩu theo điều kiện EXW hoặc FOB.
- [!] Khai thiếu thông tin chi tiết tên hàng (chỉ ghi chung chung 'Linh kiện máy móc' mà không ghi model, công suất, chất liệu) dẫn đến bị hải quan dừng thông quan.

### Checklist đầu ra bắt buộc
- [ ] Bảng kê dữ liệu chuẩn bị khai báo VNACCS (Mã loại hình, Mã chi cục, Mã địa điểm lưu kho, Trị giá tính thuế).
- [ ] Checklist bộ chứng từ cần đính kèm qua hệ thống HYS (V5).
- [ ] Hướng dẫn quy trình xử lý cụ thể nếu rơi vào Luồng Vàng hoặc Luồng Đỏ.
- [ ] Danh mục hồ sơ bắt buộc lưu trữ 5 năm theo Luật Hải quan.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/xnk-vnaccs-customs-declaration.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\xnk-vnaccs-customs-declaration` (Windows) hoặc `~/.gemini/config/plugins/xnk-vnaccs-customs-declaration` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/xnk-vnaccs-customs-declaration/` vào `.agents/skills/xnk-vnaccs-customs-declaration` hoặc `.claude/skills/xnk-vnaccs-customs-declaration`.

### Cấu trúc tệp trong Repository
```text
xnk-vnaccs-customs-declaration/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/xnk-vnaccs-customs-declaration/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
