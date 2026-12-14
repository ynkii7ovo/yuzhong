/* Scoped to this game. Publish a cache only when every file matches the release. */
const files = {"./":"3a1ab0d24e8a9c514581e5b9e20462525531c4740890921221e315a6ad52cfc4","art/arcades.webp":"b8b08eea09ccf1e456e3dbd881a2016d667292f36cd98efdf9deb585c0bed87e","art/arcana.webp":"60516619de525f47c9efe7b331d0679b504cbba41fde6cfc0a4a1beee4637c11","art/atelier.webp":"73c0ccfd213386b01b07097b1a6e820faff9033b767395ea97b524b240afcd1d","art/blooms.webp":"1f2fac650b9a488ea1b38a4c754de2d80da813878246e2c33ca0764d39534eaf","art/brass.webp":"235d3168301ef0c6a2e6bec1e54198e1dfce7dd9cc35da722f667180c7bb397a","art/canopy.webp":"7f14ed96297aaa273bc588e18cda6383ddc1092ec05b7bdcab9f9b215bd14119","art/caravan.webp":"849dc546434178d154ae26760b4c8d068f43bec59b2482e9153f22cadd5a189c","art/crowd.webp":"7f18a9fcf150dd3b2fd85222cba5eae97de4b83b7bd7a00bd662755591e02d94","art/dawnlands.webp":"410ac67f3ffe28aa3f3e64bd46d25f5f7b7d07c7aded1629d87db41877847a45","art/ferrymen.webp":"08a56b09fbef3a98868b1c7bf51892e7f2bd20bc12c00629b5bccb609fde14a6","art/flyaway.webp":"2bcb1050bc11c6df8b9fb9b9ae8a13ae2b85278761149ea7f57893ad546d6a3a","art/friendsA.webp":"c7c59ef3d363bedf2dfe988b28cd90d35d4604d2ee9a84a525a4394467331fb5","art/funeral.webp":"d67659e1cc8133c53a99c13d8c7b15dbc06da025695efc7043e050bb772e0cc8","art/glory.webp":"35b1e8b7bc0b789350a7d25254fa23129d94ec4ffeee13a7bf409323006edb1b","art/grove.webp":"1924646bcc69e8bceb82b76dd761787692c21e2e4511b4e98d03ab6239b31a82","art/heads.webp":"996387d09bb1172b4e494d67d4d8db8f006c1546dba54a9ed870ca56764d4d88","art/icons.webp":"d8fd9aeb2f3d697eb81a86fc571ee4b349e9e493d775c76e1b4ff553bb6c9f27","art/islets.webp":"f850061f06782ea971f51bb3fb22bb6b0380d8068851409809e8532f6cae2922","art/likeness.webp":"0b13e43423edf5b12c060298133d96b0397d12a4f1b25333468ee950b2a4125e","art/manylights.webp":"44b65c4eb87cfa0149c72022337083abf23facddddd75220a1a7d64aa510f939","art/masons.webp":"cf112eb5f4d8fd31a52631e491e1bf43bb613678f46bda48eb59d19d5b642ff9","art/miel.webp":"f655d2f078e5520691fc1ce8f5300c83717ad27f554c504ebcbd5939d5236b6a","art/oath.webp":"3ce020b8eac429ff5d4aaccb1d95289436cadbbc2cb231ed0005c962afdb9ce3","art/outersea.webp":"a126f8b747812c8b113772b4e64f7f28b72a920e0ca839d387e7a08ced270c66","art/raiment.webp":"fc81bb470a2474b0a49b26655e049b226b158b952c1157286d876ed465d8a0e8","art/rook.webp":"7d4919ade316ab8bc0280f7d3fca52568b934214573400a6d747a62c52df378c","art/samite.webp":"f1de8c662d65858afddf8ba934ca6516ba5802c9878109c64ad30b69a5702d29","art/shulan.webp":"365a594b3b36a39fba5ba28ed90199445b029e200a63eb3f5312e84d3d41bbb9","art/stamps.webp":"57c4ad4e795d4b431c8b6478db0be90fc834e87138cd0660ff0d7fc2b11f0da5","art/strangers.webp":"6c6272e4bd354f1fbfda59e0496aa5de715f136c99d27bc6115b207771e4f120","art/tides.webp":"3ab901fe2911b05588110991c4fc8e29b664a14b18a79b06f3848776d76a051a","art/title.webp":"613e15fef594d22f882440be8dfb3d5c3d6a9bf764c9f486fa4b5e45fc3c00ec","art/veil.webp":"f3b9beaf9255ba64e4abe95569c484097a19318d78ca57d2594300b02ae37c3a","art/votives.webp":"6e8c40cfa0d4ce2a7cb55483013ec0d87f33a17a3635a5cd09f653c4deb99bb7","art/weave.webp":"2d0b32f7bca8b9cf578fb5b9cea1c18e947f9bff66f0a0065111d93c39e81862","art/witnesses.webp":"04c54c06aa3cc2884dba7ffbe5a3066bdd97b462c844d5da4743b4988b6c34cc","art/wraith.webp":"f422454d16d6cf1142e25a29140f66524f2a1f8912a48c59752b91a164681752","art/xinlu.webp":"1c9ca9ebc82a915ee81a1fdc8cbb3962fa91bf7034de116ba789f3812610929f","game-WATOAZOQ.js":"477c3a9b00e64f2c39b3e33ac015128ccad8710932bd7ddc7cc2d5dc7c6727ed","parts/chunk-3B7VYB23.js":"cbd19f06b6fffb72eb1ceb436d2ea0c8a7ec0180ca5fc708cd4151061788c01b","parts/chunk-7ZAJRC6R.js":"2368d210e62fcacc9313006a755e9f7b1bf7cad4acabaebd338dc75aa23b5822","parts/chunk-ETFHJZ2M.js":"5570a46d688818f18a1f1af14064e6f0e054d5d44ebf1aca5708caaa12bb1975","parts/chunk-HFG3NB4Q.js":"eb139fc2606785f712137b841833e726907f38f4c33842f3569589926aa4db33","parts/chunk-PMMRG37G.js":"6d3acd2b7f221fa398f20ba1a86a7425eb03c104184e349af23267c54ca640fa","parts/folios-HYKWFZQV.js":"01cef6b1fbd8b01a98a6236cc2b10708ac3a7b79fa2d165d2c12b7dee63e637f","parts/portal-scene-YLD27AOF.js":"472911ecdcac92f4a00526885fb3108fa462ef9d1c7a9eab6b9a6561be4743b0"}
const root = new URL(self.registration.scope)
// Older installations remove every other entry under their own prefix. They may
// still receive a cache request while this worker activates.
const legacyPrefix = 'yuzhong-static:' + root.pathname + ':'
const prefix = 'yuzhong-play:' + root.pathname + ':'
const owned = name => name.startsWith(prefix) || name.startsWith(legacyPrefix)
const current = prefix + '9eb53d0e15470c7354469f'
const href = key => new URL(key, root).href

