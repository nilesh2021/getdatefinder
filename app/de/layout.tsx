import { HtmlLang } from "@/components/HtmlLang";

export default function DeLayout({ children }: LayoutProps<"/de">) {
  return (
    <div lang="de">
      <HtmlLang lang="de" />
      {children}
    </div>
  );
}
