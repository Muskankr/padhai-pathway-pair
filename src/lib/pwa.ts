export async function registerOfflineSupport() {
  if (!("serviceWorker" in navigator)) return;
  const host = window.location.hostname.toLowerCase();
  const previewDomain = ["lovable.app", "gpt-eng.com", "gptengineer.run"].some((d) =>
    host.endsWith(`.${d}`),
  );
  const first = host.split(".")[0] ?? "";
  const preview =
    (previewDomain &&
      (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first) ||
        /^project--.+-dev$/.test(first))) ||
    ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"].some(
      (d) => host === d || host.endsWith(`.${d}`),
    );
  if (
    !import.meta.env.PROD ||
    window.self !== window.top ||
    preview ||
    new URLSearchParams(window.location.search).get("sw") === "off"
  ) {
    for (const r of await navigator.serviceWorker.getRegistrations())
      if (
        new URL(
          r.active?.scriptURL ??
            r.waiting?.scriptURL ??
            r.installing?.scriptURL ??
            window.location.origin,
        ).pathname === "/sw.js"
      )
        await r.unregister();
    return;
  }
  const registration = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;
  try {
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    if (!(await cache.match(location.pathname))) await cache.add(location.pathname);
  } catch {
    /* Saved HTML exports remain usable if shell caching fails. */
  }
}
