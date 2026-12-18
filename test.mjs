// Đối chiếu với bảng Phụ lục I, Nghị định 135/2020/NĐ-CP
// (bảng tra trên xaydungchinhsach.chinhphu.vn). Chạy: node test.mjs
// Các dòng nữ 1/1969, 2/1969, 5/1969 và nam 4/1964 lấy nguyên từ bảng.
// Các dòng còn lại suy từ mốc đầu/cuối của từng khoảng tuổi trong bảng.
import { retirement, formatAge } from "./retire.js";

const cases = [
  // [giới, năm sinh, tháng sinh, tuổi nghỉ hưu, tháng/năm bắt đầu nghỉ hưu]
  ["nu", 1969, 2, "56 tuổi 8 tháng", "11/2025"],
  ["nu", 1969, 1, "56 tuổi 8 tháng", "10/2025"],
  ["nu", 1969, 5, "57 tuổi", "6/2026"],
  ["nu", 1968, 9, "56 tuổi 8 tháng", "6/2025"],
  ["nu", 1968, 8, "56 tuổi 4 tháng", "1/2025"],
  ["nam", 1964, 4, "61 tuổi 3 tháng", "8/2025"],
  ["nam", 1964, 1, "61 tuổi 3 tháng", "5/2025"],
  ["nam", 1964, 10, "61 tuổi 6 tháng", "5/2026"],
  ["nam", 1966, 4, "62 tuổi", "5/2028"],
  ["nu", 1975, 5, "60 tuổi", "6/2035"],
  ["nam", 1960, 10, "60 tuổi", "11/2020"],
];

let fail = 0;
for (const [sex, y, m, age, when] of cases) {
  const r = retirement(sex, y, m);
  const gotAge = formatAge(r.ageMonths);
  const gotWhen = `${r.retireMonth}/${r.retireYear}`;
  const ok = gotAge === age && gotWhen === when;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} ${sex} ${m}/${y}: ${gotAge}, ${gotWhen}` + (ok ? "" : `  (bảng: ${age}, ${when})`));
}
process.exit(fail ? 1 : 0);
