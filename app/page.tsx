import { Animations } from "./animations";
import { ConsentBanner } from "./consent-banner";
import { formats, navLinks, questions, services, site, situations } from "./content";
import { Header } from "./header";
import { NumoLogo } from "./numo-logo";
import { Photo } from "./photo";
import { ServicePhotos } from "./service-photos";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <Photo
            name="hero-wide"
            tall="hero-tall"
            alt="Woman in a long black coat striding through a giant coral diamond-shaped frame"
            sizes="(max-width: 860px) 100vw, max(100vw, min(200vh, 126vw))"
            className="hero__photo"
            priority
          />
          <div className="hero__text">
            <h1 id="hero-title">Product design that gives shape to your idea</h1>
            <p>
              Numo designs websites, apps and SaaS products, from the first conversation to a
              prototype your team can build from.
            </p>
            <a href="#contact" className="btn btn--accent">
              Start a project
            </a>
          </div>
        </section>

        <section className="intro wrap" aria-labelledby="intro-title">
          <h2 id="intro-title" className="statement">
            Numo is an independent product design studio. It works with companies that need to create, evolve or unblock a digital product.
          </h2>
          <div className="intro__text">
            <p>
              Every project starts with the business problem, before any screen is drawn. It ends
              with design your team can carry forward on its own.
            </p>
            <p>
              The designer behind Numo has more than 17 years of experience in interface design and
              is an <abbr title="Nielsen Norman Group">NN/g</abbr> Certified UX Professional.
            </p>
          </div>
        </section>

        <section className="when" id="when" aria-labelledby="when-title">
          <Photo
            name="when"
            alt="View down a concrete spiral staircase to a bearded man sitting beside a coral diamond-shaped frame"
            sizes="(max-width: 860px) 100vw, 46vw"
            className="when__photo"
          />
          <div className="when__text">
            <h2 id="when-title" className="title">
              When to bring Numo in
            </h2>
            <ul className="when__list">
              {situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="services wrap" id="services" aria-labelledby="services-title">
          <div className="services__head">
            <h2 id="services-title" className="title">
              What Numo designs
            </h2>
            <p>
              Six services that cover a digital product from idea to prototype. Hire the one you are
              missing or combine them.
            </p>
          </div>
          <div className="services__body">
            <ServicePhotos images={services.map((s) => s.image)}>
              {services.map((s) => (
                <Photo key={s.image} name={s.image} alt="" sizes="42vw" />
              ))}
            </ServicePhotos>
            <ol className="services__list">
              {services.map((s) => (
                <li key={s.name} className="service" data-service={s.image}>
                  <Photo
                    name={s.image}
                    alt={s.alt}
                    sizes="(max-width: 860px) 100vw, 1px"
                    className="service__photo"
                  />
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <ul className="service__tags">
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="formats" id="formats" aria-labelledby="formats-title">
          <div className="formats__photo">
            <Photo
              name="formats"
              alt="Two people in black steadying a coral diamond-shaped ring taller than they are on a white salt flat while a third looks on"
              sizes="100vw"
            />
          </div>
          <div className="wrap">
            <h2 id="formats-title" className="title">
              Three ways to work together
            </h2>
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Format</th>
                  <th scope="col">Choose it when</th>
                  <th scope="col">How it runs</th>
                  <th scope="col">What you get</th>
                  <th scope="col">Good fit</th>
                </tr>
              </thead>
              <tbody>
                {formats.map((f) => (
                  <tr key={f.name}>
                    <th scope="row">{f.name}</th>
                    <td data-label="Choose it when">{f.when}</td>
                    <td data-label="How it runs">{f.how}</td>
                    <td data-label="What you get">{f.get}</td>
                    <td data-label="Good fit">{f.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="questions wrap" id="questions" aria-labelledby="questions-title">
          <h2 id="questions-title" className="title">
            Questions before you start
          </h2>
          <div className="questions__list">
            {questions.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <Photo
            name="talk"
            alt="Two people seen from above, talking across a coral diamond-shaped frame used as a low table"
            sizes="100vw"
            className="contact__photo"
          />
          <div className="contact__text">
            <h2 id="contact-title">Tell us what is stuck</h2>
            <p>
              You don&rsquo;t need to have everything figured out. You will hear back within one
              business day, and the first conversation is free, with no commitment.
            </p>
            <a href={`mailto:${site.email}`} className="btn btn--accent">
              {site.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <NumoLogo className="footer__logo" accentO />
        <div className="footer__row">
          <nav aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="footer__social">
            <a href="https://www.linkedin.com/company/designwithnumo/">LinkedIn</a>
            <a href="https://instagram.com/designwithnumo">Instagram</a>
          </div>
          <p>&copy; 2026 Numo. Remote, from Campo Grande, Brazil.</p>
        </div>
      </footer>

      <Animations />
      <ConsentBanner />
    </>
  );
}
