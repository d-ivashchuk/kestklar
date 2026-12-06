"use client";

import Script from "next/script";

type AdoraWindow = Window & {
  adoraStart?: (options: {
    orgId: string;
    uid: string;
    properties: Record<string, unknown>;
  }) => void;
};

export function AdoraAnalytics() {
  return (
    <Script
      src="https://adora-cdn.com/adora-start.js"
      strategy="afterInteractive"
      onLoad={() => {
        (window as AdoraWindow).adoraStart?.({
          orgId: "25a750d5-0974-4ec4-b478-60c4bfecfa15",
          uid: "",
          properties: {},
        });
      }}
    />
  );
}
