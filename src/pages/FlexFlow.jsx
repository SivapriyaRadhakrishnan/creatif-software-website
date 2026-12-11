import {
  IdCard,
  CalendarCheck,
  CreditCard,
  BadgeCheck,
  ChartLine,
  Sparkles,
  Rocket,
  Dumbbell,
  Clock,
  BellRing,
} from 'lucide-react'
import Page from '../components/Page'
import CTASection from '../components/CTASection'
import SectionHeading from '../components/SectionHeading'
import { FlexFlowDashboard, FlexFlowPhone } from '../components/mockups/Dashboards'
import { ServiceHero, StatementIntro, CheckList } from '../sections/service/ServiceSections'

function AttendanceGraph() {
  const vals = [42, 58, 50, 72, 64, 88, 70, 54, 76, 68, 92, 80]
  return (
    <div className="ff-graph" aria-hidden="true">
      {vals.map((v, i) => (
        <i key={i} style={{ height: `${v}%` }} />
      ))}
    </div>
  )
}

function BillingRows() {
  return (
    <ul className="ff-billing" aria-hidden="true">
      {[
        ['Gold · Monthly', 'Paid', true],
        ['Silver · Quarterly', 'Due today', false],
        ['Platinum · Annual', 'Paid', true],
      ].map(([p, s, ok]) => (
        <li key={p}>
          <span>{p}</span>
          <em className={ok ? 'is-ok' : 'is-due'}>{s}</em>
        </li>
      ))}
    </ul>
  )
}

function PlanStack() {
  return (
    <div className="ff-plans" aria-hidden="true">
      {['Monthly', 'Quarterly', 'Annual'].map((p, i) => (
        <span key={p} style={{ '--i': i }}>
          <BadgeCheck /> {p}
        </span>
      ))}
    </div>
  )
}

const bento = [
  {
    icon: IdCard,
    title: 'Membership Management',
    text: 'Register members, manage profiles and track every membership from one place.',
    size: 'wide',
    visual: <PlanStack />,
  },
  {
    icon: CalendarCheck,
    title: 'Attendance Tracking',
    text: 'See who checks in, when, and how often, with clear attendance graphs.',
    size: 'tall',
    visual: <AttendanceGraph />,
  },
  {
    icon: CreditCard,
    title: 'Billing & Packages',
    text: 'Handle renewals, package pricing and payments without the paperwork.',
    size: 'normal',
    visual: <BillingRows />,
  },
  {
    icon: ChartLine,
    title: 'Business Performance',
    text: 'Analyse revenue, renewals and growth trends for your fitness business.',
    size: 'normal',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Insights',
    text: 'Smart suggestions that help you understand members and plan for growth.',
    size: 'accent',
  },
]

export default function FlexFlow() {
  return (
    <Page
      title="CUSTOMIZED SOFTWARE"
      description="CUSTOMIZED SOFTWARE is tailored to your business workflows, helping automate processes, connect systems and support your goals."
      className="page--flexflow"
    >
      <ServiceHero
        eyebrow="CUSTOMIZED SOFTWARE"
        title={'Software Designed Around\n*Your Business.*'}
        description="Streamline operations with software tailored to your workflows, goals and existing systems. Bring the tools your team needs into one connected solution."
        cta="Discuss Your Requirements"
        theme="warm"
        layout="split-reverse"
        chips={[
          { icon: Dumbbell, label: 'Business workflows' },
          { icon: Clock, label: 'Connected systems' },
          { icon: BellRing, label: 'Scalable solutions' },
        ]}
        visual={
          <div className="ff-visual">
            <FlexFlowDashboard />
            <div className="svc-hero__float ff-visual__phone">
              <FlexFlowPhone />
            </div>
          </div>
        }
      />

      <StatementIntro
        label="INTRODUCTION"
        text="CUSTOMIZED SOFTWARE brings the tools and processes your business relies on into a solution built around your workflows, making daily work easier to manage and support as you grow."
      />

      <section className="section ff-bento-section">
        <div className="container">
          <SectionHeading
            eyebrow="FEATURES"
            title="Your Business Tools, *Connected*"
          />
          <div className="ff-bento" data-stagger="0.1">
            {bento.map(({ icon: Icon, title, text, size, visual }) => (
              <article className={`ff-card ff-card--${size}`} key={title}>
                <span className={`icon-badge ${size === 'accent' ? 'icon-badge--light' : ''}`}>
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="h3">{title}</h3>
                <p>{text}</p>
                {visual && <div className="ff-card__visual">{visual}</div>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark ff-why">
        <div className="bg-grid" aria-hidden="true" />
        <span className="orb orb--warm ff-why__orb" aria-hidden="true" data-parallax="0.3" />
        <div className="container split z-1">
          <div>
            <SectionHeading
              eyebrow="WHY CUSTOMIZED SOFTWARE"
              title="Spend Less Time on Routine Work. More Time *Growing.*"
              description="When software fits your processes, teams can spend less time juggling disconnected tools and more time focused on customers and growth."
            />
            <CheckList
              className="checklist--dark"
              items={[
                'Tools shaped around your workflows',
                'Connected systems and information',
                'Routine processes streamlined',
                'A flexible foundation for growth',
              ]}
            />
          </div>
          <div className="ff-why__stack" data-anim="slide-left">
            <div className="ff-stat">
              <Rocket aria-hidden="true" />
              <span>
                <small>Built for</small>
                <strong>Your business and its workflows</strong>
              </span>
            </div>
            <div className="ff-stat">
              <Sparkles aria-hidden="true" />
              <span>
                <small>Powered by</small>
                <strong>Connected business systems</strong>
              </span>
            </div>
            <div className="ff-stat">
              <CalendarCheck aria-hidden="true" />
              <span>
                <small>Simplifies</small>
                <strong>Processes, teams &amp; operations</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="CUSTOMIZED SOFTWARE"
        title="Ready for Software That Fits Your *Business?*"
        description="Tell us about your workflows and goals. We’ll help shape a software solution around your business."
        button="Discuss Your Requirements"
      />
    </Page>
  )
}
