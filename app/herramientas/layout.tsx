import { SiteHeader } from "@/components/site-header";
import { MAIN_CONTENT_ID } from "@/lib/a11y";

export default function HerramientasLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main
        id={MAIN_CONTENT_ID}
        className="flex flex-1 flex-col outline-none"
        tabIndex={-1}
      >
        {children}
      </main>
    </div>
  );
}
