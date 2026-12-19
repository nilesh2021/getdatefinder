"use client";

import { useEffect } from "react";

type HtmlLangProps = {
  lang: string;
};

/** Nested routes cannot replace the root `<html>` tag, so German pages set `lang` here. */
export function HtmlLang({ lang }: HtmlLangProps) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous || "en";
    };
  }, [lang]);

  return null;
}
