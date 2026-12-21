import { business, siteUrl } from "../../../lib/site";

function escapeVcard(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
}
export function GET() {
  const vcard = [
    "BEGIN:VCARD", "VERSION:3.0",
    "N:Rodríguez Camacho;Fabián;;;", "FN:Fabián Rodríguez Camacho",
    `ORG:${escapeVcard(business.name)}`,
    `TEL;TYPE=WORK,VOICE:${business.phone}`,
    `EMAIL;TYPE=WORK,INTERNET:${business.email}`,
    `URL:${siteUrl}/fabian`,
    `ADR;TYPE=WORK:;;${escapeVcard(business.streetAddress)};${escapeVcard(business.city)};${escapeVcard(business.state)};${business.postalCode};México`,
    "END:VCARD", "",
  ].join("\r\n");
  return new Response(vcard, { headers: {
    "Content-Type": "text/vcard; charset=utf-8",
    "Content-Disposition": 'attachment; filename="Fabian-Rodriguez-Camacho.vcf"',
  } });
}
