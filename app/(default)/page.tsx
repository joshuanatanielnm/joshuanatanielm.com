import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { NavLink } from "@/components/navigation/nav-link";
import { PhotoStrip } from "@/components/sections/home/photo-strip";
import { SpotifyNowPlaying } from "@/components/sections/spotify/now-playing";
import {
  getAbout,
  getNow,
  getPhotos,
  getProject,
  getSortedExperience,
} from "@/server/keystatic";
import { customMetadata, defaultMetadata } from "@/site.config";

const FEATURED_PROJECTS = 4;
const STRIP_PHOTOS = 6;

const textLink =
  "text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors duration-150 hover:decoration-brand focus-visible:outline-none focus-visible:decoration-brand";

const sectionAction =
  "group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground";

function paragraphsOf(text: string) {
  return text
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** "Aug 2026 – now", "Oct 2022 – Jul 2023", or one month when both ends match. */
function monthRange(startDate: string, endDate?: string | null) {
  const start = format(new Date(startDate), "MMM yyyy");
  const end = endDate ? format(new Date(endDate), "MMM yyyy") : "now";
  return start === end ? start : `${start} – ${end}`;
}

/** Black or white, whichever reads better on the given hex colour. */
function readableOn(hex: string) {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#111318" : "#ffffff";
}

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function Section({
  id,
  label,
  action,
  children,
}: {
  id: string;
  label: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-enter
      aria-labelledby={`${id}-label`}
      className="scroll-mt-24 border-t border-border py-12"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id={`${id}-label`}
          className="text-[13px] font-medium uppercase tracking-[0.08em] text-muted-foreground"
        >
          {label}
        </h2>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function Page() {
  const [about, experiences, projects, now, photos] = await Promise.all([
    getAbout(),
    getSortedExperience(),
    getProject(),
    getNow(),
    getPhotos(),
  ]);

  // Personal photos for the strip: life and journal shots (not the desk
  // setup), featured ones first, then newest. Cloudinary serves them resized.
  const stripPhotos = photos
    .filter((photo) => photo.entry.imageUrl && photo.entry.category !== "setup")
    .sort(
      (a, b) =>
        Number(b.entry.featured) - Number(a.entry.featured) ||
        (b.entry.takenDate ?? "").localeCompare(a.entry.takenDate ?? "")
    )
    .slice(0, STRIP_PHOTOS)
    .map((photo) => ({
      slug: photo.slug,
      title: photo.entry.title,
      src: photo.entry.imageUrl!.replace(
        "/image/upload/",
        "/image/upload/w_480,q_auto,f_auto/"
      ),
      location: photo.entry.location || undefined,
      year: photo.entry.takenDate?.slice(0, 4),
    }));

  const isOpenToWork = process.env.NEXT_PUBLIC_IS_OPEN_TO_WORK === "true";
  const intro = paragraphsOf(about.homepageTeaser ?? about.professionalSummary);
  const featured = projects.entries
    .filter((project) => project.link.value !== null)
    .slice(0, FEATURED_PROJECTS);

  // Past roles for the "Previously at" sentence. Each company is an inline
  // logo and name that fills with its brand colour on hover; companies
  // without one fall back to the page's own ink.
  const previous = experiences
    .filter((experience) => experience.entry.endDate)
    .map((experience) => {
      const { companyName, companyLogo, jobTitle, startDate, endDate, redirect } =
        experience.entry;
      const brand = experience.entry.brandColor?.trim();
      const hasBrand = Boolean(brand && HEX.test(brand));
      return {
        slug: experience.slug,
        name: companyName,
        logo: companyLogo,
        url: redirect.value?.url,
        hint: `${jobTitle}, ${monthRange(startDate, endDate)}`,
        style: {
          "--chip": hasBrand ? brand : "hsl(var(--foreground))",
          "--chip-fg": hasBrand ? readableOn(brand!) : "hsl(var(--background))",
        } as CSSProperties,
      };
    });

  const nowRows = now
    ? [
        { label: "Building", value: now.building },
        { label: "Reading", value: now.reading },
        { label: "Playing", value: now.playing },
      ].filter((row) => row.value)
    : [];

  return (
    <div className="mx-auto w-full max-w-[760px] px-5 sm:px-6">
      <header className="pb-14 pt-8 sm:pt-14 lg:pt-24">
        {isOpenToWork ? (
          <Link
            href={customMetadata.emailUrl}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-muted py-1 pl-2.5 pr-3 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-brand/60 focus-visible:border-brand focus-visible:outline-none"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
            Open to new opportunities
          </Link>
        ) : null}

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Joshua Manuputty
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Software engineer
          {about.currentCompanyName ? (
            <>
              {", part time at "}
              {about.currentCompanyUrl ? (
                <Link
                  href={about.currentCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLink}
                >
                  {about.currentCompanyName}
                </Link>
              ) : (
                <span className="text-foreground">
                  {about.currentCompanyName}
                </span>
              )}
            </>
          ) : null}
          , based in Surabaya, Indonesia.
        </p>

        <div className="mt-8 space-y-5 text-[17px] leading-[1.7] text-foreground/85">
          {previous.length > 0 ? (
            <p>
              Previously at{" "}
              {previous.map((company, index) => {
                const separator =
                  index === previous.length - 1
                    ? "."
                    : index === previous.length - 2
                    ? " and "
                    : ", ";
                const mentionClass =
                  "-mx-[3px] whitespace-nowrap rounded-[5px] px-[3px] py-0.5 font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors duration-200 hover:bg-[var(--chip)] hover:text-[var(--chip-fg)] hover:decoration-transparent focus-visible:bg-[var(--chip)] focus-visible:text-[var(--chip-fg)] focus-visible:decoration-transparent focus-visible:outline-none";
                const inner = (
                  <>
                    <span className="relative top-[3px] mr-1.5 inline-block h-[18px] w-[18px] overflow-hidden rounded-[4px] bg-[#111318]">
                      {company.logo ? (
                        <Image
                          src={company.logo}
                          alt=""
                          width={18}
                          height={18}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </span>
                    {company.name}
                  </>
                );
                return (
                  <Fragment key={company.slug}>
                    {company.url ? (
                      <Link
                        href={company.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={company.hint}
                        style={company.style}
                        className={mentionClass}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <span
                        title={company.hint}
                        style={company.style}
                        className={mentionClass}
                      >
                        {inner}
                      </span>
                    )}
                    {separator}
                  </Fragment>
                );
              })}
            </p>
          ) : null}
          {intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <NavLink href="/about" className={textLink}>
            More about me
          </NavLink>
          <NavLink href={customMetadata.resumeUrl} className={textLink}>
            Résumé
          </NavLink>
          <Link href={customMetadata.emailUrl} className={textLink}>
            Email
          </Link>
          <Link
            href={customMetadata.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            Schedule a call
          </Link>
        </p>
      </header>

      <Section
        id="experience"
        label="Experience"
        action={
          <NavLink href={customMetadata.resumeUrl} className={sectionAction}>
            Full résumé
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </NavLink>
        }
      >
        <ul className="-my-2">
          {experiences.map((experience) => {
            const {
              companyName,
              companyLogo,
              jobTitle,
              startDate,
              endDate,
              redirect,
            } = experience.entry;
            const url = redirect.value?.url;
            const company = url ? (
              <Link
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-brand focus-visible:outline-none focus-visible:decoration-brand"
              >
                {companyName}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{companyName}</span>
            );

            return (
              <li key={experience.slug} className="flex gap-3 py-2">
                <span className="mt-0.5 h-5 w-5 shrink-0 overflow-hidden rounded-[4px] bg-[#111318]">
                  {companyLogo ? (
                    <Image
                      src={companyLogo}
                      alt=""
                      width={20}
                      height={20}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="min-w-0">
                    {company}
                    <span className="text-muted-foreground"> · {jobTitle}</span>
                  </p>
                  <p className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    {monthRange(startDate, endDate)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="work"
        label="Selected work"
        action={
          <NavLink href="/projects" className={sectionAction}>
            All projects
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </NavLink>
        }
      >
        <ul className="flex flex-col gap-8 sm:gap-6">
          {featured.map((project) => {
            const url = project.link.value?.href ?? "";
            return (
              <li key={project.name}>
                <Link
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3 focus-visible:outline-none sm:flex-row sm:items-start sm:gap-5"
                >
                  <span className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-border bg-muted transition-colors duration-150 group-hover:border-foreground/25 group-focus-visible:border-brand sm:w-44">
                    {project.previewUrl ? (
                      <Image
                        src={project.previewUrl}
                        alt={`${project.name} screenshot`}
                        fill
                        sizes="(min-width: 640px) 176px, 100vw"
                        className="object-cover object-top"
                      />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1 sm:pt-1">
                    <span className="block font-medium text-foreground underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-brand group-focus-visible:decoration-brand">
                      {project.name}
                    </span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">
                      {project.subtitle}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-150 group-hover:text-foreground">
                      {hostOf(url)}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {stripPhotos.length > 0 ? (
        <Section
          id="off-the-clock"
          label="Off the clock"
          action={
            <NavLink href="/photos" className={sectionAction}>
              All photos
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </NavLink>
          }
        >
          <PhotoStrip photos={stripPhotos} />
        </Section>
      ) : null}

      {now ? (
        <Section id="now" label="Now">
          <dl className="grid grid-cols-1 gap-y-3 sm:grid-cols-[7rem_1fr] sm:gap-x-6">
            {nowRows.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-sm text-muted-foreground sm:pt-px">
                  {row.label}
                </dt>
                <dd className="-mt-2 text-foreground sm:mt-0">{row.value}</dd>
              </div>
            ))}
            <div className="contents">
              <dt className="text-sm text-muted-foreground sm:pt-px">
                Listening
              </dt>
              <dd className="-mt-2 text-foreground sm:mt-0">
                <SpotifyNowPlaying fallbackText={now.listening || undefined} />
              </dd>
            </div>
          </dl>
        </Section>
      ) : null}

      <Section id="contact" label="Contact">
        <p className="max-w-[30rem] text-balance text-2xl font-medium leading-snug tracking-tight text-foreground">
          Got something to build? I&apos;m open to product work,
          frontend-heavy roles, or Web3.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Email me at{" "}
          <Link href={customMetadata.emailUrl} className={textLink}>
            {defaultMetadata.email}
          </Link>{" "}
          or{" "}
          <Link
            href={customMetadata.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            book a call
          </Link>
          . I&apos;m also on{" "}
          <Link
            href={customMetadata.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            GitHub
          </Link>
          ,{" "}
          <Link
            href={customMetadata.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            X
          </Link>{" "}
          and{" "}
          <Link
            href={customMetadata.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            LinkedIn
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
