// Datos para /terminos y /privacidad.
// Razón social, RUC y dirección del responsable (exigidos por la LOPDP).
import { contact, appUrl } from "./links.js";

export const legal = {
  updated: "4 de diciembre de 2026",
  brand: "FACEC",
  razonSocial: "GUAILLAS GUIALLAS PEDRO HUMBERTO",
  ruc: "1105167694001",
  direccion: "parroquia San Lucas, Loja, Ecuador",
  email: contact.email,
  mailto: contact.mailto,
  phone: contact.phoneDisplay,
  site: "www.facec.ec",
  app: appUrl.replace("https://", ""),
  certifier: "UANATACA ECUADOR S.A.",
};
