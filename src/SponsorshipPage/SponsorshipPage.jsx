import sponsorshipPackage from '../assets/documents/UAS-Sponsorship-Package-2026-2027.pdf'
import apscLogo from '../assets/pages/sponsorship/apsc-logo.webp'
import onshapeLogo from '../assets/pages/sponsorship/onshape-colour.svg'
import cubepilotLogo from '../assets/pages/sponsorship/cubepilot.webp'
import atlassianLogo from '../assets/pages/sponsorship/atlassian-blue.svg'
import altiumLogo from '../assets/pages/sponsorship/altium-black.svg'
import walterGageLogo from '../assets/pages/sponsorship/walter-gage.svg'
import coastalDroneLogo from '../assets/pages/sponsorship/coastal-drone.webp'
import caddxLogo from '../assets/pages/sponsorship/caddx-logo.webp'
import actuonixLogo from '../assets/pages/sponsorship/actuonix.webp'
import realsenseLogo from '../assets/pages/sponsorship/realsense.webp'
import tMotorLogo from '../assets/pages/sponsorship/t-motor.webp'
import tattuLogo from '../assets/pages/sponsorship/tattu.webp'
import zaberLogo from '../assets/pages/sponsorship/zaber.webp'
import dockerLogo from '../assets/pages/sponsorship/docker-blue.svg'
import simnetLogo from '../assets/pages/sponsorship/simnet.webp'
import stickerMuleLogo from '../assets/pages/sponsorship/sticker-mule.svg'
import rockWestCompositesLogo from '../assets/pages/sponsorship/rock-west-composites.webp'
import '../styles/info-page.css'
import './SponsorshipPage.css'

const sponsorTiers = [
  {
    id: 'title',
    heading: 'Title Sponsors',
    sponsors: [
      {
        name: 'The University of British Columbia Faculty of Applied Science',
        href: 'https://apsc.ubc.ca',
        logo: apscLogo,
      },
      { name: 'Onshape', href: 'https://onshape.com', logo: onshapeLogo },
    ],
  },
  {
    id: 'gold',
    heading: 'Gold Sponsors',
    sponsors: [
      { name: 'CubePilot', href: 'https://cubepilot.org', logo: cubepilotLogo },
      { name: 'Atlassian', href: 'https://atlassian.com', logo: atlassianLogo },
      { name: 'Altium', href: 'https://altium.com', logo: altiumLogo },
      {
        name: 'Walter H. Gage Memorial Fund',
        href: 'https://vpstudents.ubc.ca/walter-gage',
        logo: walterGageLogo,
      },
      { name: 'Coastal Drone', href: 'https://coastaldrone.co', logo: coastalDroneLogo },
    ],
  },
  {
    id: 'silver',
    heading: 'Silver Sponsors',
    sponsors: [
      { name: 'Caddx', href: 'https://www.caddxfpv.com', logo: caddxLogo },
      { name: 'Zaber', href: 'https://zaber.com', logo: zaberLogo },
    ],
  },
  {
    id: 'bronze',
    heading: 'Bronze Sponsors',
    sponsors: [
      { name: 'Actuonix', href: 'https://www.actuonix.com', logo: actuonixLogo },
      { name: 'RealSense', href: 'https://www.realsenseai.com', logo: realsenseLogo },
      { name: 'T-Motor', href: 'https://uav-en.tmotor.com', logo: tMotorLogo },
      { name: 'Tattu', href: 'https://www.tattuworld.com', logo: tattuLogo },
      { name: 'Docker', href: 'https://docker.com', logo: dockerLogo },
      { name: 'Simnet', href: 'https://simnet.aero', logo: simnetLogo },
    ],
  },
  {
    id: 'contributor',
    heading: 'Contributor',
    sponsors: [
      { name: 'Sticker Mule', href: 'https://stickermule.com', logo: stickerMuleLogo },
      {
        name: 'Rock West Composites',
        href: 'https://rockwestcomposites.com',
        logo: rockWestCompositesLogo,
      },
    ],
  },
]

const SponsorshipPage = () => {
  return (
    <>
      <section className="info-page info-page--sponsorship" aria-labelledby="sponsorship-title">
        <div className="info-page__content">
          <p className="info-page__eyebrow">Partner With Us</p>
          <h1 className="info-page__title" id="sponsorship-title">
            Sponsorship
          </h1>
          <p className="info-page__body">
            Sponsors are a crucial to the success of the team, and we are incredibly grateful for
            everyone who supports us. We are always looking for new sponsors to help us take our
            innovations to new heights. If you are interested in sponsoring us, please contact out
            the details below and contact us at sponsorship@ubcuas.com.
          </p>
        </div>
      </section>

      <section className="sponsorship-details" aria-labelledby="sponsorship-details-title">
        <div className="sponsorship-details__container">
          <h2 className="sponsorship-details__title" id="sponsorship-details-title">
            Why Sponsor Us?
          </h2>
          <span className="sponsorship-details__drone" aria-hidden="true" />
          <p className="sponsorship-details__body">
            We reach thousands of Canadians through our active participation in national and
            international autonomous aircraft competitions. Additionally, we facilitate youth
            outreach events, hold info sessions, and host technical workshops that are open to all
            students. We are always delighted to speak with potential sponsors who will make these
            ventures possible.
          </p>
          <p className="sponsorship-details__body">
            The ongoing expansion of our team and projects allows us to broadcast our sponsors on
            national and international stages. We are proud to positively shape brands through our
            platform at UBC UAS.
          </p>
          <p className="sponsorship-details__body">
            Your support allows students to gain the most from their UBC education by creating
            opportunities to apply their classroom knowledge to the field, creating better engineers
            for the future.
          </p>
          <div className="sponsorship-details__actions">
            <a
              className="sponsorship-details__cta"
              href={sponsorshipPackage}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Sponsorship Package (2026-2027)
            </a>
            <a
              className="sponsorship-details__cta sponsorship-details__cta--secondary"
              href="https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+Uncrewed+Aircraft+Systems+%28UAS%29%20G2333"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donate to UBC UAS
            </a>
          </div>

        </div>
      </section>

      <section className="sponsor-tiers" aria-labelledby="current-sponsors-title">
        <div className="sponsor-tiers__container">
          <h2 className="sponsor-tiers__title" id="current-sponsors-title">
            Current Sponsors
          </h2>

          {sponsorTiers.map(tier => (
            <div
              key={tier.id}
              className="sponsor-tiers__tier"
              aria-labelledby={`${tier.id}-sponsors-heading`}
            >
              <h3 className="sponsor-tiers__tier-title" id={`${tier.id}-sponsors-heading`}>
                {tier.heading}
              </h3>
              <ul className={`sponsor-tiers__logos sponsor-tiers__logos--${tier.id}`}>
                {tier.sponsors.map(sponsor => (
                  <li key={sponsor.name}>
                    <a
                      className="sponsor-tiers__link"
                      href={sponsor.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img className="sponsor-tiers__image" src={sponsor.logo} alt={sponsor.name} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default SponsorshipPage
