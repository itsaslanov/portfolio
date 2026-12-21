"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { usePortfolioData } from "@/app/context/PortfolioDataContext";
import {
  getWorkCategoryLabel,
  normalizeWorkCategory,
} from "@/app/utils/workCategories";
import {
  closeProjectInUrl,
  getProjectTrigger,
  switchProjectInUrl,
  isPlainLeftClick,
  openProjectInUrl,
  useProjectSlug,
} from "@/app/utils/projectUrl";
import { getSiteDomain } from "@/app/utils/linkKinds";
import WorkDetails from "./WorkDetails";
import SectionHeading from "./SectionHeading";
const sectionMotion = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const rowMotion = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: (index) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.58,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const WORK_FILTERS = [
  {
    value: "all",
    labels: {
      en: "All",
      ko: "\uc804\uccb4",
    },
  },
  {
    value: "design",
    labels: {
      en: "Design",
      ko: "\ub514\uc790\uc778",
    },
  },
  {
    value: "development",
    labels: {
      en: "Development",
      ko: "\uac1c\ubc1c",
    },
  },
];

const GROUP_BLURBS = {
  development: {
    en: "Apps, APIs and production-ready builds.",
    ko: "앱, API, 실서비스 수준의 빌드.",
  },
  design: {
    en: "UI, visual systems and Figma work.",
    ko: "UI, 비주얼 시스템, Figma 작업.",
  },
};

function matchesWorkFilter(card, filter) {
  const category = normalizeWorkCategory(card.workCategory);

  if (filter === "design") {
    return category === "design";
  }

  if (filter === "development") {
    return category === "development";
  }

  return true;
}

