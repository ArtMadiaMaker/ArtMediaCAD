import { guideHref, type GuideChapter } from "@/lib/guideLinks";
import { LANGUAGE_INFO, type Language, type MessageKey } from "@/lib/i18n";

type Translate = (key: MessageKey) => string;

const STEPS = [
  ["welcome.step1Title", "welcome.step1Body"],
  ["welcome.step2Title", "welcome.step2Body"],
  ["welcome.step3Title", "welcome.step3Body"],
  ["welcome.step4Title", "welcome.step4Body"],
] as const satisfies ReadonlyArray<readonly [MessageKey, MessageKey]>;

/** A bookmark by a member of the community that turns a Tinkercad design into a .lyl file; not part of layerling. */
export const TINKERCAD_IMPORTER_URL = "https://taylormadearmy.github.io/tinkercad-layerling-importer/";

/**
 * A chapter next to a language's guide overview ("/guide/index.html"). This text is also written out for every
 * language at build time, with nothing but the translations at hand, so the language is found by its overview's
 * folder; an overview of no known folder gets the English chapter name, which every language's guide has.
 */
function chapterHref(overview: string, chapter: GuideChapter) {
  const language = (Object.keys(LANGUAGE_INFO) as Language[]).find((code) => overview === `/${LANGUAGE_INFO[code].guideDir}/index.html`);
  if (language) return guideHref(language, chapter);
  return overview.replace(/index\.html$/, `${guideHref("en", chapter).split("/").pop()}`);
}

/** The body of the welcome panel on the start page. */
export function WelcomeGuideBody({ tr }: { tr: Translate }) {
  const overview = tr("welcome.guideUrl");
  const hasIntro = overview === "/guide-th/index.html" || overview === "/guide/index.html";
  return (
    <>
      {hasIntro && <p>{tr("welcome.lead")}</p>}
      <ol>
        {STEPS.map(([title, body]) => (
          <li key={title}>
            <strong>{tr(title)}</strong>
            <span>{tr(body)}</span>
          </li>
        ))}
      </ol>
      <div className="cad-guide-links">
        <a className="dashboard-welcome-guide-link" href={overview}>{tr("welcome.guideLink")} →</a>
        <a className="dashboard-welcome-guide-link" href={chapterHref(overview, "features")}>
          {tr("welcome.allFeatures").replace(/layerling/gi, "ArtMediaCAD")} →
        </a>
      </div>
    </>
  );
}
