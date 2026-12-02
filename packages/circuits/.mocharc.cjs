// Node >= 22.18 strips TypeScript types natively, so mocha would import the
// .ts tests as ES modules before ts-node compiles them (and `require` breaks).
// Turn that off where the flag exists so ts-node keeps compiling the tests.
const flag = ['no-strip-types', 'no-experimental-strip-types'].find(f =>
  process.allowedNodeEnvironmentFlags.has(`--${f}`),
)
module.exports = flag ? { 'node-option': [flag] } : {}
