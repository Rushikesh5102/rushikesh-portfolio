import "./BlendedMap.css";
import { FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

export default function BlendedMap() {
  return (
    <section className="blended-map-section" aria-label="Location map — Pune, Maharashtra, India">
      <div className="blended-map-wrapper">
        <iframe
          title="Pune, Maharashtra, India"
          src="https://www.openstreetmap.org/export/embed.html?bbox=73.7390%2C18.4350%2C73.9860%2C18.6100&layer=mapnik&marker=18.5204%2C73.8567"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="blended-map-frame"
        />

        {/* Soft radial & vertical vignette so the map dissolves seamlessly into the page */}
        <div className="blended-map-vignette" aria-hidden="true" />

        {/* Subtle royal location seal overlay */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Pune,+Maharashtra,+India"
          target="_blank"
          rel="noopener noreferrer"
          className="blended-map-badge"
        >
          <span className="map-badge-dot" aria-hidden="true" />
          <FaMapMarkerAlt className="map-badge-pin" />
          <span className="map-badge-text">
            <strong>Pune, Maharashtra, India</strong>
            <small>18.5204° N, 73.8567° E</small>
          </span>
          <FaExternalLinkAlt className="map-badge-ext" />
        </a>
      </div>
    </section>
  );
}
