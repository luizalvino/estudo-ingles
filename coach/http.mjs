import { createReadStream } from "node:fs"
import { stat } from "node:fs/promises"
import { extname, join, resolve, sep } from "node:path"

import { API_KEY, DIST, HOST } from "./config.mjs"

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
}


const hits = new Map()

export function rateLimited(ip) {
  const now = Date.now()
  const windowMs = 60_000
  const limit = 12
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > limit
}

export function sendJson(res, status, body) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(payload),
  })
  res.end(payload)
}

export function readBody(req, limit = 20_000) {
  return new Promise((resolveBody, reject) => {
    let size = 0
    const chunks = []
    req.on("data", (chunk) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error("body_too_large"))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on("end", () => resolveBody(Buffer.concat(chunks).toString("utf8")))
    req.on("error", reject)
  })
}

export function readBuffer(req, limit) {
  return new Promise((resolveBody, reject) => {
    let size = 0
    const chunks = []
    req.on("data", (chunk) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error("body_too_large"))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on("end", () => resolveBody(Buffer.concat(chunks)))
    req.on("error", reject)
  })
}


export async function serveStatic(req, res) {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? HOST}`)
  if (url.pathname.startsWith("/api/")) {
    sendJson(res, 404, { error: "not_found" })
    return
  }

  if (url.pathname === "/" || url.pathname === "/estudo-ingles") {
    res.writeHead(302, { location: "/estudo-ingles/" })
    res.end()
    return
  }

  let pathname
  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    res.writeHead(400).end("Bad request")
    return
  }

  if (!pathname.startsWith("/estudo-ingles/")) {
    res.writeHead(404).end("Not found")
    return
  }
  pathname = pathname.slice("/estudo-ingles".length)

  const relative = pathname === "/" ? "/index.html" : pathname
  const filePath = resolve(join(DIST, relative))
  const distPrefix = DIST.endsWith(sep) ? DIST : DIST + sep
  if (filePath !== DIST && !filePath.startsWith(distPrefix)) {
    res.writeHead(403).end("Forbidden")
    return
  }

  const tryFile = async (candidate) => {
    try {
      const info = await stat(candidate)
      return info.isFile() ? candidate : null
    } catch {
      return null
    }
  }

  let file = await tryFile(filePath)
  if (!file && !extname(relative)) {
    file = await tryFile(join(DIST, "index.html"))
  }
  if (!file) {
    res.writeHead(404).end("Not found")
    return
  }

  const type = MIME[extname(file).toLowerCase()] ?? "application/octet-stream"
  const isHtml = type.startsWith("text/html")
  res.writeHead(200, {
    "content-type": type,
    "cache-control": isHtml ? "no-cache" : "public, max-age=3600",
  })
  if (req.method === "HEAD") {
    res.end()
    return
  }
  createReadStream(file).pipe(res)
}


export function requireKey(res) {
  if (API_KEY) return true
  sendJson(res, 503, {
    error: "missing_key",
    message:
      "Configure OPENCODE_API_KEY no .env (veja .env.example) e reinicie o make coach.",
  })
  return false
}

