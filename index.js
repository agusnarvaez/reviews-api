import { initSentry } from './src/sentry.js'
import { readCommit } from './src/config/commit.js'
import app from './src/app.js'

initSentry(process.env, readCommit())

// En el VPS el unit de systemd pasa HOST=127.0.0.1 (nginx adelante); en local escucha en todas.
app.listen(app.get('port'), process.env.HOST || '0.0.0.0', () => {
  console.log('Server on port http://localhost:' + app.get('port'))
})

export { app }
