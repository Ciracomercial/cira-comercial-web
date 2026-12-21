"use client";
import { useState } from "react";
import styles from "./tarjeta.module.css";

export function ShareCard({ url }: { url: string }) {
  const [message, setMessage] = useState("");
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Fabián Rodríguez Camacho | CIRA Comercial", text: "Te comparto mi tarjeta digital de CIRA Comercial.", url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Enlace copiado");
    } catch {
      setMessage(`Comparte este enlace: ${url}`);
    }
  }
  return <><button className={styles.share} type="button" onClick={share}>Compartir tarjeta</button><p className={styles.status} role="status">{message}</p></>;
}
