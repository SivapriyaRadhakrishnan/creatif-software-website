import { useEffect } from 'react'

const WIDGET_ID = 'b1df54d0-733f-4903-b8f5-fa9cd1f97234'
const WIDGET_SRC = 'https://app.wewidget.app/widget.js'

export default function Testimonials() {
  useEffect(() => {
    const existingScript = document.querySelector(`script[data-widget-id="${WIDGET_ID}"]`)
    if (existingScript) return undefined

    const script = document.createElement('script')
    script.src = WIDGET_SRC
    script.async = true
    script.dataset.widgetId = WIDGET_ID
    document.body.appendChild(script)
  }, [])

  return (
    <div className="testi testi--wewidget" aria-label="Google client reviews">
      <div data-review-widget={WIDGET_ID} />
    </div>
  )
}
