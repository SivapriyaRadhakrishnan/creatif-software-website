import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Quote, Camera } from 'lucide-react'
import { SITE } from '../config/site'
import { ceo } from '../data/leadership'

const EASE = [0.22, 1, 0.36, 1] // matches --ease-out

/**
 * Leadership introduction: portrait on the left (45%), message on the right
 * (55%); stacked on mobile with the portrait first. Each column reveals once
 * with Framer Motion as it scrolls into view (skipped for reduced motion).
 * Content comes from src/data/leadership.js.
 */
export default function CEOSection() {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  const showImage = ceo.image && !failed

  const reveal = (x) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, x },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.9, ease: EASE },
        }

  return (
    <section className="section ceo" aria-labelledby="ceo-title">
      <div className="container ceo__grid">
        <motion.figure className="ceo__media" {...reveal(-48)}>
          <div className={`ceo__frame${showImage ? ' has-photo' : ''}`}>
            {showImage ? (
              <img
                src={ceo.image}
                alt={`Portrait of ${ceo.name || 'the founder'}, ${ceo.role}`}
                loading="lazy"
                width="864"
                height="1080"
                onError={() => setFailed(true)}
              />
            ) : (
              <div className="ceo__placeholder" role="img" aria-label="CEO portrait coming soon">
                <img src={SITE.logo} alt="" width="160" height="59" />
                <span>
                  <Camera aria-hidden="true" /> Portrait coming soon
                </span>
              </div>
            )}
          </div>
          {ceo.name && (
            <figcaption className="ceo__badge">
              <span className="ceo__badge-dot" aria-hidden="true" />
              {ceo.name}
            </figcaption>
          )}
          <span className="ceo__deco" aria-hidden="true" />
        </motion.figure>

        <motion.div className="ceo__content" {...reveal(48)} transition={reduce ? undefined : { duration: 0.9, ease: EASE, delay: 0.12 }}>
          <span className="eyebrow">LEADERSHIP</span>
          <h2 className="h2 ceo__title" id="ceo-title">
            Meet the Vision Behind <span className="text-red">Creatif</span>
          </h2>

          <div className="ceo__person">
            {ceo.name && <strong className="ceo__name">{ceo.name}</strong>}
            <span className="ceo__role">{ceo.role}</span>
          </div>

          <div className="ceo__intro">
            {ceo.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <blockquote className="ceo__quote">
            <span className="ceo__quote-icon" aria-hidden="true">
              <Quote />
            </span>
            <p>{ceo.quote}</p>
          </blockquote>

          {ceo.name && (
            <p className="ceo__signature" aria-hidden="true">
              {ceo.name}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
