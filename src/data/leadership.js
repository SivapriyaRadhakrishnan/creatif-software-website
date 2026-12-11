/**
 * CEO introduction (About page, before "Meet Our Team").
 *
 * TO COMPLETE:
 * - `name`: the CEO's full name. While it is null, the name line and the
 *   signature are hidden and the section still reads correctly.
 * - `image`: the portrait is a 864x1080 (4:5) WebP cropped from the
 *   supplied photo (public/images/team/ceo.webp, a 1080x1080 PNG, kept
 *   as the original). Set to null to show the branded placeholder instead.
 * - `intro` and `quote` are draft copy. Please confirm or replace them with
 *   the CEO's own words before publishing.
 */
export const ceo = {
  name: null,
  role: 'Founder & Chief Executive Officer',
  image: '/images/team/ceo-portrait.webp',
  intro: [
    'Software Solutions was founded with a clear purpose: to give growing businesses software that is practical, dependable and easy to use. Our founder leads the company with a focus on understanding how businesses really work before building the tools that support them.',
    'That vision shapes everything we build, from CUSTOMIZED CRM SOFTWARE and CUSTOMIZED ERP SOFTWARE to PAYROLL SYSTEM and AI-powered automation, with a long-term commitment to helping every client grow with confidence through technology.',
  ],
  quote:
    'Technology should make running a business simpler, not harder. Our job is to build solutions that our clients can rely on every single day.',
}