function parseTechList(usedTech) {
  if (!usedTech) return [];

  // Drop duplicates (case-insensitive) so a tag typed twice shows once.
  const seen = new Set();
  return usedTech
    .split(",")
    .map((tech) => tech.trim())
    .filter((tech) => {
      const key = tech.toLowerCase();
      if (!tech || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function WorkRow({ card, index, locale, openDetails, showType = false }) {
  const category = normalizeWorkCategory(card.workCategory);
  const categoryLabel = getWorkCategoryLabel(category, locale);
  const techList = parseTechList(card.usedTech).slice(0, 3);
  // Grouped under a type heading in the full list, so the row shows only the
  // year (plus the address for live products: "2026 · myspeak.team"). A
  // single-filter view has no heading, so there the type stays in the line.
  const meta = showType ? [categoryLabel, card.year].filter(Boolean).join(" · ") : card.year;
  const domain = getSiteDomain(card.projectPreview);
  // First line of some descriptions is a "Project: Company, Year" header;
  // the meta line already says that, so the card skips it.
  const description = (card.description || "").replace(/^[^\n]*:\s[^\n]*\n/, "").trim();

  // A real link: plain left-click opens the details modal; modified or
  // middle clicks (and no-JS) go straight to the project.
  const handleClick = (event) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    openDetails(card, event.currentTarget);
  };

  return (
    <motion.li
      data-nav-item={card.projectName}
      custom={index}
      variants={rowMotion}
      initial="hidden"
      animate="show"
      className="peer/row border-b border-edge"
    >
      <a
        href={card.projectPreview || "#"}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="group grid gap-5 py-8 outline-none transition-opacity duration-500 group-hover/list:opacity-40 hover:opacity-100! focus-visible:opacity-100! focus-visible:ring-2 focus-visible:ring-line/25 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas md:grid-cols-[220px_minmax(0,1fr)_auto] md:items-center md:gap-10"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-surface-3 ring-1 ring-line/[0.12] transition-shadow duration-500 group-hover:ring-line/[0.24]">
          {card.projectImage && (
            <img
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
              src={card.projectImage}
              alt=""
              loading="lazy"
            />
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[12px] font-medium text-ink-5 tabular-nums">
            {meta}
            {domain && (
              <>
                {meta && " · "}
                <span className="text-ink-4">{domain}</span>
              </>
            )}
          </p>
          <h3 className="mt-2 text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[22px]">
            {card.projectName}
          </h3>
          {description && (
            <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.65] text-ink-4">
              {description}
            </p>
          )}
          {techList.length > 0 && (
            <p className="mt-3 text-[12.5px] text-ink-5">
              {techList.join("  ·  ")}
            </p>
          )}
        </div>

        <span
          aria-hidden="true"
          className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-line/15 text-ink-3 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-canvas md:flex"
        >
          <span className="transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45">
            <ArrowRightIcon />
          </span>
        </span>
        <span className="sr-only">{locale === "ko" ? "자세히 보기" : "Read more"}</span>
      </a>
    </motion.li>
  );
}

function WorkFilterTabs({ locale, counts, activeFilter, panelId, onChange }) {
  const tabRefs = useRef({});

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const handleKeyDown = (event) => {
    const values = WORK_FILTERS.map((filter) => filter.value);
    const current = values.indexOf(activeFilter);
    const nextIndex = {
      ArrowRight: (current + 1) % values.length,
      ArrowLeft: (current - 1 + values.length) % values.length,
      Home: 0,
      End: values.length - 1,
    }[event.key];

    if (nextIndex === undefined) return;

    event.preventDefault();
    const next = values[nextIndex];
    onChange(next);
    tabRefs.current[next]?.focus();
  };

  return (
    // -mb-px lays the tabs over the row's bottom border, so the active
    // underline covers it exactly. Scrolls sideways on narrow screens.
    <div
      role="tablist"
      aria-label={locale === "ko" ? "프로젝트 필터" : "Filter projects"}
      onKeyDown={handleKeyDown}
      className="-mb-px flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {WORK_FILTERS.map((filter) => {
        const active = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            ref={(node) => {
              tabRefs.current[filter.value] = node;
            }}
            id={`${panelId}-tab-${filter.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(filter.value)}
            className={`relative shrink-0 whitespace-nowrap rounded-sm pb-3 pt-1 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-line/30 sm:text-sm ${
              active ? "text-ink" : "text-ink-5 hover:text-ink"
            }`}
          >
            {filter.labels[locale] || filter.labels.en}
            <span
              className={`ml-1.5 tabular-nums ${
                active ? "text-ink-4" : "text-ink-6"
              }`}
            >
              {counts[filter.value] || 0}
            </span>
            {active && (
              <motion.span
                layoutId={`${panelId}-tab-underline`}
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-ink"
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function WorkComponent() {
  const { locale } = useLanguage();
  const { data } = usePortfolioData();
  const { work } = data;
  // Unknown slugs match nothing, so no modal opens. Looks in the full list,
  // so a shared link (?project=slug) opens even if the current filter hides it.
  const selectedSlug = useProjectSlug();
  const selectedWork = selectedSlug
    ? work.find((card) => card.slug === selectedSlug) || null
    : null;

  // Keep the exact order saved from the admin panel.
  const filterCounts = {
    all: work.length,
    design: work.filter((card) => normalizeWorkCategory(card.workCategory) === "design").length,
    development: work.filter((card) => normalizeWorkCategory(card.workCategory) === "development").length,
  };
  const [activeFilter, setActiveFilter] = useState("all");
  const panelId = useId();
  const filteredWork = work.filter((card) =>
    matchesWorkFilter(card, activeFilter)
  );

  const groupByType = activeFilter === "all";
  const workGroups = groupByType
    ? ["development", "design"]
        .map((value) => ({
          value,
          label: getWorkCategoryLabel(value, locale),
          blurb: GROUP_BLURBS[value][locale === "ko" ? "ko" : "en"],
          items: filteredWork.filter((card) => normalizeWorkCategory(card.workCategory) === value),
        }))
        .filter((group) => group.items.length > 0)
    : [{ value: activeFilter, label: "", items: filteredWork }];

  // "Next project" inside the details sheet: the following project in the
  // list, wrapping round to the first.
  const selectedIndex = selectedWork
    ? work.findIndex((card) => card._id === selectedWork._id)
    : -1;
  const nextWork =
    selectedIndex >= 0 ? work[(selectedIndex + 1) % work.length] : null;

  // The "Read more" link that opened the modal gets focus back on close.
  const openDetails = (card, trigger) => {
    openProjectInUrl(card.slug, trigger);
  };
  // Stable so the modal's open/close effect doesn't re-run on every render.
  const closeDetails = useCallback(() => closeProjectInUrl(), []);

  return (
    <motion.section
      id="work"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
    >
      <motion.div
        className="flex flex-col gap-4 border-b border-edge sm:flex-row sm:items-end sm:justify-between sm:gap-6"
        variants={sectionMotion}
      >
        <div className="sm:pb-3">
          <SectionHeading index="02">
            {locale === "ko" ? "프로젝트" : "Work"}
          </SectionHeading>
        </div>

        <WorkFilterTabs
          locale={locale}
          counts={filterCounts}
          activeFilter={activeFilter}
          panelId={panelId}
          onChange={(value) => {
            setActiveFilter(value);
          }}
        />
      </motion.div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${activeFilter}`}
      >
        {filteredWork.length === 0 ? (
          <p className="px-3.5 py-5 text-sm font-semibold text-ink-5 sm:px-5">
            {locale === "ko" ? "\uc774 \ubdf0\uc5d0 \ud45c\uc2dc\ud560 \uc791\uc5c5\uc774 \uc544\uc9c1 \uc5c6\uc2b5\ub2c8\ub2e4." : "No posts in this view yet."}
          </p>
        ) : (
          // "All" reads as two labelled bodies of work (development first, then
          // design); a single filter is already one group, so it stays a plain
          // list. Each group keeps the order saved in the admin.
          workGroups.map((group) => (
            <section key={group.value} aria-labelledby={groupByType ? `${panelId}-${group.value}` : undefined}>
              {groupByType && (
                <div className="border-b border-edge pb-6 pt-14 sm:pt-20">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3
                      id={`${panelId}-${group.value}`}
                      className="text-[30px] font-semibold leading-none tracking-[-0.025em] text-ink sm:text-[40px]"
                    >
                      {group.label}
                    </h3>
                    <span className="text-[13px] font-medium tabular-nums text-ink-4">
                      {String(group.items.length).padStart(2, "0")}
                      <span className="text-ink-5">{` / ${String(filterCounts.all).padStart(2, "0")}`}</span>
                    </span>
                  </div>
                  <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.6] text-ink-4">
                    {group.blurb}
                  </p>
                </div>
              )}
              <ul className="group/list">
                {group.items.map((card, index) => (
                  <WorkRow
                    key={card._id}
                    card={card}
                    index={index}
                    locale={locale}
                    openDetails={openDetails}
                    showType={!groupByType}
                  />
                ))}
              </ul>
            </section>
          ))
        )}
      </div>

      <AnimatePresence mode="wait">
        {selectedWork && (
          <WorkDetails
            key={selectedWork._id}
            work={selectedWork}
            techList={parseTechList(selectedWork.usedTech)}
            closeModal={closeDetails}
            returnFocusEl={getProjectTrigger()}
            nextWork={nextWork}
            onNext={() => switchProjectInUrl(nextWork?.slug)}
          />
        )}
      </AnimatePresence>

    </motion.section>
  );
}
