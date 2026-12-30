export function isValidEcuadorCedula(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.length !== 10) return false;
  const province = Number(digits.slice(0, 2));
  if (province < 1 || (province > 24 && province !== 30)) return false;
  const thirdDigit = Number(digits[2]);
  if (thirdDigit >= 6) return false;

  const coeffs = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let prod = Number(digits[i]) * coeffs[i];
    if (prod >= 10) prod -= 9;
    sum += prod;
  }
  const verifier = (10 - (sum % 10)) % 10;
  return verifier === Number(digits[9]);
}

export interface PhoneNormalizationResult {
  normalizedPlus593: string;
  waDigits: string;
  status: 'EMPTY' | 'VALID' | 'INCOMPLETE' | 'INVALID';
  helperMessage: string;
}

export function normalizeEcuadorPhone(rawInput: string): PhoneNormalizationResult {
  const digitsOnly = rawInput.replace(/\D/g, '');
  if (!digitsOnly) {
    return {
      normalizedPlus593: '',
      waDigits: '',
      status: 'EMPTY',
      helperMessage: 'Ingresa tu celular ecuatoriano (ej. 0999029427 o +593999029427)',
    };
  }

  let subscriber = digitsOnly;
  if (subscriber.startsWith('00593')) subscriber = subscriber.slice(5);
  else if (subscriber.startsWith('593')) subscriber = subscriber.slice(3);
  else if (subscriber.startsWith('0')) subscriber = subscriber.slice(1);

  if (subscriber.length < 9 && subscriber.startsWith('9')) {
    return {
      normalizedPlus593: `+593${subscriber}`,
      waDigits: `593${subscriber}`,
      status: 'INCOMPLETE',
      helperMessage: `Faltan ${9 - subscriber.length} dígitos para completar el celular (+593 9...)`,
    };
  }
  if (subscriber.length === 9 && subscriber.startsWith('9')) {
    return {
      normalizedPlus593: `+593${subscriber}`,
      waDigits: `593${subscriber}`,
      status: 'VALID',
      helperMessage: `Celular válido: +593${subscriber}`,
    };
  }
  return {
    normalizedPlus593: '',
    waDigits: '',
    status: 'INVALID',
    helperMessage: 'Revisa el número: debe ser un celular de Ecuador (09xxxxxxxx o +5939xxxxxxxx)',
  };
}
