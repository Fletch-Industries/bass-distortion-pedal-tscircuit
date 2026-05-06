import { createServer } from "node:http"
import { readFile, stat } from "node:fs/promises"
import { extname, join, normalize, resolve } from "node:path"
import { existsSync } from "node:fs"

const ROOT = resolve(new URL("..", import.meta.url).pathname)
const PORT = Number(process.env.PORT) || 3030

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
}

const server = createServer(async (req, res) => {
  try {
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0].split("#")[0])
    if (urlPath === "/" || urlPath === "") urlPath = "/viewer/index.html"

    const filePath = normalize(join(ROOT, urlPath))
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403)
      res.end("Forbidden")
      return
    }

    let target = filePath
    if (!existsSync(target)) {
      res.writeHead(404)
      res.end("Not found: " + urlPath)
      return
    }

    const s = await stat(target)
    if (s.isDirectory()) {
      const index = join(target, "index.html")
      if (existsSync(index)) target = index
      else {
        res.writeHead(404)
        res.end("Not found")
        return
      }
    }

    const data = await readFile(target)
    res.writeHead(200, {
      "content-type": MIME[extname(target).toLowerCase()] || "application/octet-stream",
      "cache-control": "no-store",
    })
    res.end(data)
  } catch (err) {
    res.writeHead(500)
    res.end("Server error: " + (err?.message || err))
  }
})

server.listen(PORT, () => {
  console.log(`Build guide: http://localhost:${PORT}/viewer/index.html`)
  console.log("(Make sure circuit.json is built: `npm run build:circuit`)")
})
