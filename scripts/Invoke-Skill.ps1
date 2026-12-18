<#
.SYNOPSIS
PowerShell runner for standalone skill repository xnk-vnaccs-customs-declaration.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/xnk-vnaccs-customs-declaration'
)

$ErrorActionPreference = 'Stop'
$SkillId = '257'
$SkillSlug = 'xnk-vnaccs-customs-declaration'
$RepoUrl = 'https://github.com/vbc-official/xnk-vnaccs-customs-declaration.git'

$RequiredInputs = @(
    @{ Field = 'Bộ chứng từ thương mại & vận tải'; Detail = 'Sales Contract, Commercial Invoice, Packing List, B/L hoặc AWB, Giấy báo hàng đến (Arrival Notice).' },
    @{ Field = 'Mục đích nhập/xuất khẩu'; Detail = 'Kinh doanh thương mại (A11), nhập sản xuất (A12), gia công (E21), SXXK (E31), phi mậu dịch (H11)...' },
    @{ Field = 'Mã HS, thuế suất & C/O (nếu có)'; Detail = 'Mã HS 8 số, mã biểu thuế (B01, B02, B05...), số C/O và ngày cấp.' },
    @{ Field = 'Chứng từ chuyên ngành (nếu có)'; Detail = 'Số đăng ký kiểm tra chất lượng, kiểm dịch, giấy phép nhập khẩu trên Cổng thông tin một cửa quốc gia.' }
)
$Checklist = @(
    'Bảng kê dữ liệu chuẩn bị khai báo VNACCS (Mã loại hình, Mã chi cục, Mã địa điểm lưu kho, Trị giá tính thuế).',
    'Checklist bộ chứng từ cần đính kèm qua hệ thống HYS (V5).',
    'Hướng dẫn quy trình xử lý cụ thể nếu rơi vào Luồng Vàng hoặc Luồng Đỏ.',
    'Danh mục hồ sơ bắt buộc lưu trữ 5 năm theo Luật Hải quan.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị dữ liệu khai báo hải quan điện tử VNACCS/VCIS và phân luồng'
            Category = 'Xuất Nhập Khẩu, Hải quan & Logistics'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
