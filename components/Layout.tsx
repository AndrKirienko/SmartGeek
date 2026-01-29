import { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import Meta from "./Meta";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Meta />
      <div className="flex flex-col min-h-screen">
        <SiteHeader />
        <main className="bg-gray-100 flex-1 py-10">{children}</main>
      </div>
    </>
  );
}
