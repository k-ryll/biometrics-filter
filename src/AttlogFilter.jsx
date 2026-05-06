import { useMemo, useState } from 'react'
import { filterAttlogByEmployeeIds, parseIdInput } from './attlogFilter.js'

function exportDatFilename(originalName) {
  if (originalName && /\.dat$/i.test(originalName)) {
    const base = originalName.replace(/\.dat$/i, '')
    return `${base}_filtered.dat`
  }
  return 'attlog_filtered.dat'
}

export function AttlogFilter() {
  const [raw, setRaw] = useState('')
  const [idInput, setIdInput] = useState('')
  const [sourceFileName, setSourceFileName] = useState('')

  const filtered = useMemo(
    () => filterAttlogByEmployeeIds(raw, parseIdInput(idInput)),
    [raw, idInput],
  )

  function onFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setSourceFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => setRaw(String(reader.result ?? ''))
    reader.readAsText(file, 'UTF-8')
    e.target.value = ''
  }

  async function copyOut() {
    if (!filtered) return
    try {
      await navigator.clipboard.writeText(filtered)
    } catch {
      /* ignore */
    }
  }

  function exportDat() {
    if (!filtered) return
    const name = exportDatFilename(sourceFileName)
    const blob = new Blob([filtered], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="attlog-filter">
      <div className="attlog-field">
        <label htmlFor="emp-ids">Employee IDs</label>
        <p className="attlog-hint">
          Comma, space, or newline separated (first column of each row).
        </p>
        <input
          id="emp-ids"
          className="attlog-input"
          value={idInput}
          onChange={(e) => setIdInput(e.target.value)}
          placeholder="e.g. 22, 33"
          autoComplete="off"
        />
      </div>

      <div className="attlog-field">
        <label htmlFor="attlog-in">Attendance log (.dat)</label>
        <div className="attlog-toolbar">
          <label className="attlog-file-label">
            <input type="file" accept=".dat,.txt,text/plain" onChange={onFile} />
            Choose file
          </label>
        </div>
        <textarea
          id="attlog-in"
          className="attlog-textarea"
          value={raw}
          onChange={(e) => {
            setRaw(e.target.value)
            setSourceFileName('')
          }}
          rows={14}
          spellCheck={false}
        />
      </div>

      <div className="attlog-field">
        <div className="attlog-out-header">
          <label htmlFor="attlog-out">Filtered output</label>
          <div className="attlog-actions">
            <button type="button" className="attlog-copy" onClick={copyOut} disabled={!filtered}>
              Copy
            </button>
            <button type="button" className="attlog-export" onClick={exportDat} disabled={!filtered}>
              Export .dat
            </button>
          </div>
        </div>
        <textarea
          id="attlog-out"
          className="attlog-textarea attlog-textarea--readonly"
          readOnly
          value={filtered}
          rows={14}
          spellCheck={false}
        />
      </div>
    </div>
  )
}

export default AttlogFilter
