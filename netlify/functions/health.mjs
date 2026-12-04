// Route /health ne Netlify: tregon statusin e aplikacionit
const startedAt = Date.now();

export default async () => {
  return Response.json({
    status: "ok",
    uptime: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
};

export const config = { path: "/health" };