async function matches(response, hash) {
  if (!response || response.status !== 200 || response.type !== 'basic') return false
  const bytes = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())
  return Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('') === hash
}

// Install immediately. An interruptible page then requests one short batch at a time.
// Never publish an unchecked response, including when reusing an earlier download.
const expected = Object.keys(files)
async function copyOne(cache, older, key, fresh) {
  const url = href(key)
  for (const name of older) {
    const old = await caches.match(url, {cacheName: name})
    if (await matches(old, files[key])) {
      await cache.put(url, old)
      return true
    }
  }
  const response = await fetch(url, {cache: fresh ? 'reload' : 'force-cache', credentials: 'same-origin',
    redirect: 'error', signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(156000) : undefined})
  if (!(await matches(response, files[key]))) return false
  await cache.put(url, response)
  return true
}

let pending
async function batch(fresh) {
  const cache = await caches.open(current)
  const names = await caches.keys()
  // Never collect an entry created after ours by an update in another tab.
  const older = names.slice(0, Math.max(0, names.indexOf(current))).filter(owned)
  const present = new Set((await cache.keys()).map(req => req.url))
  const missing = expected.filter(key => !present.has(href(key)))
  const first = missing.slice(0,3)
  const result = await Promise.allSettled(first.map(key => copyOne(cache, older, key, fresh)))
  const saved = result.filter(x => x.status === 'fulfilled' && x.value).length
  const count = expected.length - missing.length + saved
  if (count === expected.length) await Promise.allSettled(older.map(name => caches.delete(name)))
  return {count, total: expected.length, added:saved, failed: first.length-saved}
}

self.addEventListener('message', event => {
  if (event.data?.type !== 'yuzhong-cache' || !event.ports[0]) return
  if (!event.source?.url?.startsWith(root.href)) return
  if (!pending) pending = batch(!!event.data.retry).finally(() => {pending = null})
  event.waitUntil(pending.then(status => event.ports[0].postMessage({...status,shell:'2bd7c73cfccbb5f2be3dc173'}),
    () => event.ports[0].postMessage({error:true})))
})
// A first install stays instant. On upgrade the old worker can still finish a download;
// keep the new entry points outside its cache namespace until it has stopped.
const staging = 'yuzhong-prepare:' + current
const codeFiles = expected.filter(k => k === './' || k.endsWith('.js'))
self.addEventListener('install', event => {
  if (!self.registration.active) return
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter(name => owned(name) && name !== current)
    try {
      const stage = await caches.open(staging)
      const jobs = await Promise.allSettled(codeFiles.map(k => copyOne(stage, previous, k, true)))
      if (jobs.some(r => r.status !== 'fulfilled' || !r.value)) throw Error('Incomplete game update')
      await self.skipWaiting()
    } catch (err) {
      await caches.delete(staging).catch(() => {})
      throw err
    }
  })())
})
self.addEventListener('activate', event => event.waitUntil((async () => {
  if (await caches.has(staging)) {
    const source = await caches.open(staging), target = await caches.open(current)
    await Promise.all(codeFiles.map(async k => {
      const url = href(k)
      await target.put(url, await source.match(url))
    }))
    await caches.delete(staging)
  }
  await self.clients.claim()
})()))

async function getFile(key, request, legacy) {
  const url = href(key)
  const hit = await caches.match(url, {cacheName: current}).catch(() => null)
  if (hit) return hit
  // A player may be mid-game on the previous page. Reuse only this game's assets.
  const names = await caches.keys().catch(() => [])
  for (const name of names) {
    if (!owned(name) || name === current) continue
    const old = await caches.match(url, {cacheName: name}).catch(() => null)
    if (old && (legacy || await matches(old, files[key]))) return old
  }
  if (!legacy && codeFiles.includes(key)) return fetch(request, {cache: 'reload'})
  return fetch(request)
}

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return
  const path = url.pathname.slice(root.pathname.length)
  const key = !path || path === 'index.html' ? './' : path
  if (path === 'play.html') {
    // This bookmark checks the current menu first. With no connection, the
    // verified home page works for both addresses without a second download.
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache:'no-cache', signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(6000) : undefined})
        if (response.ok) return response
      } catch {}
      return getFile('./', request, false)
    })())
    return
  }
  const legacy = !Object.prototype.hasOwnProperty.call(files, key)
  if (legacy && !/^parts\/[a-z-]+-[A-Z0-9]{8}\.js$/.test(key)) return
  event.respondWith(getFile(key, request, legacy))
})
