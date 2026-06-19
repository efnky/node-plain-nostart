// Library-style code with no recognized entry point (not server.js / index.js /
// app.js / main.js at the root) and no start script — intentionally unstartable.
function greet() {
  return "node-plain-nostart";
}

module.exports = { greet };
