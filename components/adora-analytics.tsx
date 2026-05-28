"use client";

import Script from "next/script";

export function AdoraAnalytics() {
  return (
    <Script
      src="https://adora-cdn.com/adora-start.js"
      strategy="afterInteractive"
      onLoad={() => {
        (window as unknown as { adoraStart: (opts: { orgId: string; uid: string; properties: Record<string, unknown> }) => void }).adoraStart({
          orgId: "25a750d5-0974-4ec4-b478-60c4bfecfa15",
          uid: "",
          properties: {},
        });
      }}
    />
  );
}
