import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { FoundationEvent } from "@/lib/events";

export function EventDetail({ event }: { event: FoundationEvent }) {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const image = activeImage === null ? null : event.gallery[activeImage];

  return (
    <main className="event-page">
      <header className="event-nav page-container">
        <Link to="/" hash="events" className="event-back"><ArrowLeft aria-hidden="true" /> Back to events</Link>
        <Link to="/" className="event-brand">F&amp;N Foundation</Link>
        <Button asChild className="event-nav-button"><Link to="/" hash="contact">Get in touch <ArrowRight aria-hidden="true" /></Link></Button>
      </header>
      <article>
        <section className="event-detail-hero">
          <img src={event.coverImage} alt={event.coverAlt} fetchPriority="high" />
          <div className="event-detail-overlay" />
          <div className="page-container event-detail-heading">
            <Link to="/" hash="events" className="event-back event-back--light"><ArrowLeft aria-hidden="true" /> All events</Link>
            <p className="event-detail-kicker">F&amp;N FOUNDATION · COMMUNITY OUTREACH</p>
            <h1 className="font-heading">{event.title}</h1>
            <p className="event-detail-date"><CalendarDays aria-hidden="true" /> {event.dateLabel}</p>
          </div>
        </section>
        <section className="event-detail-content page-container">
          <div className="event-detail-description">
            <p className="eyebrow">The story</p>
            <p>{event.description}</p>
            <Link to="/" hash="get-involved" className="text-link">Be part of the next outreach <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="event-gallery">
            <div className="event-gallery-heading"><div><p className="eyebrow">In pictures</p><h2 className="font-heading">A day shared together.</h2></div><span>{String(event.gallery.length).padStart(2, "0")} PHOTOS</span></div>
            <div className="event-gallery-grid">
              {event.gallery.map((photo, index) => (
                <button key={photo.src} type="button" className={`gallery-item gallery-item--${index}`} onClick={() => setActiveImage(index)} aria-label={`Open photo ${index + 1}: ${photo.alt}`}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <span className="gallery-open" aria-hidden="true"><ArrowRight /></span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </article>
      <footer className="event-detail-footer"><div className="page-container"><Link to="/" className="footer-brand-lockup"><span>F&amp;N Foundation</span></Link><span>Charity begins in the heart.</span><Link to="/" hash="contact">Contact <ArrowRight aria-hidden="true" /></Link></div></footer>
      <Dialog open={image !== null} onOpenChange={(open) => { if (!open) setActiveImage(null); }}>
        <DialogContent className="lightbox-content">
          <DialogTitle className="sr-only">{image?.alt ?? "Event gallery photo"}</DialogTitle>
          <DialogDescription className="sr-only">Photo from {event.title} on {event.dateLabel}.</DialogDescription>
          {image ? <img src={image.src} alt={image.alt} /> : null}
          <Button type="button" variant="ghost" size="icon" className="lightbox-close" aria-label="Close photo" onClick={() => setActiveImage(null)}><X /></Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}