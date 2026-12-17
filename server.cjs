const express = require('express');
const path = require('node:path');
const { accessSync } = require('node:fs');

const build = path.join(__dirname, 'build');
accessSync(path.join(build, 'index.html'));

const app = express();
app.disable('x-powered-by');
app.get('/api/health', (_req, res) => {
  res.set('Cache-Control', 'no-store').json({ ok: true });
});

// Only the files emitted under static/ have content hashes in their names.
app.use('/static', express.static(path.join(build, 'static'), {
  immutable: true,
  maxAge: '1y',
}));
app.use(express.static(build));

const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => console.log(`web3ite listening on ${port}`));
