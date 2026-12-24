import "./style.css";
import "./business.css";
import { SocialLinks, HoursMap } from "./business-sections";
import { Header, Motion } from "./ui";
import { Logo } from "./icons";
import { base, address, brand, email, tel, phone, services, url } from "./data";
export const metadata = {
  metadataBase: new URL(base),
  icons: { icon: "/mark.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    name: brand,
    legalName: brand + " Pty Ltd",
    url: base + "/",
    image: base + "/img/house.webp",
    telephone: "+61478864885",
    email,
    taxID: "66659325952",
    address: {
      "@type": "PostalAddress",
      streetAddress: "127 Bernard Heinze Avenue",
      addressLocality: "Moncrieff",
      addressRegion: "ACT",
      postalCode: "2914",
      addressCountry: "AU",
    },
    areaServed: "Canberra and surrounds",
  };
  return (
    <html lang="en-AU">
      <body suppressHydrationWarning>
        {/* Browser extensions can add attributes to the body before React hydrates. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Motion />
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Logo />
                <p>
                  {brand} Pty Ltd
                  <br />
                  {address}
                </p>
                <a href={phone}>{tel}</a>
                <a href={"mailto:" + email}>{email}</a>
                <SocialLinks />
              </div>
              <div>
                <h3>Painting services</h3>
                {services.map((s) => (
                  <a key={s[0]} href={url(s)}>
                    {s[0]} painting
                  </a>
                ))}
              </div>
              <div>
                <h3>Explore</h3>
                <a href="/inspiration/">Inspiration</a>
                <a href="/areas/">Service areas</a>
                <a href="/about/">About us</a>
                <a href="/#reviews">Reviews</a>
                <a href="/#why-choose-us">Why choose us</a>
                <a href="/contact/">Contact</a>
              </div>
              <div>
                <h3>Planning a repaint?</h3>
                <p>
                  Tell us your suburb, the surfaces and your preferred timing.
                </p>
                <a className="btn gold" href="/contact/">
                  Get a quote
                </a>
              </div>
            </div>
            <HoursMap />
            <div className="credit">
              <span>
                © {new Date().getFullYear()} {brand} Pty Ltd
              </span>
              <span>ABN 66 659 325 952</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
