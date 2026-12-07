// 단위 변환 — 확인일 2026-12-07
// 전통 단위: 국가기술표준원 법정단위 FAQ(kats.go.kr/content.do?cmsid=78). 영미 단위: 1959 국제 야드·파운드 협정, NIST SP 811 부록 B 정확값.
// 각 단위 = 기준 단위(첫 줄)로 몇인가. 온도만 식으로 변환.
var LB = 0.45359237, IN = 0.0254, G0 = 9.80665;
var UNITS = {
  length: { name: '길이', base: 'm', u: [
    ['mm', '밀리미터(mm)', 0.001], ['cm', '센티미터(cm)', 0.01], ['m', '미터(m)', 1], ['km', '킬로미터(km)', 1000],
    ['in', '인치(in)', IN], ['ft', '피트(ft)', 12 * IN], ['yd', '야드(yd)', 36 * IN], ['mi', '마일(mi)', 63360 * IN],
    ['nmi', '해리(nmi)', 1852], ['ja', '자(尺)', 10 / 33]] },
  area: { name: '넓이', base: '㎡', u: [
    ['cm2', '제곱센티미터(㎠)', 1e-4], ['m2', '제곱미터(㎡)', 1], ['km2', '제곱킬로미터(㎢)', 1e6], ['ha', '헥타르(ha)', 1e4],
    ['a', '아르(a)', 100], ['ft2', '제곱피트(ft²)', 144 * IN * IN], ['ac', '에이커(ac)', 43560 * 144 * IN * IN],
    ['py', '평', 400 / 121], ['jb', '정보(町步)', 3000 * 400 / 121]] },
  weight: { name: '무게', base: 'kg', u: [
    ['mg', '밀리그램(mg)', 1e-6], ['g', '그램(g)', 0.001], ['kg', '킬로그램(kg)', 1], ['t', '톤(t)', 1000],
    ['oz', '온스(oz)', LB / 16], ['lb', '파운드(lb)', LB], ['ozt', '트로이온스(ozt, 금·은)', 0.0311034768],
    ['don', '돈', 0.00375], ['nyang', '냥', 0.0375], ['geun', '근', 0.6], ['gwan', '관', 3.75]] },
  volume: { name: '부피', base: 'L', u: [
    ['ml', '밀리리터(mL)', 0.001], ['l', '리터(L)', 1], ['m3', '세제곱미터(㎥)', 1000], ['cc', '시시(cc, ㎤)', 0.001],
    ['floz', '미국 액량온스(fl oz)', 231 * 0.016387064 / 128], ['cup', '미국 컵(cup)', 231 * 0.016387064 / 16],
    ['gal', '미국 갤런(gal)', 231 * 0.016387064], ['impgal', '영국 갤런(imp gal)', 4.54609],
    ['bbl', '배럴(석유, bbl)', 42 * 231 * 0.016387064], ['doe', '되', 1.8], ['mal', '말', 18]] },
  temp: { name: '온도', base: '°C', u: [['c', '섭씨(°C)'], ['f', '화씨(°F)'], ['k', '켈빈(K)']] },
  speed: { name: '속도', base: 'm/s', u: [
    ['ms', '미터/초(m/s)', 1], ['kmh', '킬로미터/시(km/h)', 1 / 3.6], ['mph', '마일/시(mph)', 63360 * IN / 3600],
    ['kn', '노트(kn)', 1852 / 3600], ['fts', '피트/초(ft/s)', 12 * IN], ['mach', '마하(15°C 해면, 340.3m/s)', 340.3]] },
  pressure: { name: '압력', base: 'Pa', u: [
    ['pa', '파스칼(Pa)', 1], ['hpa', '헥토파스칼(hPa)', 100], ['kpa', '킬로파스칼(kPa)', 1000], ['mpa', '메가파스칼(MPa)', 1e6],
    ['bar', '바(bar)', 1e5], ['atm', '기압(atm)', 101325], ['psi', 'psi(lbf/in²)', LB * G0 / (IN * IN)],
    ['kgfcm2', 'kgf/㎠', G0 * 1e4], ['mmhg', '수은주 밀리미터(mmHg)', 101325 / 760]] },
  data: { name: '데이터', base: 'B', u: [
    ['bit', '비트(bit)', 1 / 8], ['b', '바이트(B)', 1], ['kb', 'KB (1000)', 1e3], ['mb', 'MB (1000²)', 1e6], ['gb', 'GB (1000³)', 1e9], ['tb', 'TB (1000⁴)', 1e12],
    ['kib', 'KiB (1024)', 1024], ['mib', 'MiB (1024²)', Math.pow(1024, 2)], ['gib', 'GiB (1024³)', Math.pow(1024, 3)], ['tib', 'TiB (1024⁴)', Math.pow(1024, 4)]] },
  energy: { name: '에너지·열량', base: 'J', u: [
    ['j', '줄(J)', 1], ['kj', '킬로줄(kJ)', 1000], ['cal', '칼로리(cal)', 4.184], ['kcal', '킬로칼로리(kcal)', 4184],
    ['wh', '와트시(Wh)', 3600], ['kwh', '킬로와트시(kWh)', 3.6e6]] }
};
function unit(cat, id) { var u = UNITS[cat].u.filter(function (x) { return x[0] === id; })[0]; if (!u) throw new Error(cat + '/' + id); return u; }
function toC(v, id) { return id === 'c' ? v : id === 'f' ? (v - 32) * 5 / 9 : v - 273.15; }
function fromC(c, id) { return id === 'c' ? c : id === 'f' ? c * 9 / 5 + 32 : c + 273.15; }
function convert(cat, v, from, to) {
  if (cat === 'temp') return fromC(toC(v, from), to);
  return v * unit(cat, from)[2] / unit(cat, to)[2];
}
// 유효숫자 10자리로 표시용 정리 (부동소수 꼬리 제거)
function tidy(x) { return x === 0 || !isFinite(x) ? x : +x.toPrecision(10); }

