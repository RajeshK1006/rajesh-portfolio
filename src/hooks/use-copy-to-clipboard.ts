import { useCallback, useEffect, useRef, useState } from 'react'

export type CopyStatus = 'idle' | 'copied' | 'failed'

/**
 * Copies text to the clipboard and reports the result for `resetAfter` ms.
 * Falls back to a hidden textarea on browsers without the Clipboard API.
 */
export function useCopyToClipboard(resetAfter = 2000) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      let ok = false
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
          ok = true
        } else {
          const area = document.createElement('textarea')
          area.value = text
          area.setAttribute('readonly', '')
          area.style.position = 'fixed'
          area.style.opacity = '0'
          document.body.appendChild(area)
          area.select()
          ok = document.execCommand('copy')
          document.body.removeChild(area)
        }
      } catch {
        ok = false
      }
      setStatus(ok ? 'copied' : 'failed')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setStatus('idle'), resetAfter)
      return ok
    },
    [resetAfter],
  )

  return { status, copy }
}
