// app/(tabs)/utils/numeroALetras.ts

const UNIDADES = [
  '', 'uno', 'dos', 'tres', 'cuatro', 'cinco',
  'seis', 'siete', 'ocho', 'nueve'
];

const ESPECIALES_10_29: Record<number, string> = {
  10: 'diez',
  11: 'once',
  12: 'doce',
  13: 'trece',
  14: 'catorce',
  15: 'quince',
  16: 'dieciséis',
  17: 'diecisiete',
  18: 'dieciocho',
  19: 'diecinueve',
  20: 'veinte',
  21: 'veintiuno',
  22: 'veintidós',
  23: 'veintitrés',
  24: 'veinticuatro',
  25: 'veinticinco',
  26: 'veintiséis',
  27: 'veintisiete',
  28: 'veintiocho',
  29: 'veintinueve',
};

const DECENAS = [
  '', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta',
  'sesenta', 'setenta', 'ochenta', 'noventa'
];

const CENTENAS: Record<number, string> = {
  100: 'cien',
  200: 'doscientos',
  300: 'trescientos',
  400: 'cuatrocientos',
  500: 'quinientos',
  600: 'seiscientos',
  700: 'setecientos',
  800: 'ochocientos',
  900: 'novecientos',
};

export function numeroALetras(n: number): string {
  if (!Number.isInteger(n)) return 'Ingrese un entero válido';
  if (n < 1 || n > 1000) return 'Rango permitido: 1 a 1000';
  if (n === 1000) return 'mil';

  let resto = n;
  const partes: string[] = [];

  // Centenas
  if (resto >= 100) {
    const c = Math.floor(resto / 100) * 100;
    if (c === 100 && resto % 100 !== 0) {
      partes.push('ciento');
    } else {
      partes.push(CENTENAS[c]);
    }
    resto = resto % 100;
  }

  // Especiales 10–29
  if (resto >= 10 && resto <= 29) {
    partes.push(ESPECIALES_10_29[resto]);
    return partes.filter(Boolean).join(' ').trim();
  }

  // Decenas 30–90
  if (resto >= 30) {
    const d = Math.floor(resto / 10);
    const u = resto % 10;
    if (u === 0) {
      partes.push(DECENAS[d]);
    } else {
      partes.push(`${DECENAS[d]} y ${UNIDADES[u]}`);
    }
    return partes.filter(Boolean).join(' ').trim();
  }

  // Unidades 1–9
  if (resto > 0) {
    partes.push(UNIDADES[resto]);
  }

  return partes.filter(Boolean).join(' ').trim();
}
