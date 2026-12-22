import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import("next").NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.249.132.73"],
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  // The PHP site used trailing-slash URLs (/about-us/). Keep them so existing SEO URLs don't change.
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Legacy PHP URLs → new routes
      { source: "/admin/login.php", destination: "/admin/login/", permanent: true },
      { source: "/admin/dashboard.php", destination: "/admin/", permanent: true },
      { source: "/admin/logout.php", destination: "/admin/login/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      // Skating condition page slug shortened to match its primary keyword
      { source: "/conditions-we-treat/skating-injuries/", destination: "/conditions-we-treat/skating/", permanent: true },
      // Volleyball condition page slug shortened to match its primary keyword
      { source: "/conditions-we-treat/volleyball-injuries/", destination: "/conditions-we-treat/volleyball/", permanent: true },
      { source: "/conditions-we-treat/boxing-injuries/", destination: "/conditions-we-treat/boxing/", permanent: true },
      { source: "/conditions-we-treat/swimming-injuries/", destination: "/conditions-we-treat/swimming/", permanent: true },
      { source: "/conditions-we-treat/basketball-injuries/", destination: "/conditions-we-treat/basketball/", permanent: true },
      { source: "/conditions-we-treat/football-injuries/", destination: "/conditions-we-treat/football/", permanent: true },
      { source: "/conditions-we-treat/cricket-injuries/", destination: "/conditions-we-treat/cricket/", permanent: true },
      { source: "/conditions-we-treat/badminton-injuries/", destination: "/conditions-we-treat/badminton/", permanent: true },
      { source: "/conditions-we-treat/athletics-injuries/", destination: "/conditions-we-treat/athletics/", permanent: true },
      { source: "/conditions-we-treat/tmj/", destination: "/conditions-we-treat/tmj-pain/", permanent: true },
      { source: "/conditions-we-treat/wrist-hand/", destination: "/conditions-we-treat/wrist-hand-pain/", permanent: true },
      { source: "/conditions-we-treat/elbow/", destination: "/conditions-we-treat/elbow-pain/", permanent: true },
      { source: "/conditions-we-treat/ankle-foot/", destination: "/conditions-we-treat/ankle-foot-pain/", permanent: true },
      { source: "/conditions-we-treat/kabaddi-injuries/", destination: "/conditions-we-treat/kabaddi/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