if (typeof module !== 'undefined') module.exports = { UNITS: UNITS, convert: convert, tidy: tidy };

// 검증: node unit.js
if (typeof require !== 'undefined' && require.main === module) {
  var a = require('assert');
  var eq = function (got, want, tol) { a.ok(Math.abs(got - want) <= (tol || 1e-9) * Math.max(1, Math.abs(want)), got + ' != ' + want); };
  // 국가기술표준원 비법정단위 환산표
  eq(convert('length', 1, 'ja', 'cm'), 30.303, 1e-5);
  eq(convert('area', 1, 'py', 'm2'), 3.3058, 1e-5);
  eq(convert('area', 1, 'jb', 'm2'), 9917, 1e-4);
  eq(convert('weight', 1, 'geun', 'g'), 600); eq(convert('weight', 1, 'gwan', 'kg'), 3.75);
  eq(convert('weight', 1, 'don', 'g'), 3.75); eq(convert('weight', 1, 'nyang', 'don'), 10); eq(convert('weight', 1, 'nyang', 'g'), 37.5);
  eq(convert('volume', 1, 'doe', 'l'), 1.8); eq(convert('volume', 1, 'mal', 'l'), 18);
  eq(convert('volume', 1, 'gal', 'l'), 3.785412, 1e-7); eq(convert('weight', 1, 'oz', 'g'), 28.349, 1e-4);
  eq(convert('area', 1, 'ac', 'm2'), 4046.8564224);
  // 국제 정의 정확값
  eq(convert('length', 1, 'in', 'cm'), 2.54); eq(convert('length', 1, 'ft', 'm'), 0.3048); eq(convert('length', 1, 'yd', 'm'), 0.9144);
  eq(convert('length', 1, 'mi', 'km'), 1.609344); eq(convert('weight', 1, 'lb', 'kg'), 0.45359237);
  eq(convert('volume', 1, 'gal', 'l'), 3.785411784); eq(convert('volume', 1, 'floz', 'ml'), 29.5735295625); eq(convert('volume', 1, 'cup', 'ml'), 236.5882365);
  eq(convert('volume', 1, 'bbl', 'l'), 158.987294928);
  eq(convert('weight', 1, 'ozt', 'g'), 31.1034768);
  eq(convert('temp', 100, 'c', 'f'), 212); eq(convert('temp', -40, 'c', 'f'), -40); eq(convert('temp', 0, 'k', 'c'), -273.15); eq(convert('temp', 98.6, 'f', 'c'), 37);
  eq(convert('pressure', 1, 'atm', 'bar'), 1.01325); eq(convert('pressure', 1, 'atm', 'psi'), 14.69594877551, 1e-11);
  eq(convert('pressure', 1, 'psi', 'pa'), 6894.757293168361); eq(convert('pressure', 1, 'atm', 'mmhg'), 760); eq(convert('pressure', 1, 'kgfcm2', 'kpa'), 98.0665);
  eq(convert('speed', 1, 'kn', 'kmh'), 1.852); eq(convert('speed', 100, 'kmh', 'ms'), 27.7777777778, 1e-10); eq(convert('speed', 1, 'mph', 'kmh'), 1.609344);
  eq(convert('data', 1, 'gib', 'b'), 1073741824); eq(convert('data', 1, 'tb', 'gib'), 931.3225746154785); eq(convert('data', 1, 'b', 'bit'), 8);
  eq(convert('energy', 1, 'kcal', 'kj'), 4.184); eq(convert('energy', 1, 'kwh', 'kcal'), 860.4206500956, 1e-11);
  // 모든 분야·모든 단위 쌍 왕복
  Object.keys(UNITS).forEach(function (c) { UNITS[c].u.forEach(function (x) { UNITS[c].u.forEach(function (y) {
    eq(convert(c, convert(c, 123.456, x[0], y[0]), y[0], x[0]), 123.456); }); }); });
  a.strictEqual(tidy(0.1 + 0.2), 0.3);
  console.log('ok 단위 변환 검증 통과');
}
