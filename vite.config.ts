import { appendFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function enquiryPlugin(env: Record<string, string>): Plugin {
  const handle: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/enquiries' || req.method !== 'POST') return next()
    const reply = (code: number, body: unknown) => {
      res.writeHead(code, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(body))
    }
    try {
      let raw = ''
      for await (const chunk of req) raw += chunk
      const input = JSON.parse(raw)
      const fields = ['name','organization','email','phone','plan','message']
      const entry = Object.fromEntries(fields.map(key => [key, String(input[key] ?? '').trim()]))
      if (!entry.name || !entry.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
        return reply(400, { error: 'Name, a valid email and a message are required.' })
      }
      entry.receivedAt = new Date().toISOString()
      const directory = resolve(env.ENQUIRY_DIRECTORY || 'data')
      await mkdir(directory, { recursive: true })
      await appendFile(resolve(directory, 'enquiries.jsonl'), JSON.stringify(entry) + '\n', 'utf8')
      if (env.SALES_WEBHOOK_URL) {
        try {
          const notification = await fetch(env.SALES_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry)
          })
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

