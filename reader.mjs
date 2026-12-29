export function parse(raw) {
  const points = []
  let errors = 0
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue
    const fields = line.split(',').map(s => s.trim())
    const [t,v] = fields.map(Number)
    if (fields.length !== 2 || fields.includes('') || !Number.isSafeInteger(t) ||
        t < 0 || !Number.isFinite(v) || t <= points.at(-1)?.t) errors++
    else points.push({t,v})
  }
  return {points,errors}
}
