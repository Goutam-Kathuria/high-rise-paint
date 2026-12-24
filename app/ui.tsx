"use client";
import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type FormEvent,
} from "react";
import { usePathname } from "next/navigation";
import { services, url, ideas, tel, phone, email } from "./data";
import { I, Logo } from "./icons";
import { quoteDestination } from "./quote-destination";
const nav = [
  ["Home", "/"],
  ["Services", "/services/"],
  ["Inspiration", "/inspiration/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];
export function Header() {
  const path = usePathname(),
    [menu, toggle] = useState(false),
    [sub, expand] = useState(false);
  const leaveTimer = useRef<number | undefined>(undefined);
  const cancelClose = () => window.clearTimeout(leaveTimer.current);
  const desktopPointer = (e: React.PointerEvent) =>
    e.pointerType === "mouse" &&
    window.matchMedia("(min-width:1001px) and (any-hover:hover)").matches;
  useEffect(() => {
    const close = (e: Event) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !(e.target as HTMLElement).closest("header")
      ) {
        toggle(false);
        expand(false);
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      cancelClose();
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, []);
  return (
    <header>
      <div className="wrap top">
        <Logo />
        <nav id="mainnav" className={menu ? "open" : ""} aria-label="Main">
          {nav.map(([n, u]) => (
            <div
              key={u}
              onPointerEnter={(e) => {
                if (!desktopPointer(e)) return;
                cancelClose();
                expand(n === "Services");
              }}
              onPointerLeave={(e) => {
                if (n !== "Services" || !desktopPointer(e)) return;
                cancelClose();
                leaveTimer.current = window.setTimeout(
                  () => expand(false),
                  180,
                );
              }}
              onBlur={(e) => {
                if (
                  n === "Services" &&
                  !e.currentTarget.contains(e.relatedTarget as Node | null)
                )
                  expand(false);
              }}
            >
              <a
                href={u}
                className={
                  path === u || (u !== "/" && path?.startsWith(u))
                    ? "active"
                    : ""
                }
              >
                {n}
              </a>
              {n === "Services" && (
                <>
                  <button
                    aria-expanded={sub}
                    onClick={() => {
                      cancelClose();
                      expand((v) => !v);
                    }}
                    aria-controls={sub ? "painting-services" : undefined}
                    aria-label="Painting services"
                  >
                    <I n="down" z={16} />
                  </button>
                  {sub && (
                    <aside
                      id="painting-services"
                      aria-label="Painting services"
                    >
                      {services.map((s) => (
                        <a href={url(s)} key={s[0]}>
                          <I n={s[1]} />
                          {s[0]} painting
                        </a>
                      ))}
                    </aside>
                  )}
                </>
              )}
            </div>
          ))}
          <a className="mobcall" href={phone}>
            {tel}
          </a>
        </nav>
        <div className="tools">
          <a className="call" href={phone}>
            <I n="phone" z={19} />
            {tel}
          </a>
          <a className="btn" href="/contact/">
            Get a quote
          </a>
          <button
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mainnav"
            className="menubtn"
            onClick={() => {
              expand(false);
              toggle(!menu);
            }}
          >
            <I n={menu ? "close" : "menu"} z={26} />
          </button>
        </div>
      </div>
      <div className="progress" />
    </header>
  );
}
export function Motion() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const root = document.documentElement,
      c = cursor.current!,
      scene = document.querySelector<HTMLElement>(".scene"),
      photo = document.querySelector<HTMLElement>(".photo");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 4% 0px" },
    );
    document.querySelectorAll("[data-in]").forEach((e) => {
      if (e.getBoundingClientRect().top > innerHeight * 0.95) {
        e.classList.add("wait");
        io.observe(e);
      }
    });
    let frame = 0,
      x = -20,
      y = -20,
      t = 0;
    function draw() {
      frame = 0;
      root.style.setProperty(
        "--progress",
        String(scrollY / Math.max(1, root.scrollHeight - innerHeight)),
      );
      if (photo && scrollY < innerHeight * 1.4)
        photo.style.setProperty("--drift", Math.max(0, scrollY * 0.12) + "px");
      if (scene) {
        const b = scene.getBoundingClientRect();
        const v = Math.max(
          0,
          Math.min(
            1,
            (innerHeight * 0.62 - b.top) /
              Math.max(1, b.height - innerHeight * 0.35),
          ),
        );
        scene.style.setProperty("--paint", 100 * v + "%");
        scene
          .querySelectorAll("article")
          .forEach((a, i) =>
            a.classList.toggle("on", Math.min(3, Math.floor(v * 4)) === i),
          );
      }
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    function hide() {
      c.style.opacity = "0";
      root.classList.remove("custom");
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const el = e.target as HTMLElement;
      if (el.closest("input,textarea,select,dialog,iframe")) return hide();
      const hot = el.closest("a,button,summary,label");
      c.style.opacity = "1";
      root.classList.add("custom");
      c.style.setProperty(
        "--fill",
        el.closest("[data-tone]")?.getAttribute("data-tone") ||
          (hot ? "#ff6f46" : "#ffcb36"),
      );
      c.style.transform =
        "translate3d(" +
        (e.clientX - 12) +
        "px," +
        (e.clientY - 5) +
        "px,0) rotate(" +
        (-12 + Math.max(-30, Math.min(30, (e.clientX - x) * 1.8))) +
        "deg) scale(" +
        (hot ? 1.14 : 1) +
        ")";
      if (
        performance.now() - t > 24 &&
        Math.hypot(e.clientX - x, e.clientY - y) > 4 &&
        !hot
      ) {
        const a = document.createElement("i");
        a.className = "trail";
        a.style.left = e.clientX + "px";
        a.style.top = e.clientY + "px";
        document.body.append(a);
        a.onanimationend = () => a.remove();
        t = performance.now();
      }
      x = e.clientX;
      y = e.clientY;
    }
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      hide();
      io.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);
  return (
    <div className="cursor" aria-hidden="true" ref={cursor}>
      <svg width="28" height="34" viewBox="0 0 29 35">
        <path d="M22 6h4v9H13v8" stroke="white" strokeWidth="5" fill="none" />
        <path
          d="M22 6h4v9H13v8"
          stroke="#102f49"
          strokeWidth="2.3"
          fill="none"
        />
        <rect
          x="1"
          y="1"
          width="22"
          height="11"
          rx="3"
          fill="var(--fill)"
          stroke="white"
          strokeWidth="1.6"
        />
        <rect
          x="9"
          y="19"
          width="8"
          height="14"
          rx="3"
          fill="#102f49"
          stroke="white"
          strokeWidth="1.7"
        />
      </svg>
    </div>
  );
}
const colours = [
  ["Deep Harbour", "#102f49"],
  ["Eucalyptus", "#386450"],
  ["Red Earth", "#ac432f"],
  ["Blue Gum", "#3362a0"],
  ["Mulberry", "#703355"],
  ["Golden Wattle", "#ffcb46"],
];
const photos = [
  ["house", "Residential exteriors"],
  ["cafe", "Commercial interiors"],
  ["lounge", "Residential interiors"],
];
export function Hero() {
  const [i, pick] = useState(0),
    [p, show] = useState(0),
    [old, save] = useState(0),
    [paused, setPaused] = useState(false),
    [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) show((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, p]);
  return (
    <section
      className={"hero " + (i === 5 ? "sun" : "")}
      style={
        { "--tone": colours[i][1], "--old": colours[old][1] } as CSSProperties
      }
    >
      <div className="photo">
        {photos.map(([pic, label], k) => (
          <img
            key={pic}
            className={p === k ? "current" : ""}
            alt={label + " inspiration"}
            aria-hidden={p !== k}
            src={"/img/" + pic + ".webp"}
            fetchPriority={k ? "low" : "high"}
          />
        ))}
      </div>
      <div className="wash">
        <i key={i} />
      </div>
      <div className="wrap herowrap">
        <div className="intro">
          <div className="eye">
            <I n="pin" z={18} />
            Canberra &amp; surrounds
          </div>
          <h1>
            <span>Canberra’s</span>{" "}
            <span>
              local{" "}
              <em>
                painters
                <svg
                  viewBox="0 0 300 26"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 16Q115 -5 292 10L274 11L300 15Q176 10 76 18L30 24L39 20L9 25L16 20L1 22Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8 12Q170 -7 282 8M104 19Q215 9 294 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </em>
              <b>.</b>
            </span>
          </h1>
          <p>
            From a single room to an entire building, we paint homes, businesses
            and industrial spaces across the ACT.
          </p>
          <div className="actions">
            <a className="btn gold" href="/contact/">
              <I n="roller" />
              Request a quote
            </a>
            <a className="btn outline" href="/services/">
              Our services
            </a>
          </div>
          <div className="tinter">
            <div
              className="dots"
              role="group"
              aria-label="Change the hero paint colour"
            >
              {colours.map(([n, v], k) => (
                <button
                  key={n}
                  data-tone={v}
                  title={n}
                  aria-label={n}
                  style={{ background: v }}
                  aria-pressed={k === i}
                  onClick={() => {
                    if (i !== k) {
                      save(i);
                      pick(k);
                    }
                  }}
                >
                  {k === i && <I n="check" z={18} />}
                </button>
              ))}
            </div>
            <div className="shade">
              Try a colour<strong aria-live="polite">{colours[i][0]}</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="picker">
        <span key={p} aria-live={paused || reducedMotion ? "polite" : "off"}>
          {photos[p][1]}
        </span>
        <div>
          {photos.map(([pic, n], k) => (
            <button
              key={pic}
              aria-label={"Show " + n}
              title={reducedMotion ? n : p === k ? (paused ? "Resume slideshow" : "Pause slideshow") : "Show " + n}
              onClick={() => {
                if (reducedMotion) show(k);
                else if (p === k) setPaused((value) => !value);
                else { show(k); setPaused(true); }
              }}
              aria-pressed={p === k}
            >
              <img src={"/img/" + pic + ".webp"} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Gallery() {
  const [type, set] = useState("All"),
    [item, view] = useState(ideas[0]),
    d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("type");
    if (t && ideas.some((g) => g[1] === t)) set(t);
  }, []);
  return (
    <>
      <div className="filters">
        {["All", ...new Set(ideas.map((g) => g[1]))].map((t) => (
          <button key={t} aria-pressed={type === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid gallery">
        {ideas
          .filter((g) => type === "All" || g[1] === type)
          .map((g) => (
            <button
              key={g[2]}
              onClick={() => {
                view(g);
                d.current?.showModal();
              }}
            >
              <div className="media">
                <img src={"/img/" + g[2] + ".webp"} alt="" />
                <span>
                  <I n="plus" />
                </span>
              </div>
              <small>{g[1]}</small>
              <strong>{g[0]}</strong>
            </button>
          ))}
      </div>
      <dialog
        ref={d}
        aria-label="Colour scheme"
        onClick={(e) => {
          if (e.target === d.current) d.current?.close();
        }}
      >
        <div>
          <button
            className="x"
            aria-label="Close"
            onClick={() => d.current?.close()}
          >
            <I n="close" />
          </button>
          <img src={"/img/" + item[2] + ".webp"} alt={item[0]} />
          <article>
            <div className="tone">
              <i style={{ background: item[4] }} />
              {item[3]}
            </div>
            <h2>{item[0]}</h2>
            <p>{item[5]}</p>
            <a
              className="link"
              href={"/services/" + item[1].toLowerCase() + "-painting/"}
            >
              Explore {item[1].toLowerCase()} painting
            </a>
          </article>
        </div>
      </dialog>
    </>
  );
}
export function Quote() {
  const [kind, set] = useState("Not sure yet");
  useEffect(() => {
    const q = new URLSearchParams(location.search),
      service = q.get("service");
    if (service && services.some((x) => x[0] === service)) set(service);
  }, []);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const method = button?.value === "email" ? "email" : "whatsapp";
    window.location.assign(quoteDestination(method, phone, email, fields));
  }
  return (
    <form onSubmit={submit}>
      <h2>Request a quote</h2>
      <p>Tell us about your project and send your enquiry via WhatsApp or email.</p>
      <div className="fields">
        {["Name", "Phone", "Email", "Suburb"].map((n, i) => (
          <label key={n}>
            {n}{(i === 1 || i === 2) && <small className="optional"> (optional)</small>}
            <input
              type={["text", "tel", "email", "text"][i]}
              name={n}
              autoComplete={["name", "tel", "email", "address-level2"][i]}
              maxLength={100}
              required={i === 0 || i === 3}
            />
          </label>
        ))}
      </div>
      <label>
        Service
        <span>
          <select name="Service" value={kind} onChange={(e) => set(e.target.value)}>
            {[...services.map((s) => s[0]), "Not sure yet"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <I n="down" />
        </span>
      </label>
      <label>
        What needs painting?
        <textarea name="Project" rows={4} maxLength={850}
          placeholder="Surfaces, approximate size and preferred timing" required />
      </label>
      <div className="quote-actions">
        <button type="submit" name="channel" value="whatsapp" className="btn whatsapp-quote">
          <I n="whatsapp" /> WhatsApp
        </button>
        <button type="submit" name="channel" value="email" className="btn email-quote">
          <I n="mail" /> Email
        </button>
      </div>
    </form>
  );
}
