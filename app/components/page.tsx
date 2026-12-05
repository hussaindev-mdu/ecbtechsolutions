import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/base-path";

/** Old URL. Forwards to /component-sourcing (works on static hosting too). */
export const metadata: Metadata = {
  title: "Component Sourcing | EMS Solutions India",
  robots: { index: false, follow: true },
  alternates: { canonical: "/component-sourcing" },
};

export default function ComponentsRedirect() {
  return (
    <div className="container-x pt-40 pb-32">
      <meta httpEquiv="refresh" content={`0; url=${asset("/component-sourcing/")}`} />
      <p>
        This page has moved to{" "}
        <Link href="/component-sourcing" className="text-accent underline underline-offset-2">
          Component Sourcing
        </Link>
        .
      </p>
    </div>
  );
}
