/** First column before tab; id may be space-padded. */
export function parseEmployeeId(line) {
  const firstTab = line.indexOf('\t')
  if (firstTab === -1) return null
  const idPart = line.slice(0, firstTab).trim()
  if (!/^\d+$/.test(idPart)) return null
  return idPart
}

/** Keeps original lines for rows whose id is in selectedIds. */
export function filterAttlogByEmployeeIds(raw, selectedIds) {
  const idSet = new Set(
    [...selectedIds].map((id) => String(id).trim()).filter(Boolean),
  )
  if (idSet.size === 0) return ''

  const lines = raw.split(/\r?\n/)
  const kept = []
  for (const line of lines) {
    const id = parseEmployeeId(line)
    if (id !== null && idSet.has(id)) kept.push(line)
  }
  return kept.join('\n')
}

export function parseIdInput(input) {
  return input
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}
