// Tuổi nghỉ hưu trong điều kiện lao động bình thường
// theo Điều 169 Bộ luật Lao động 2019 và Nghị định 135/2020/NĐ-CP (Phụ lục I).
//
// Lộ trình:
//   Nam: 60 tuổi 3 tháng năm 2021, mỗi năm +3 tháng, đến 62 tuổi năm 2028.
//   Nữ:  55 tuổi 4 tháng năm 2021, mỗi năm +4 tháng, đến 60 tuổi năm 2035.
//   Đủ tuổi trước năm 2021: nam 60, nữ 55 (quy định cũ).
// Thời điểm nghỉ hưu là tháng liền kề sau tháng đủ tuổi nghỉ hưu.

const RULES = {
  nam: { base: 60 * 12, step: 3, cap: 62 * 12 },
  nu: { base: 55 * 12, step: 4, cap: 60 * 12 },
};

/** Tuổi nghỉ hưu (tính bằng tháng) áp dụng cho người đủ tuổi trong năm `year`. */
export function ageForYear(sex, year) {
  const r = RULES[sex];
  if (!r) throw new Error('Giới tính phải là "nam" hoặc "nu"');
  if (year < 2021) return r.base;
  return Math.min(r.base + r.step * (year - 2020), r.cap);
}

/**
 * @param {"nam"|"nu"} sex
 * @param {number} birthYear
 * @param {number} birthMonth 1–12
 * @returns {{ageMonths:number, reachYear:number, reachMonth:number, retireYear:number, retireMonth:number}}
 */
export function retirement(sex, birthYear, birthMonth) {
  if (!Number.isInteger(birthYear) || !Number.isInteger(birthMonth) || birthMonth < 1 || birthMonth > 12) {
    throw new Error("Ngày sinh không hợp lệ");
  }
  const born = birthYear * 12 + (birthMonth - 1); // chỉ số tháng tuyệt đối

  let ageMonths;
  const reachOld = born + RULES[sex].base;
  if (Math.floor(reachOld / 12) < 2021) {
    ageMonths = RULES[sex].base;
  } else {
    // Năm sớm nhất mà người này đủ tuổi nghỉ hưu của chính năm đó.
    for (let y = 2021; ; y++) {
      const a = ageForYear(sex, y);
      if (Math.floor((born + a) / 12) <= y) {
        ageMonths = a;
        break;
      }
    }
  }

  const reach = born + ageMonths;
  const retire = reach + 1;
  return {
    ageMonths,
    reachYear: Math.floor(reach / 12),
    reachMonth: (reach % 12) + 1,
    retireYear: Math.floor(retire / 12),
    retireMonth: (retire % 12) + 1,
  };
}

export function formatAge(ageMonths) {
  const y = Math.floor(ageMonths / 12);
  const m = ageMonths % 12;
  return m ? `${y} tuổi ${m} tháng` : `${y} tuổi`;
}
