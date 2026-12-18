#!/usr/bin/env python3
"""Python runner and input validator for xnk-vnaccs-customs-declaration."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "257",
  "slug": "xnk-vnaccs-customs-declaration",
  "title": "Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng",
  "description": "Lập bảng nháp dữ liệu khai báo hải quan điện tử trên hệ thống VNACCS/VCIS (IDA/EDA), chọn đúng mã loại hình XNK, chuẩn bị bộ hồ sơ theo luồng Xanh - Vàng - Đỏ và xử lý sửa đổi bổ sung tờ khai.",
  "category": "Xuất Nhập Khẩu, Hải quan & Logistics",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Bộ chứng từ thương mại & vận tải",
      "detail": "Sales Contract, Commercial Invoice, Packing List, B/L hoặc AWB, Giấy báo hàng đến (Arrival Notice)."
    },
    {
      "field": "Mục đích nhập/xuất khẩu",
      "detail": "Kinh doanh thương mại (A11), nhập sản xuất (A12), gia công (E21), SXXK (E31), phi mậu dịch (H11)..."
    },
    {
      "field": "Mã HS, thuế suất & C/O (nếu có)",
      "detail": "Mã HS 8 số, mã biểu thuế (B01, B02, B05...), số C/O và ngày cấp."
    },
    {
      "field": "Chứng từ chuyên ngành (nếu có)",
      "detail": "Số đăng ký kiểm tra chất lượng, kiểm dịch, giấy phép nhập khẩu trên Cổng thông tin một cửa quốc gia."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định đúng Mã loại hình và Chi cục hải quan đăng ký",
      "actions": [
        "Tra cứu Quyết định 1357/QĐ-TCHQ để chọn mã loại hình chính xác (ví dụ: A11 nhập kinh doanh tiêu dùng, A12 nhập kinh doanh sản xuất, B11 xuất kinh doanh).",
        "Chọn đúng mã Chi cục hải quan cửa khẩu hoặc ngoài cửa khẩu nơi làm thủ tục."
      ]
    },
    {
      "stepTitle": "Chuẩn bị dữ liệu khai nháp (IDA/EDA) và kiểm tra trị giá",
      "actions": [
        "Nhập đầy đủ thông tin: Số vận đơn (đối với đường biển phải gắn đúng định dạng năm + số B/L theo quy định), số lượng kiện, trọng lượng, mã địa điểm lưu kho hàng chờ thông quan dự kiến.",
        "Khai báo chính xác mã phân loại trị giá, các khoản điều chỉnh cộng/trừ (cước biển, bảo hiểm nếu mua FOB/EXW) để tính đúng trị giá tính thuế."
      ]
    },
    {
      "stepTitle": "Kiểm tra bản nháp (Check tờ khai nháp) trước khi truyền chính thức",
      "actions": [
        "Rà soát toàn bộ thông tin trên bản in tờ khai nháp: Tên hàng (phải chi tiết quy cách, model, xuất xứ), Mã HS, Số lượng, Đơn giá, Mã miễn/giảm/không chịu thuế (nếu có).",
        "Truyền chính thức (IDC/EDC) và nhận kết quả phân luồng."
      ]
    },
    {
      "stepTitle": "Xử lý thông quan theo kết quả phân luồng",
      "actions": [
        "Luồng Xanh (1): Nộp thuế (nếu có) và in mã vạch qua khu vực giám sát để lấy hàng.",
        "Luồng Vàng (2): Đính kèm bộ chứng từ ký số lên hệ thống V5 (HYS) để công chức hải quan kiểm tra hồ sơ.",
        "Luồng Đỏ (3): Đăng ký kiểm hóa thực tế hàng hóa tại cảng/kho (soi chiếu container hoặc mở kiểm thủ công)."
      ]
    },
    {
      "stepTitle": "Lưu trữ hồ sơ hải quan và xử lý sau thông quan",
      "actions": [
        "Tải và lưu trữ Tờ khai thông quan, Tờ khai trị giá, Giấy nộp tiền thuế vào ngân sách và toàn bộ chứng từ đính kèm tối thiểu 5 năm.",
        "Đối chiếu số liệu tờ khai đã thông quan với bộ phận kế toán để hạch toán nhập kho và khấu trừ thuế GTGT kịp thời."
      ]
    }
  ],
  "rules": [
    "Tờ khai nhập khẩu có giá trị làm thủ tục hải quan trong thời hạn 15 ngày kể từ ngày đăng ký; quá hạn sẽ bị hủy tờ khai.",
    "Doanh nghiệp phải nộp tờ khai nhập khẩu trong vòng 30 ngày kể từ ngày hàng hóa đến cửa khẩu (quá hạn sẽ bị xử phạt vi phạm hành chính).",
    "Nếu khai sai tên hàng, mã HS, số lượng, trị giá trước khi thông quan có thể thực hiện khai sửa đổi bổ sung (AMA) theo quy định."
  ],
  "pitfalls": [
    "Chọn nhầm mã loại hình (ví dụ: nhập nguyên liệu về sản xuất bán nội địa nhưng khai nhầm A11 thay vì A12, hoặc nhầm với E31).",
    "Quên cộng phí cước vận tải quốc tế và bảo hiểm vào trị giá tính thuế khi nhập khẩu theo điều kiện EXW hoặc FOB.",
    "Khai thiếu thông tin chi tiết tên hàng (chỉ ghi chung chung 'Linh kiện máy móc' mà không ghi model, công suất, chất liệu) dẫn đến bị hải quan dừng thông quan."
  ],
  "checklist": [
    "Bảng kê dữ liệu chuẩn bị khai báo VNACCS (Mã loại hình, Mã chi cục, Mã địa điểm lưu kho, Trị giá tính thuế).",
    "Checklist bộ chứng từ cần đính kèm qua hệ thống HYS (V5).",
    "Hướng dẫn quy trình xử lý cụ thể nếu rơi vào Luồng Vàng hoặc Luồng Đỏ.",
    "Danh mục hồ sơ bắt buộc lưu trữ 5 năm theo Luật Hải quan."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
