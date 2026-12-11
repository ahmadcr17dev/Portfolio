import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaBookOpen,
  FaBrain,
  FaCloud,
  FaCode,
  FaDatabase,
  FaFileArrowDown,
  FaGithub,
  FaGraduationCap,
  FaLayerGroup,
  FaLinkedinIn,
  FaMobileScreen,
  FaMoon,
  FaPaperPlane,
  FaSun,
  FaVrCardboard,
  FaWhatsapp,
  FaXmark,
} from "react-icons/fa6";

/**
 * Every icon the site uses, as inline SVG (Font Awesome 6 artwork).
 * Only the icons listed here end up in the bundle.
 */
const icons = {
  "arrow-right": FaArrowRight,
  "book-open": FaBookOpen,
  bars: FaBars,
  brain: FaBrain,
  close: FaXmark,
  cloud: FaCloud,
  code: FaCode,
  database: FaDatabase,
  download: FaFileArrowDown,
  external: FaArrowUpRightFromSquare,
  github: FaGithub,
  "graduation-cap": FaGraduationCap,
  "layer-group": FaLayerGroup,
  linkedin: FaLinkedinIn,
  mobile: FaMobileScreen,
  moon: FaMoon,
  send: FaPaperPlane,
  sun: FaSun,
  vr: FaVrCardboard,
  whatsapp: FaWhatsapp,
};

/**
 * Decorative icon: hidden from screen readers, so the surrounding text or
 * the parent's aria-label must carry the meaning. Sized by font-size (1em).
 */
export function Icon({ name, className = "" }) {
  const Svg = icons[name];
  if (!Svg) {
    if (import.meta.env.DEV) console.warn(`Unknown icon: ${name}`);
    return null;
  }
  return <Svg aria-hidden="true" focusable="false" className={`icon ${className}`.trim()} />;
}
