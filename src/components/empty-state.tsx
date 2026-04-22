import type { ElementType, ReactNode } from "react";
import styles from "./empty-state.module.css";

export function EmptyState({
  as: Component = "div",
  title,
  children,
}: {
  as?: ElementType;
  title: string;
  children: ReactNode;
}) {
  return (
    <Component className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p>{children}</p>
    </Component>
  );
}
