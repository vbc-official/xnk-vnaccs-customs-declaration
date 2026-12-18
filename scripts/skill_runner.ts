import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
