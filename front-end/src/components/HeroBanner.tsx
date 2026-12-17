"use client";

import { useId, useState } from "react";
import { withBase } from "../lib/basePath";
import styles from "./HeroBanner.module.css";

/* Hero artwork lives in /public/images. Drop the light-theme photo in as
   hero-athlete-light.jpeg (same portrait ratio as the dark one, 864x1152 works)
   and it is picked up automatically in light mode; see public/images/README.md. */
const DEFAULT_IMAGE_WEBP = withBase("/images/hero-athlete.webp");
const DEFAULT_IMAGE_JPG = withBase("/images/hero-athlete.jpg");
const LIGHT_IMAGE_JPEG = withBase("/images/hero-athlete-light.jpeg");

export interface HeroBannerProps {
  /** Headline tail; `brand` is rendered as the highlighted phrase. */
  title?: string;
  /** Brand name shown in the highlighted part of the headline. */
  brand?: string;
  /** Supporting line under the headline. */
  subtitle?: string;
  /** Athlete photo. Defaults to the optimized PulseFit hero artwork. */
  imageSrc?: string;
  /** Empty by default: the photo is decorative. */
  imageAlt?: string;
  className?: string;
}

function PulseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M0 20h14l4-9 6 24 7-30 6 21 4-6h23"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * HeroBanner — PulseFit welcome banner (Persian, RTL).
 * Adapted from .hallmark/idea/HeroBanner.jsx onto the project's fonts, tokens
 * and static-export base path. Rendered as an h2 because the home screen keeps
 * its own page heading above the banner.
 */
export default function HeroBanner({
  title = "خوش اومدی!",
  brand = "پالس‌فیت",
  subtitle = "قدم بعدی برای نسخه بهتر خودت، همین‌جاست...",
  imageSrc,
  imageAlt = "",
  className,
}: HeroBannerProps) {
  const titleId = useId();
  const isDefaultImage = !imageSrc;
  const resolvedImage = imageSrc ?? DEFAULT_IMAGE_WEBP;
  // The light photo only exists for the default artwork. If the file is not
  // there yet (404), fall back to the dark photo instead of an empty frame.
  const [lightMissing, setLightMissing] = useState(false);
  const hasLightPhoto = isDefaultImage && !lightMissing;

  return (
    <section
      dir="rtl"
      lang="fa"
      aria-labelledby={titleId}
      data-light-photo={hasLightPhoto ? "ready" : "none"}
      className={className ? `${styles.hero} ${className}` : styles.hero}
    >
      <div className={styles.streaks} aria-hidden="true">
        <i />
        <i />
      </div>
      <div className={styles.corner} aria-hidden="true" />

      <div className={styles.photo} aria-hidden={imageAlt ? undefined : true}>
        <picture className={styles.photoDark}>
          {isDefaultImage && <source srcSet={DEFAULT_IMAGE_WEBP} type="image/webp" />}
          <img
            src={isDefaultImage ? DEFAULT_IMAGE_JPG : resolvedImage}
            alt={imageAlt}
            width={864}
            height={1152}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>

        {hasLightPhoto && (
          // Hidden in dark mode; lazy so the browser skips it until light mode shows it.
          <picture className={styles.photoLight}>
            <img
              src={LIGHT_IMAGE_JPEG}
              alt=""
              width={864}
              height={1152}
              loading="lazy"
              decoding="async"
              onError={() => setLightMissing(true)}
            />
          </picture>
        )}
      </div>

      <PulseIcon className={styles.pulse} />

      <div className={styles.copy}>
        <h2 id={titleId} className={styles.title}>
          <span className={styles.brand}>به {brand}</span> <span>{title}</span>
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
    </section>
  );
}

export { HeroBanner };
