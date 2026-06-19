# node-plain-nostart 🔴

No framework, **no recognized entry**, **no `start` script**, **no Procfile**.

- Only `src/util.js` (a library module), which is not a root entry like
  `server.js` / `index.js` / `app.js` / `main.js`.

## Expected on deploy
**No framework, no `server.js`, no `start` → skipped-unknown-stack → won't start.
Verify.**
- `node-start` finds no entry, `npm-start` has no `start` script, no Procfile →
  no launch process is resolved → `no default process type` → the container
  cannot start.
