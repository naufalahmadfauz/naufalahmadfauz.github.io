import type { CSSProperties } from "react";

export const numberLabel = (value: number) => String(value).padStart(2, "0");
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
export const newTab = { target: "_blank", rel: "noopener noreferrer" };
export const publicPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
