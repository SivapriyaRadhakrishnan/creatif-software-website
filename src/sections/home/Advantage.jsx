import { motion, useReducedMotion } from 'framer-motion'
import { FEATURE_ICONS as F } from '../../config/icons'
import SplitText from '../../components/SplitText'
import Button from '../../components/Button'
import { useScrollAnimations, gsap } from '../../animations/scrollAnimations'

const items = [
  {
    icon: F.simple,
    title: 'Smart & Simple',
    text: 'Powerful technology made simple, so your team can manage everyday tasks with ease.',
  },
  {
    icon: F.growth,
    title: 'Ready to Grow',
    text: 'Flexible software solutions that adapt to your business and support long-term growth.',
  },
  {
    icon: F.efficiency,
    title: 'Boost Efficiency & Productivity',
    text: 'Automate everyday tasks, simplify workflows, and help your team focus on what matters most.',
  },
  {
    icon: F.businessInsights,
    title: 'Smarter Business Insights',
    text: 'Turn your business data into clear insights, track performance, identify opportunities, and make better decisions for sustainable growth.',
  },
]

/**
 * Four compact advantage cards. On desktop a numbered rail links the heading
 * to the grid: it draws in red as the section scrolls into view, and each
 * node lights up as its card arrives. Cards enter with a GSAP stagger
 * (data-stagger) and lift on hover with Framer Motion (on an inner element,
 * so the two never animate the same transform).
 */
export default function Advantage() {
  const reduce = useReducedMotion()

  const ref = useScrollAnimations(({ motion: canAnimate, desktop }, scope) => {
    if (!canAnimate || !desktop) return
    const q = gsap.utils.selector(scope)
    const grid = q('.adv__grid')[0]

    gsap.fromTo(
      q('.adv__rail-fill'),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: grid, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
      },
    )
    q('.adv__node').forEach((node, i) => {
      gsap.from(node, {
        scale: 0.4,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(2)',
        delay: i * 0.12,
        scrollTrigger: { trigger: grid, start: 'top 80%', once: true },
      })
    })
  })

  return (
    <section className="section adv" ref={ref}>
      <div className="container">
        <div className="adv__head">
          <div>
            <span className="eyebrow" data-anim="fade-up">
              OUR ADVANTAGE
            </span>
            <SplitText as="h2" className="h2 adv__heading" text="Technology That *Works* for Your Business" />
          </div>
          <div className="adv__head-side" data-anim="fade-up">
            <Button to="/about" variant="dark">
              Explore More
            </Button>
          </div>
        </div>

        <div className="adv__rail" aria-hidden="true">
          <span className="adv__rail-line">
            <i className="adv__rail-fill" />
          </span>
          {items.map((it, i) => (
            <span className={`adv__node adv__node--${i}`} key={it.title}>
              <i />
            </span>
          ))}
        </div>

        <div className="adv__grid" data-stagger="0.12">
          {items.map(({ icon: Icon, title, text }, i) => (
            <article className="adv__item" key={title}>
              <motion.div
                className="adv__card"
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              >
                <div className="adv__card-top">
                  <span className="adv__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="adv__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                    <small>/04</small>
                  </span>
                </div>
                <h3 className="adv__title">{title}</h3>
                <p className="adv__text">{text}</p>
                <span className="adv__accent" aria-hidden="true" />
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
