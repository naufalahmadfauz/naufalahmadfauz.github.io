"use client";

import type { ImageLoaderProps } from "next/image";
import { publicPath } from "./components/format";

export default function pagesImage({ src, width }: ImageLoaderProps) {
  return publicPath(`/images${encodeURI(src)}.${width}.avif`);
}
