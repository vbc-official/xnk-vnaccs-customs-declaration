#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="257"
SKILL_SLUG="xnk-vnaccs-customs-declaration"
REPO_URL="https://github.com/vbc-official/xnk-vnaccs-customs-declaration.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Bộ chứng từ thương mại & vận tải" "Sales Contract, Commercial Invoice, Packing List, B/L hoặc AWB, Giấy báo hàng đến (Arrival Notice)."
  printf '  - %s: %s\n' "Mục đích nhập/xuất khẩu" "Kinh doanh thương mại (A11), nhập sản xuất (A12), gia công (E21), SXXK (E31), phi mậu dịch (H11)..."
  printf '  - %s: %s\n' "Mã HS, thuế suất & C/O (nếu có)" "Mã HS 8 số, mã biểu thuế (B01, B02, B05...), số C/O và ngày cấp."
  printf '  - %s: %s\n' "Chứng từ chuyên ngành (nếu có)" "Số đăng ký kiểm tra chất lượng, kiểm dịch, giấy phép nhập khẩu trên Cổng thông tin một cửa quốc gia."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng kê dữ liệu chuẩn bị khai báo VNACCS (Mã loại hình, Mã chi cục, Mã địa điểm lưu kho, Trị giá tính thuế)."
  printf '%s\n' "2. [ ] Checklist bộ chứng từ cần đính kèm qua hệ thống HYS (V5)."
  printf '%s\n' "3. [ ] Hướng dẫn quy trình xử lý cụ thể nếu rơi vào Luồng Vàng hoặc Luồng Đỏ."
  printf '%s\n' "4. [ ] Danh mục hồ sơ bắt buộc lưu trữ 5 năm theo Luật Hải quan."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
