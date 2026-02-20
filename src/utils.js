import { AUFBAU_ORDER, ORBITAL_MAX } from './data/constants.js';

// Get grid position for periodic table layout
export function getGridPos(el) {
  if (el.cat === "lanthanide") return { row: 9, col: (el.z - 57) + 3 };
  if (el.cat === "actinide")   return { row: 10, col: (el.z - 89) + 3 };
  return { row: el.p, col: el.g };
}

// Determine physical state at given temperature
export function getState(el, temp) {
  if (el.mp === null) return "unknown";
  if (temp < el.mp) return "solid";
  if (el.bp === null) return "liquid";
  return temp < el.bp ? "liquid" : "gas";
}

// Linear color interpolation
export function lerpColor(a, b, t) {
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}

// Calculate Aufbau electron filling for given atomic number
export function getAufbauFilling(z) {
  const result = [];
  let remaining = z;
  for (const orb of AUFBAU_ORDER) {
    if (remaining <= 0) break;
    const type = orb.slice(-1);
    const max = ORBITAL_MAX[type];
    const fill = Math.min(remaining, max);
    result.push({ orbital: orb, fill, max });
    remaining -= fill;
  }
  return result;
}

// Get timeline era description
export function getTimelineEra(year) {
  if (year < -5000) return "遠古時代：人類開始使用天然金屬...";
  if (year < 0)     return "青銅時代與鐵器時代：金、銀、銅、鐵、錫、鉛、汞相繼被使用";
  if (year < 1700)  return "煉金術時代：零星發現砷、銻等元素";
  if (year < 1800)  return "啟蒙時代：化學革命，大量氣體元素被分離";
  if (year < 1900)  return "黃金世紀：電解法、光譜分析帶來爆發性發現";
  if (year < 1950)  return "原子時代：放射性元素與人造元素登場";
  return "現代：粒子加速器合成超重元素，完成第七週期";
}
