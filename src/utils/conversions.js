// src/utils/conversions.js

function assertFiniteNumber(value, varName) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${varName} debe ser un número finito`);
  }
}

export function toCelsius(f) {
  assertFiniteNumber(f, 'f');
  const c = (f - 32) * (5 / 9);
  return Number(c.toFixed(1));
}

export function toFahrenheit(c) {
  assertFiniteNumber(c, 'c');
  const f = (c * (9 / 5)) + 32;
  return Number(f.toFixed(1));
}

/**
 * movingAverage([x1, x2, ...], w)
 * - series: arreglo de números finitos
 * - window: entero >= 2 y <= series.length
 * - resultado: array de números redondeados a 2 decimales
 */
export function movingAverage(series, window) {
  if (!Array.isArray(series)) {
    throw new TypeError('series debe ser un arreglo');
  }
  if (!Number.isInteger(window)) {
    throw new TypeError('window debe ser un entero');
  }
  if (window < 2 || window > series.length) {
    throw new RangeError('window fuera de rango');
  }
  for (let i = 0; i < series.length; i += 1) {
    if (typeof series[i] !== 'number' || !Number.isFinite(series[i])) {
      throw new TypeError(`series[${i}] no es un número finito`);
    }
  }

  const out = [];
  let sum = 0;

  // suma inicial
  for (let i = 0; i < window; i += 1) sum += series[i];
  out.push(Number((sum / window).toFixed(2)));

  // ventana deslizante
  for (let i = window; i < series.length; i += 1) {
    sum += series[i] - series[i - window];
    out.push(Number((sum / window).toFixed(2)));
  }

  return out;
}
