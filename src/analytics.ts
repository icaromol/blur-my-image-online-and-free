import { type BeforeSend, inject } from "@vercel/analytics";

export const beforeSend: BeforeSend = (event) => {
  if (event.type !== "pageview") return null;
  const url = new URL(event.url);
  return { ...event, url: url.origin + url.pathname };
};

export function startAnalytics() {
  inject({ mode: "production", beforeSend });
}
