import type { ReactNode } from "react";
import styles from "./info-panel.module.css";

export function InfoPanel({ children }: { children: ReactNode }) {
  return <article className={`card ${styles.card}`}>{children}</article>;
}
