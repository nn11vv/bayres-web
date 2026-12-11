// Owner details shown on every legal page (aviso legal, privacidad,
// cookies) and in the appointment form's first-layer privacy notice.
// Single source of truth: fill these in by hand.
//
// Every value still set to "COMPLETAR" (or left empty) makes
// `npm run build` fail when VERCEL_ENV=production — see
// scripts/check-legal.mjs, which runs as the prebuild step. Keep this file
// a plain object of string literals so that script can read it.

export const LEGAL = {
  /** Nombre y apellidos del autónomo, o razón social de la empresa. */
  titular: "Persianas Bayres, S.L.",
  /** NIF / NIE / CIF. */
  nif: "B44820504",
  /**
   * Datos registrales de la sociedad (LSSI-CE art. 10.1.b), texto libre, p. ej.
   * "Inscrita en el Registro Mercantil de Alicante, tomo X, folio Y, hoja Z,
   * inscripción N". Poner "No aplica" si no corresponde: el chequeo lo acepta
   * y el Aviso legal omite la línea.
   */
  registroMercantil: "Inscrita en el Registro Mercantil de Valencia, tomo 11357, libro 8635, folio 200, hoja V-210444, inscripción 1.",
  /** Domicilio completo: calle, número, código postal, municipio, provincia. */
  domicilio: "Carrer de L'Herba Lluisa 41, planta ch, puerta 6, 03110 Mutxamel (Alicante)",
  /** Email de contacto y para ejercer derechos RGPD. */
  email: "persianasbayres@gmail.com",
  /** Teléfono de contacto. */
  telefono: "+34 695 266 981",
  dominio: "persianasbayres.com",
  /** Fecha de última actualización de los textos legales, p. ej. "10/12/2026". */
  fechaActualizacion: "11/12/2026",
} as const;

/** Value of an optional field that doesn't apply (shown nowhere, accepted by the check). */
export const LEGAL_NOT_APPLICABLE = "No aplica";

export function isApplicable(value: string): boolean {
  return value.trim() !== LEGAL_NOT_APPLICABLE;
}
