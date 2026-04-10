import { ReactNode } from "react";
import SiteHeader from "@/client/components/SiteHeader";
import Meta from "@/client/components/Meta";
import SiteFooter from "@/client/components/SiteFooter";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Meta />
      <div className="flex flex-col min-h-screen">
        <SiteHeader />
        <main className="bg-gradient-to-b from-blue-50/80 via-white to-indigo-50 flex-1">
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
