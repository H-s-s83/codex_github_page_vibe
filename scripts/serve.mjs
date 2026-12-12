import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT || 4173);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".md": "text/plain; charset=utf-8", ".pdf": "application/pdf", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    return response.end();
  }
  try {
    const url = new URL(request.url, `http://127.0.0.1:${port}`);
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.split(/[\\/]/).some((part) => part.startsWith("."))) throw new Error("Forbidden");
    let file = resolve(root, `.${pathname}`);
    if (!file.startsWith(root + sep) && file !== root) throw new Error("Forbidden");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const contents = await readFile(file);
    response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    response.end(request.method === "HEAD" ? undefined : contents);
  } catch (error) {
    response.writeHead(error.message === "Forbidden" ? 403 : 404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(error.message === "Forbidden" ? "Forbidden" : "Not found");
  }
});
server.on("error", (error) => { console.error(`서버를 시작하지 못했습니다: ${error.message}`); process.exitCode = 1; });
server.listen(port, "127.0.0.1", () => console.log(`포트폴리오 미리보기: http://127.0.0.1:${port}\n종료: Ctrl+C`));
