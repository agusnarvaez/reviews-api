import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import request from 'supertest'
import { describe, expect, it } from 'vitest'

import app from '../src/app.js'
import { readCommit } from '../src/config/commit.js'
import { DEFAULT_CORS_ORIGINS } from '../src/config/env.js'

describe('health y CORS del VPS', () => {
  it('GET /health devuelve ok y el commit (sin GIT_SHA: desconocido)', async () => {
    const r = await request(app).get('/health')
    expect(r.status).toBe(200)
    expect(r.body).toEqual({ status: 'ok', commit: 'desconocido' })
  })

  it('readCommit lee el GIT_SHA que deja el deploy', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sha-'))
    writeFileSync(join(dir, 'GIT_SHA'), 'abc123\n')
    expect(readCommit(dir)).toBe('abc123')
    expect(readCommit(join(dir, 'no-existe'))).toBe('desconocido')
    writeFileSync(join(dir, 'GIT_SHA'), '\n')
    expect(readCommit(dir)).toBe('desconocido')
  })

  it('los testing de los sitios con reseñas están en los orígenes por defecto (el .env local puede pisarlos)', () => {
    for (const origin of ['https://mendez-prop-testing.bapps.com.ar', 'https://pau-dallochio-testing.bapps.com.ar', 'https://www.mendezprop.com.ar']) {
      expect(DEFAULT_CORS_ORIGINS, origin).toContain(origin)
    }
  })
})
