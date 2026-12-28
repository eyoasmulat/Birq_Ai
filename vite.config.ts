import { appendFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { planNames } from './src/config/plans.ts'

function enquiryPlugin(env: Record<string, string>): Plugin {
  const attempts = new Map<string, number[]>()
  const handle: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/enquiries') return next()
    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json', Allow: 'POST' })
      res.end(JSON.stringify({ error: 'Method not allowed.' }))
      return
    }
    const reply = (code: number, body: unknown) => {
      res.writeHead(code, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(body))
    }
    try {
      const origin = req.headers.origin
      const host = req.headers.host
      if (origin && host) {
        let originHost = ''
        try { originHost = new URL(origin).host } catch { return reply(403, { error: 'Invalid origin.' }) }
        if (originHost !== host) return reply(403, { error: 'Origin not allowed.' })
      }
      const clientKey = req.socket.remoteAddress ?? 'unknown'
      const now = Date.now()
      const recent = (attempts.get(clientKey) ?? []).filter(time => now - time < 10 * 60 * 1000)
      if (recent.length >= 5) {
        attempts.set(clientKey, recent)
        return reply(429, { error: 'Too many enquiries. Please try again later.' })
      }
      recent.push(now)
      attempts.set(clientKey, recent)
      const contentType = String(req.headers['content-type'] ?? '')
      if (contentType && !contentType.toLowerCase().includes('application/json')) {
        return reply(415, { error: 'Content-Type must be application/json.' })
      }
      const maxBytes = 16 * 1024
      const chunks: Buffer[] = []
      let size = 0
      for await (const chunk of req) {
        const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
        size += buffer.length
        if (size > maxBytes) return reply(413, { error: 'Request body is too large.' })
        chunks.push(buffer)
      }
      let input: unknown
      try {
        input = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
      } catch {
        return reply(400, { error: 'Invalid JSON body.' })
      }
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        return reply(400, { error: 'Invalid enquiry payload.' })
      }
      const source = input as Record<string, unknown>
      // Honeypot field: hidden from real users, filled only by automated bots.
      if (source.website) return reply(400, { error: 'Invalid enquiry payload.' })
      const limits: Record<string, number> = { name: 120, organization: 160, email: 160, phone: 40, plan: 40, message: 4000 }
      const fields = ['name', 'organization', 'email', 'phone', 'plan', 'message'] as const
      const entry = Object.fromEntries(fields.map(key => [key, String(source[key] ?? '').trim().slice(0, limits[key])])) as Record<string, string>
      if (!entry.name || !entry.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
        return reply(400, { error: 'Name, a valid email and a message are required.' })
      }
      if (entry.plan && !(planNames as readonly string[]).includes(entry.plan)) {
        return reply(400, { error: 'Invalid plan selection.' })
      }
      entry.receivedAt = new Date().toISOString()
      const directory = resolve(env.ENQUIRY_DIRECTORY || 'data')
      await mkdir(directory, { recursive: true })
      await appendFile(resolve(directory, 'enquiries.jsonl'), JSON.stringify(entry) + '\n', 'utf8')
      if (env.SALES_WEBHOOK_URL) {
        try {
          const controller = new AbortController()
          const timeout = setTimeout(() => controller.abort(), 5000)
          const notification = await fetch(env.SALES_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
            signal: controller.signal,
          }).finally(() => clearTimeout(timeout))
          if (!notification.ok) console.error('Sales notification failed:', notification.status)
        } catch (error) { console.error('Sales notification failed:', error instanceof Error ? error.message : String(error)) }
      }
      return reply(201, { received: true })
    } catch (error) {
      console.error('Enquiry could not be saved:', error instanceof Error ? error.message : String(error))
      return reply(500, { error: 'Unable to save enquiry.' })
    }
  }
  return {
    name: 'ait-enquiries',
    configureServer(server) { server.middlewares.use(handle) },
    configurePreviewServer(server) { server.middlewares.use(handle) }
  }
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { plugins: [react(), tailwindcss(), enquiryPlugin(env)] }
})

