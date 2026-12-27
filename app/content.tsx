import { Reviews, WhyChoose, Story } from "./business-sections";
import { I } from "./icons";
import { Hero, Gallery, Quote } from "./ui";
import {
  services,
  url,
  faq,
  pages,
  base,
  brand,
  phone,
  tel,
  email,
  address,
  ideas,
} from "./data";
export function meta(u: string) {
  const p = pages.find((p) => p[0] === u)!,
    title = p[1] + (p[1].includes(brand) ? "" : " | " + brand);
  return {
    title,
    description: p[2],
    alternates: { canonical: base + u },
    openGraph: {
      title,
      description: p[2],
      siteName: brand,
      url: base + u,
      locale: "en_AU",
      type: "website",
      images: [
        base +
          "/img/" +
          (services.find((s) => url(s) === u)?.[1] ||
            "house") +
          ".webp",
      ],
    },
  };
}
function CTA({ kind }: { kind?: string }) {
  return (
    <section className="cta">
      <div className="wrap" data-in>
        <div>
          <h2>What needs painting?</h2>
          <p>Tell us about your space, your location and your plans.</p>
        </div>
        <div className="actions">
          <a
            className="btn"
            href={"/contact/" + (kind ? "?service=" + kind : "")}
          >
            Request a quote
          </a>
          <a className="call" href={phone}>
            <I n="phone" z={19} />
            {tel}
          </a>
        </div>
      </div>
    </section>
  );
}
function FAQ() {
  return (
    <section className="wrap block faq" data-in>
      <div>
        <div className="eye">Before you book</div>
        <h2>Painting questions</h2>
        <p>Have a specific surface or timeline in mind?</p>
        <a className="link" href="/contact/">
          Talk to the team
        </a>
      </div>
      <div>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <I n="plus" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function Cards({ home = false }: { home?: boolean }) {
  return (
    <section className="wrap block">
      {home && (
        <div className="heading" data-in>
          <div>
            <div className="eye">Our services</div>
            <h2>What we paint</h2>
          </div>
          <a className="link" href="/services/">
            View all services
          </a>
        </div>
      )}
      <div className={"grid " + (home ? "four" : "")}>
        {services.slice(0, home ? 4 : 7).map((s) => (
          <a key={s[0]} href={url(s)} data-in>
            <div className="media">
              <img loading="lazy" src={"/img/" + s[1] + ".webp"} alt="" />
              <span><I n={s[1]} z={26} /></span>
            </div>
            <h3>{s[0] === "Epoxy Flooring" ? s[0] : s[0] + " painting"}</h3>
            <p>{s[2]}</p>
            <span className="link">Explore service</span>
          </a>
        ))}
      </div>
    </section>
  );
}
const steps = [
  [
    "Walk the space",
    "Point out the surfaces you want painted and the details you want to keep. We can discuss access, repairs, timing and the look you have in mind.",
  ],
  [
    "Prepare the surface",
    "A smooth wall starts with what’s underneath. The existing finish determines where cleaning, filling, sanding and priming are needed.",
  ],
  [
    "Bring in the colour",
    "Check the shade in the room’s own light. Cut-in edges define the lines around windows and trim, then the larger surfaces take their coats.",
  ],
  [
    "Check the finish",
    "Look along the walls as well as straight at them. Edges, corners and the areas around fittings are worth checking together before handover.",
  ],
];
function Process() {
  return (
    <section className="process">
      <div className="wrap scene">
        <div className="stick">
          <div className="eye">Our approach</div>
          <h2>How a room changes</h2>
          <div className="room">
            <img
              loading="lazy"
              src="/img/room.webp"
              alt="Living room wall changing from neutral to blue as you scroll"
            />
            <div className="wall" />
            <i />
          </div>
        </div>
        <div className="steps">
          {steps.map(([t, p]) => (
            <article key={t}>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Local() {
  return (
    <section className="tint">
      <div className="wrap block split">
        <div className="media" data-in>
          <img
            loading="lazy"
            src="/img/painter.webp"
            alt="Painter using a roller on a navy wall"
          />
        </div>
        <div data-in>
          <div className="eye">Based in Moncrieff, ACT</div>
          <h2>Canberra-based painting services</h2>
          <p>
            High Rise Painting Group works on homes, shopfronts, workplaces and
            larger sites. We start with the surface in front of us, from a
            scuffed hallway to exposed steel.
          </p>
          <p>
            Planning a project? Send us your location and a few
            details so we can discuss access and timing.
          </p>
          <div className="actions">
            <a href="/areas/" className="btn">
              Service areas
            </a>
            <a href="/about/" className="link">
              About us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <div className="rail">
        <div className="wrap">
          {services.slice(0, 4).map((s) => (
            <a href={url(s)} key={s[0]}>
              <I n={s[1]} z={32} />
              {s[0]}
            </a>
          ))}
        </div>
      </div>
      <Cards home />
      <section className="wrap block">
        <div className="heading" data-in>
          <div>
            <div className="eye">Colour inspiration</div>
            <h2>Ideas for your space</h2>
          </div>
          <a href="/inspiration/" className="link">
            Explore the gallery
          </a>
        </div>
        <div className="look">
          {[ideas[3], ideas[1], ideas[2]].map((g) => (
            <a href={"/inspiration/?type=" + g[1]} key={g[2]} data-in>
              <img loading="lazy" src={"/img/" + g[2] + ".webp"} alt="" />
              <div>
                <i style={{ background: g[4] }} />
                {g[0]}
              </div>
            </a>
          ))}
        </div>
      </section>
      <Process />
      <WhyChoose />
      <Reviews />
      <Local />
      <FAQ />
      <CTA />
    </>
  );
}
export function Content({ u }: { u: string }) {
  const s = services.find((x) => url(x) === u),
    p = pages.find((x) => x[0] === u)!,
    img =
      s?.[1] ||
      (u === "/about/" ? "painter" : u === "/areas/" ? "modern" : "");
  const head = (
    <section className={"lead " + (img ? "pic" : "")}>
      <div className="wrap">
        <div>
          <div className="eye">
            <a href="/">Home</a>
            <i />
            {s ? "Painting services" : brand}
          </div>
          <h1>{p[1]}</h1>
          <p>{s?.[3] || p[2]}</p>
        </div>
      </div>
      {img && <img src={"/img/" + img + ".webp"} alt="" />}
    </section>
  );
  if (s)
    return (
      <>
        {head}
        <section className="wrap block">
          <div className="heading">
            <h2>Planning the work</h2>
            <a href="/services/" className="link">
              All services
            </a>
          </div>
          <div className="grid details">
            {[
              [s[4], s[5]],
              [s[6], s[7]],
              ["What to send us", s[8]],
            ].map(([t, v]) => (
              <article key={t} data-in>
                <h3>{t}</h3>
                <p>{v}</p>
              </article>
            ))}
          </div>
        </section>
        <CTA kind={s[0]} />
        <div className="wrap related">
          <h3>Related services</h3>
          {services
            .filter((x) => x !== s)
            .map((x) => (
              <a className="link" key={x[0]} href={url(x)}>
                {x[0]}
              </a>
            ))}
        </div>
        <FAQ />
      </>
    );
  switch (u) {
    case "/services/":
      return (
        <>
          {head}
          <Cards />
          <Process />
          <FAQ />
          <CTA />
        </>
      );
    case "/inspiration/":
      return (
        <>
          {head}
          <section className="wrap block">
            <Gallery />
          </section>
          <CTA />
        </>
      );
    case "/about/":
      return (
        <>
          {head}
          <Story />
          <WhyChoose />
          <Process />
          <Reviews />
          <CTA />
        </>
      );
    case "/areas/":
      return (
        <>
          {head}
          <section className="wrap block split">
            <div>
              <div className="eye">Our base</div>
              <h2>Moncrieff, ACT</h2>
              <p>{address}</p>
              <a
                className="link"
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(address)
                }
              >
                View on Google Maps
              </a>
            </div>
            <div>
              <h3>Is your project within reach?</h3>
              <p>
                Send your location and postcode, the type of property and whether
                you need interior or exterior work. For sites beyond our regular service area,
                include the nearest town so we can check travel and
                availability.
              </p>
              <a href="/contact/" className="btn">
                Check your location
              </a>
            </div>
          </section>
          <Local />
          <CTA />
        </>
      );
    case "/contact/":
      return (
        <section className="contact">
          <div className="wrap block split">
            <div>
              <div className="eye">Contact High Rise</div>
              <h1>Let’s talk paint.</h1>
              <p>
                Planning a repaint or pricing a larger project? Call us, send a
                WhatsApp message or email your project details.
              </p>
              <div className="contacts">
                <a href={phone}>
                  <I n="phone" />
                  {tel}
                </a>
                <a href={"mailto:" + email}>
                  <I n="mail" />
                  {email}
                </a>
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(address)
                  }
                >
                  <I n="pin" />
                  {address}
                </a>
              </div>
              <img
                src="/img/painter.webp"
                alt="Painter rolling blue paint onto a wall"
              />
            </div>
            <Quote />
          </div>
        </section>
      );
    default:
      return null;
  }
}
