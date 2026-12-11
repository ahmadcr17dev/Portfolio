import { site } from "../../data/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      className="wa-float"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp" />
    </a>
  );
}
