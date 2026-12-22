import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business, googleMapsUrl, siteUrl, whatsappUrl } from "../../lib/site";
import { ShareCard } from "./share-card";
import styles from "./tarjeta.module.css";

const cardUrl = `${siteUrl}/fabian`;
export const metadata: Metadata = {
  title: "Fabián Rodríguez Camacho · Tarjeta digital",
  description: "Contacta a Fabián Rodríguez Camacho de CIRA Comercial. Limpieza, higiene y desechables para tu hogar y negocio.",
  alternates: { canonical: "/fabian" },
  openGraph: { title: "Fabián Rodríguez Camacho | CIRA Comercial", description: "Limpieza, higiene y desechables. Guarda mi contacto o escríbeme por WhatsApp.", url: "/fabian" },
};

export default function FabianCard() {
  return (
    <main className={styles.page}>
      <article className={styles.card} aria-labelledby="card-name">
        <header className={styles.brand}>
          <Image src={business.logoPath} alt="CIRA Comercial" width={64} height={64} priority />
          <div><p className={styles.brandName}>CIRA COMERCIAL</p><p className={styles.tagline}>Limpieza · Higiene · Desechables</p></div>
        </header>
        <div className={styles.content}>
          <p className={styles.eyebrow}>ESTEMOS EN CONTACTO</p>
          <h1 id="card-name">Fabián Rodríguez <span>Camacho</span></h1>
          <p className={styles.intro}>Soluciones para tu hogar y negocio.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp <span aria-hidden="true">↗</span></a>
            <a className={styles.save} href="/fabian/contacto.vcf">Guardar contacto <span aria-hidden="true">＋</span></a>
            <div className={styles.secondary}>
              <a href={`tel:${business.phone}`}>Llamar</a>
              <a href={`mailto:${business.email}`}>Enviar correo</a>
              <Link href="/">Ver sitio web</Link>
            </div>
          </div>
          <div className={styles.details}>
            <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">{business.streetAddress}<br />{business.city}, {business.state}</a>
          </div>
          <section className={styles.qrSection} aria-label="Compartir tarjeta digital">
            <Image src="/tarjetas/fabian-contacto-qr.svg" alt="Código QR con los datos de contacto de Fabián Rodríguez Camacho" width={164} height={164} unoptimized />
            <div><h2>Agregar a Contactos</h2><p>Escanea y confirma que deseas guardar el contacto. Compatible con lectores de QR de contacto.</p><a className={styles.qrDownload} href="/tarjetas/fabian-contacto-qr.png" download="QR-Contacto-Fabian-CIRA.png">Descargar QR de contacto</a><ShareCard url={cardUrl} /></div>
          </section>
        </div>
        <footer className={styles.footer}><a href={siteUrl}>ciracomercial.com</a></footer>
      </article>
    </main>
  );
}
