import { site } from "../../data/site";
import { Icon } from "../ui/Icon";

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
      <Icon name="whatsapp" />
    </a>
  );
}
