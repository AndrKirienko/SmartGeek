import { ReactNode } from "react";
import SiteHeader from "./SiteHeader";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />  
      <main>{children}</main>
    </>
  );
}
