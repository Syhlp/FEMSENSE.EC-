export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${relativePath.replace(/^\/+/, '')}`;
}

export function isValidEcuadorCedula(ci: string): boolean {
  const clean = ci.replace(/\D/g, '');
  if (clean.length !== 10) return false;
  const province = Number(clean.slice(0, 2));
  const third = Number(clean[2]);
  if (province < 1 || (province > 24 && province !== 30)) return false;
  if (third >= 6) return false;

  const coeffs = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let prod = Number(clean[i]) * coeffs[i];
    if (prod >= 10) prod -= 9;
    sum += prod;
  }
  const verifier = (10 - (sum % 10)) % 10;
  return verifier === Number(clean[9]);
}

export function normalizeEcPhone(raw: string): { valid: boolean; formatted: string } {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('593') && digits.length === 12 && digits[3] === '9') {
    return { valid: true, formatted: `+${digits}` };
  }
  if (digits.startsWith('09') && digits.length === 10) {
    return { valid: true, formatted: `+593${digits.slice(1)}` };
  }
  return { valid: false, formatted: raw.trim() };
}

export function calculatePregnancyFromFur(furIso: string) {
  const fur = new Date(`${furIso}T00:00:00`);
  if (Number.isNaN(fur.getTime())) return null;

  const now = new Date();
  const diffDays = Math.max(0, Math.floor((now.getTime() - fur.getTime()) / 86_400_000));
  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;
  const fpp = new Date(fur.getTime() + 280 * 86_400_000);
  const trimester = weeks < 14 ? '1.er trimestre' : weeks < 28 ? '2.do trimestre' : '3.er trimestre';

  return { weeks, days, fpp, trimester };
}

export function calculateCycleWindow(furIso: string, cycleLength: number) {
  const fur = new Date(`${furIso}T00:00:00`);
  if (Number.isNaN(fur.getTime())) return null;

  const safeCycle = Math.min(45, Math.max(21, cycleLength || 28));
  const ovulation = new Date(fur.getTime() + (safeCycle - 14) * 86_400_000);
  const fertileStart = new Date(ovulation.getTime() - 4 * 86_400_000);
  const fertileEnd = new Date(ovulation.getTime() + 1 * 86_400_000);
  const nextPeriod = new Date(fur.getTime() + safeCycle * 86_400_000);

  return { ovulation, fertileStart, fertileEnd, nextPeriod };
}
