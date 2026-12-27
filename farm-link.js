// Compatibility for the current release. The next build links directly to Farm.
const local = 'http://127.0.0.1:47329/?company=scenvik'
const cloud = 'https://dashboard-farm-wille.gabriel-erikss137086.chatgpt.site/?company=scenvik'

function updateFarm() {
  for (const link of document.querySelectorAll('.farm a[href]')) {
    const href = link.getAttribute('href')
    if (href !== local && !href.startsWith(local + '#metrics=')) continue
    link.setAttribute('href', cloud + href.slice(local.length))

    for (const p of link.closest('.farm').querySelectorAll(':scope > p')) {
      if (p.childElementCount) continue
      if (p.textContent === 'Jack leads the Scenvik team on this Mac. Talk to Marketing about posts or ask the Analyst about sales.') {
        p.textContent = p.textContent.replace('on this Mac', 'in Farm')
      }
      if (p.textContent === 'Open Farm passes these totals and any available previous seven-day totals to the local Farm. Orders and posts stay in this dashboard.') {
        p.textContent = p.textContent.replace('to the local Farm', 'to Farm')
      }
    }
  }
}

new MutationObserver(updateFarm).observe(document, {
  childList: true, subtree: true, attributeFilter: ['href']
})
updateFarm()
