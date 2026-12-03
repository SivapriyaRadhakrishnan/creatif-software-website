
/**
 * Continuously scrolling client logo strip.
 */

const CLIENT_LOGOS = [
  { name: 'Client 1', src: '/images/client-logos/client1.png' },
  { name: 'Client 2', src: '/images/client-logos/client2.png' },
  { name: 'Client 3', src: '/images/client-logos/client3.png' },
  { name: 'Client 4', src: '/images/client-logos/client4.png' },
  { name: 'Client 5', src: '/images/client-logos/client5.png' },
]

export default function LogoMarquee({
  logos = CLIENT_LOGOS,
  reverse = false,
}) {
  const renderTrack = (hidden) => (
    <ul
      className="marquee__track"
      aria-hidden={hidden ? 'true' : undefined}
    >
      {logos.map((logo) => (
        <li key={logo.name} className="logo-slot">
          <img
            src={logo.src}
            alt={hidden ? '' : logo.name}
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="logo-marquee">
      <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  )
}
