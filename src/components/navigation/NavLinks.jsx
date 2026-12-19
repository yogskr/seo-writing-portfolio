import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";

import { navData } from "../../data";
import { Icon } from "../icon/Icon";

const MotionSpan = motion.span;

const PILL_TRANSITION = { duration: 0.3, ease: "easeOut" };

/** The highlight behind the current link slides between links of one pillId. */
export function NavLinks({ pillId, pillRadius, listClassName, linkClassName }) {
  const { pathname } = useLocation();

  return (
    <ul className={`isolate ${listClassName}`}>
      {navData.links.map((link) => {
        const isCurrent = pathname === link.url;

        return (
          <li key={link.id}>
            <Link
              to={link.url}
              aria-current={isCurrent ? "page" : undefined}
              className={`relative flex items-center font-medium transition-colors ${linkClassName} ${isCurrent ? "text-ink" : "text-soft hover:text-main"}`}
            >
              {isCurrent && (
                <MotionSpan
                  layoutId={pillId}
                  transition={PILL_TRANSITION}
                  style={{ borderRadius: pillRadius }}
                  className="absolute inset-0 bg-frost"
                />
              )}
              <Icon name={link.icon} className="relative z-10 size-5" />
              <span className="relative z-10">{link.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
