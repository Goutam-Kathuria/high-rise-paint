export { Reviews } from "./reviews";
import {
  about,
  reasons,
  hours,
  socials,
} from "./business";
import { address } from "./data";
import { I } from "./icons";

export function WhyChoose() {
  return (
    <section className="reasons" id="why-choose-us" aria-labelledby="why-title">
      <div className="wrap block reason-grid">
        <div className="detail-image" data-in>
          <img
            loading="lazy"
            src="/img/detail.webp"
            alt="A brush laying a fresh coat of navy paint on a panelled front door"
          />
        </div>
        <div data-in>
          <div className="eye">Why choose us</div>
          <h2 id="why-title">The details we take care of</h2>
          <ul>
            {reasons.map((r) => (
              <li key={r.title}>
                <span>
                  <I n={r.icon} z={25} />
                </span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.copy}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="link" href="/contact/">
            Discuss your project
          </a>
        </div>
      </div>
    </section>
  );
}
export function Story() {
  return (
    <section className="wrap block story">
      <div data-in>
        <div className="eye">Our team</div>
        <h2>{about.title}</h2>
        <p>{about.intro}</p>
        <a href="/services/" className="link">
          Explore our services
        </a>
      </div>
      <div data-in>
        {about.story.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </section>
  );
}
export function SocialLinks() {
  return (
    <div className="networks">
      {socials.map(({ name, href }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
            fill="currentColor"
          >
            {name === "Instagram" ? (
              <>
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4.3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="17.5" cy="6.7" r="1.2" />
              </>
            ) : name === "Facebook" ? (
              <path d="M14 22v-9h3l.5-3.5H14V7.1c0-1.2.3-2 2-2h1.8V2.2A20 20 0 0 0 15 2c-3.2 0-5 1.9-5 5.1v2.4H7V13h3v9Z" />
            ) : (
              <path d="M3 8h4v13H3zM5 2a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 1 0 5 2M10 8h3.8v1.8C15 8.2 16 7.7 17.6 7.7c3.5 0 4.4 2.1 4.4 5.7V21h-4v-7c0-1.8-.4-2.9-1.9-2.9-1.6 0-2.1 1.1-2.1 2.9v7h-4z" />
            )}
          </svg>
        </a>
      ))}
    </div>
  );
}
const query = encodeURIComponent(address + ", Australia");
export function HoursMap() {
  return (
    <section className="visit" aria-label="Hours and location">
      <div className="business-hours">
        <h3>
          <I n="clock" />
          Opening hours
        </h3>
        <dl>
          {hours.map(([days, time]) => (
            <div key={days}>
              <dt>{days}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mapbox">
        <iframe
          title="Map of High Rise Painting Group in Moncrieff, ACT"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          src={"https://www.google.com/maps?q=" + query + "&z=15&output=embed"}
        />
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={"https://www.google.com/maps/search/?api=1&query=" + query}
        >
          <I n="pin" z={19} />
          <span>{address}</span>
          <strong>Open in Google Maps</strong>
        </a>
      </div>
    </section>
  );
}
