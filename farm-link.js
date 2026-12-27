// The installed dashboard renders its private Farm view only after the owner unlocks it.
// Keep the frame outside the DOM that this release replaces on every window focus.
const local = 'http://127.0.0.1:47329/?company=scenvik'
const origin = 'https://shredbound-dashboard.gabriel-erikss137086.chatgpt.site'
const frames = new WeakMap()

function updateFarm() {
  for (const link of document.querySelectorAll('.farm > .heading a[href]')) {
    const href = link.getAttribute('href')
    if (href !== local && !href.startsWith(local + '#metrics=')) continue
    const section = link.closest('.farm')
    const totals = section.querySelector(':scope > .farm-board')
    if (!totals) continue
    let hash = href.slice(local.length)
    let data
    if (hash) {
      try {
        const item = JSON.parse(decodeURIComponent(hash.slice(9)))
        if (item.company === 'scenvik' && hash.length < 3500) data = item
      } catch { /* Ignore invalid totals. */ }
      if (!data) hash = ''
    }
    let frame = frames.get(section)
    if (!frame?.isConnected) {
      frame = document.createElement('iframe')
      frame.title = 'Scenvik Farm'
      frame.referrerPolicy = 'no-referrer'
      frame.style.cssText = 'display:block;width:100%;height:max(460px, calc(100dvh - 182px));border:none;border-radius:16px'
      frame.src = origin + '/farm/?company=scenvik' + hash
      section.before(frame)
      frames.set(section, frame)
    } else if (data) {
      frame.contentWindow.postMessage({ type: 'farm-metrics', data }, origin)
    }
    const details = document.createElement('details')
    const summary = document.createElement('summary')
    summary.style.cssText = 'padding:12px 0;cursor:pointer;color:var(--muted)'
    summary.textContent = 'Scenvik totals'
    details.append(summary, totals)
    section.replaceChildren(details)
  }
}

new MutationObserver(updateFarm).observe(document, { childList: true, subtree: true })
updateFarm()
