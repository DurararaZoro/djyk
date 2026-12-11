import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  Menu,
  Phone,
  Plus,
  X,
  Disc3,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { artist, events, genres, navigation, venues } from "@/lib/artist-content";
import { gallery, media } from "@/lib/artist-media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DJ MANAL — Beyond the Beat | Open Format DJ" },
      {
        name: "description",
        content:
          "Explore DJ MANAL’s world of open-format sound. Bollywood, house, techno and beyond, for club nights, weddings and unforgettable events.",
      },
      { property: "og:title", content: "DJ MANAL — Beyond the Beat" },
      {
        property: "og:description",
        content:
          "One artist. Endless sounds. Discover the experience and book DJ MANAL for your next event.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span className="label-dot" />
      {number} / {children}
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeGenre, setActiveGenre] = useState("Bollywood");
  const [activeEvent, setActiveEvent] = useState(0);
  const [activeVenue, setActiveVenue] = useState(0);
  const [imageIndex, setImageIndex] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const selectedImage = imageIndex === null ? undefined : gallery[imageIndex];
  const selectedEvent = events[activeEvent];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function changeImage(direction: number) {
    setImageIndex((current) =>
      current === null ? 0 : (current + direction + gallery.length) % gallery.length,
    );
  }

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="DJ MANAL home">
          DJ MANAL<span className="brand-dot">.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Button variant="booking" asChild className="header-booking">
            <a href="#contact">
              Booking <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="tool"
            size="icon"
            className="mobile-menu-trigger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </Button>
        </div>
      </header>

      <section id="home" className="hero">
        <img
          className="hero-image"
          src={media.performance}
          alt="Concept concert image of an anonymous DJ facing an orange-lit crowd; not DJ MANAL"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>
            <span className="label-dot" /> OPEN FORMAT DJ
          </span>
          <span>MUSIC. ENERGY. EXPERIENCE.</span>
        </div>
        <div className="hero-title">
          <h1>
            BEYOND
            <br />
            <span className="beat-line">
              THE BEAT<span className="title-period">.</span>
            </span>
          </h1>
          <span className="hero-title-side">NO BOUNDARIES. JUST SOUND.</span>
        </div>
        <div className="hero-bottom">
          <div className="hero-description">
            <span className="hero-artist">DJ MANAL — OPEN FORMAT DJ.</span>
            <p>
              Creating unforgettable musical experiences
              <br className="desktop-break" /> through rhythm, energy, and sound.
            </p>
          </div>
          <div className="hero-ctas">
            <Button variant="booking" asChild>
              <a href="#about">
                Explore the experience <ArrowUpRight />
              </a>
            </Button>
            <Button variant="editorial" asChild>
              <a href="#contact">
                Book DJ MANAL <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div className="hero-foot">
          <a href="#about">
            <ArrowDown size={14} /> SCROLL TO DISCOVER
          </a>
          <span>CONCEPT VISUAL / NOT AN ARTIST PHOTOGRAPH</span>
          <span>01 — 08</span>
        </div>
      </section>

      <div className="sound-strip" aria-hidden="true">
        <div>
          <span>BOLLYWOOD</span>
          <Plus />
          <span>HOUSE</span>
          <Plus />
          <span>HIP-HOP</span>
          <Plus />
          <span>TECHNO</span>
          <Plus />
          <span>PUNJABI</span>
          <Plus />
          <span>EDM</span>
          <Plus />
          <span>RETRO</span>
          <Plus />
        </div>
      </div>

      <section id="about" className="section about-section">
        <SectionLabel number="02">THE ARTIST</SectionLabel>
        <div className="about-grid reveal">
          <div className="about-image-wrap">
            <img
              src={media.decks}
              alt="Concept photograph of hands mixing on DJ decks"
              loading="lazy"
            />
            <span className="photo-caption">IN THE MIX / CONCEPT IMAGE</span>
            <div className="image-corner">
              M<span>↗</span>
            </div>
          </div>
          <div className="about-copy">
            <h2>
              THE ARTIST
              <br />
              BEHIND
              <br />
              <span className="text-primary">THE SOUND.</span>
            </h2>
            <p className="lead-copy">Different sounds. One unmistakable energy.</p>
            <p>
              DJ MANAL brings an open-format approach to every room — connecting genres, reading the
              crowd, and finding the rhythm that brings everyone together.
            </p>
            <p>
              From Bollywood anthems to underground electronic sounds, every set moves with the
              moment. No boundaries. No single lane. Just a connection between music and people.
            </p>
            <a className="text-link" href="#genres">
              DISCOVER THE SOUND <ArrowUpRight size={17} />
            </a>
            <div className="about-signature">
              DJ MANAL<span>OPEN FORMAT. FULL ENERGY.</span>
              <Disc3 />
            </div>
          </div>
        </div>
      </section>

      <section id="genres" className="section genres-section">
        <div className="section-top">
          <SectionLabel number="03">THE SOUND</SectionLabel>
          <span className="small-note">NO SINGLE GENRE. NO LIMITS.</span>
        </div>
        <h2 className="reveal">
          ONE ARTIST.
          <br />
          <span className="text-primary">ENDLESS SOUNDS.</span>
        </h2>
        <div className="genre-stage reveal">
          <div className="genre-list">
            {genres.map((genre, index) => (
              <Button
                variant="tool"
                key={genre}
                className={`genre-item ${activeGenre === genre ? "selected" : ""}`}
                onMouseEnter={() => setActiveGenre(genre)}
                onFocus={() => setActiveGenre(genre)}
                onClick={() => setActiveGenre(genre)}
                aria-pressed={activeGenre === genre}
              >
                <sup>{String(index + 1).padStart(2, "0")}</sup>
                {genre}
                <ArrowUpRight />
              </Button>
            ))}
          </div>
          <div className="genre-visual" aria-hidden="true">
            <div className="record">
              <div className="record-label">
                <Disc3 />
                <span>DJ MANAL</span>
                <strong>{activeGenre}</strong>
                <small>OPEN FORMAT SELECTS</small>
              </div>
            </div>
            <span className="record-caption">THE SOUND HAS NO BORDERS.</span>
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <SectionLabel number="04">VENUE EXPERIENCE</SectionLabel>
        <div className="experience-heading reveal">
          <h2>
            THE PLACES.
            <br />
            THE ENERGY.
            <br />
            <span className="text-primary">THE MEMORIES.</span>
          </h2>
          <p>
            Different rooms.
            <br />
            The same love for the music.
          </p>
        </div>
        <div className="venue-grid reveal">
          <div className="venue-image">
            <img
              src={activeVenue % 2 === 0 ? media.crowd : media.performance}
              alt="Nightlife concept image, not a photograph of the listed venue"
              loading="lazy"
            />
            <span className="photo-caption">NIGHTLIFE CONCEPT / NOT VENUE PHOTOGRAPHY</span>
            <span className="venue-image-title">{venues[activeVenue]?.name}</span>
          </div>
          <div className="venue-list">
            {venues.map((venue, index) => (
              <Button
                key={`${venue.name}-${venue.location}`}
                variant="tool"
                className={`venue-row ${activeVenue === index ? "selected" : ""}`}
                onMouseEnter={() => setActiveVenue(index)}
                onFocus={() => setActiveVenue(index)}
                onClick={() => setActiveVenue(index)}
                aria-pressed={activeVenue === index}
              >
                <span className="venue-number">0{index + 1}</span>
                <span className="venue-name">
                  {venue.name}
                  <small>{venue.location}</small>
                </span>
                <ArrowUpRight />
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="section events-section">
        <SectionLabel number="05">MADE FOR THE MOMENT</SectionLabel>
        <h2 className="reveal">
          EVERY CROWD
          <br />
          HAS A <span className="text-primary">RHYTHM.</span>
        </h2>
        <div className="event-grid reveal">
          <div className="event-list">
            {events.map((event, index) => (
              <div
                className={`event-item ${activeEvent === index ? "selected" : ""}`}
                key={event.name}
              >
                <Button
                  variant="tool"
                  onClick={() => setActiveEvent(index)}
                  aria-expanded={activeEvent === index}
                  aria-controls={`event-description-${index}`}
                >
                  <span>0{index + 1}</span>
                  <strong>{event.name}</strong>
                  {activeEvent === index ? <X /> : <Plus />}
                </Button>
                {activeEvent === index && (
                  <p id={`event-description-${index}`}>{event.description}</p>
                )}
              </div>
            ))}
          </div>
          <div className="event-feature">
            <img
              src={activeEvent === 3 || activeEvent === 4 ? media.decks : media.crowd}
              alt={`Concept image for ${selectedEvent?.name ?? "events"}, not an actual DJ MANAL performance`}
              loading="lazy"
            />
            <div className="event-feature-content">
              <span>YOUR NIGHT. YOUR SOUND.</span>
              <h3>{selectedEvent?.name}</h3>
              <Button variant="booking" asChild>
                <a href="#contact">
                  Let’s make it happen <ArrowUpRight />
                </a>
              </Button>
            </div>
            <span className="event-image-credit">CONCEPT IMAGE</span>
          </div>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="section-top">
          <SectionLabel number="06">VISUAL EXPERIENCE</SectionLabel>
          <span className="small-note">A GLIMPSE OF THE ENERGY</span>
        </div>
        <h2 className="reveal">
          FEEL THE <span className="text-primary">MOMENT.</span>
        </h2>
        <div className="gallery-grid reveal">
          {gallery.map((image, index) => (
            <Button
              variant="tool"
              className={`gallery-photo gallery-photo-${index}`}
              key={image.title}
              onClick={() => setImageIndex(index)}
              aria-label={`Open ${image.title} image`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span className="gallery-photo-title">
                {image.title}
                <ArrowUpRight />
              </span>
              <span className="gallery-index">0{index + 1}</span>
            </Button>
          ))}
        </div>
        <p className="gallery-credit">
          Concept imagery. Original DJ MANAL photographs coming soon.
        </p>
      </section>

      <section id="contact" className="section contact-section">
        <SectionLabel number="07">LET’S CONNECT</SectionLabel>
        <div className="contact-heading reveal">
          <h2>
            LET’S MAKE
            <br />
            THE NIGHT
            <br />
            <span>UNFORGETTABLE.</span>
          </h2>
          <Button
            variant="tool"
            className="contact-circle"
            onClick={() => setBookingOpen(true)}
            aria-label="Discuss a booking"
          >
            <ArrowUpRight />
          </Button>
        </div>
        <div className="contact-bottom">
          <p>
            Got a date in mind?
            <br />
            Let’s find your sound.
          </p>
          <div className="contact-links">
            {artist.phone ? (
              <a href={`tel:${artist.phone.replace(/\s/g, "")}`}>
                <Phone />
                {artist.phone}
                <ArrowUpRight />
              </a>
            ) : (
              <span>
                <Phone />
                Phone — details coming soon
              </span>
            )}
            {artist.email ? (
              <a href={`mailto:${artist.email}`}>
                <Mail />
                {artist.email}
                <ArrowUpRight />
              </a>
            ) : (
              <span>
                <Mail />
                Gmail — details coming soon
              </span>
            )}
            {artist.instagram ? (
              <a href={artist.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram />
                Instagram
                <ArrowUpRight />
              </a>
            ) : (
              <span>
                <Instagram />
                Instagram — profile coming soon
              </span>
            )}
          </div>
          <Button variant="editorial" onClick={() => setBookingOpen(true)}>
            Book DJ MANAL <ArrowUpRight />
          </Button>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="wordmark footer-wordmark" href="#home">
            DJ MANAL<span className="brand-dot">.</span>
          </a>
          <span>MUSIC. ENERGY. IDENTITY.</span>
          <a className="back-top" href="#home">
            BACK TO TOP <ArrowUp />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getUTCFullYear()} DJ MANAL. ALL RIGHTS RESERVED.</span>
          <nav aria-label="Footer navigation">
            {navigation
              .filter((item) => item.id !== "home")
              .map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            {artist.instagram && (
              <a href={artist.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            )}
          </nav>
          <span>BUILT FOR THE BEAT.</span>
        </div>
      </footer>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="mobile-menu">
          <DialogTitle className="wordmark">
            DJ MANAL<span className="brand-dot">.</span>
          </DialogTitle>
          <DialogDescription className="sr-only">Website navigation</DialogDescription>
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>
                {item.label}
                <ArrowUpRight />
              </a>
            ))}
          </nav>
          <Button variant="booking" asChild>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Booking <ArrowUpRight />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog
        open={imageIndex !== null}
        onOpenChange={(open) => {
          if (!open) setImageIndex(null);
        }}
      >
        <DialogContent
          className="gallery-dialog"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") changeImage(1);
            if (event.key === "ArrowLeft") changeImage(-1);
          }}
        >
          <DialogTitle>{selectedImage?.title}</DialogTitle>
          <DialogDescription>
            Concept imagery — not an actual DJ MANAL performance.
          </DialogDescription>
          {selectedImage && <img src={selectedImage.src} alt={selectedImage.alt} />}
          <div className="gallery-controls">
            <Button
              variant="editorial"
              size="icon"
              onClick={() => changeImage(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </Button>
            <span>
              {(imageIndex ?? 0) + 1} / {gallery.length}
            </span>
            <Button
              variant="editorial"
              size="icon"
              onClick={() => changeImage(1)}
              aria-label="Next image"
            >
              <ChevronRight />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="booking-dialog">
          <SectionLabel number="07">BOOKING</SectionLabel>
          <DialogTitle>
            YOUR NIGHT.
            <br />
            YOUR SOUND.
          </DialogTitle>
          <DialogDescription>
            {artist.email
              ? "Get in touch with your event date, location and format. Let’s make it unforgettable."
              : "Direct booking details are coming soon. Please check back to contact DJ MANAL about your event."}
          </DialogDescription>
          {artist.email && (
            <Button variant="booking" asChild>
              <a
                href={`mailto:${artist.email}?subject=${encodeURIComponent("DJ MANAL booking enquiry")}`}
              >
                Email DJ MANAL <ArrowUpRight />
              </a>
            </Button>
          )}
          {artist.phone && (
            <Button variant="editorial" asChild>
              <a href={`tel:${artist.phone.replace(/\s/g, "")}`}>
                Call for a booking <Phone />
              </a>
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
