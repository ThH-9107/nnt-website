import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { photos } from "@/data/photography";
import { creativeProductions, type CreativeProduction } from "@/data/creative-productions";
import { StoryFigure } from "./StoryFigure";
import { CreativeRecording } from "./CreativeRecording";
import { CreativePhotoSlideshow } from "./CreativePhotoSlideshow";
import { FromPageToStage } from "./FromPageToStage";
import { creativeSerif } from "@/app/fonts";

function ProductionText({ text }: { text: string }) {
  return <>{text.split(/(Dạ cổ hoài lang)/g).map((part, index) => index % 2 ? <em key={index} lang="vi">{part}</em> : part)}</>;
}

function Production({ production, index, inOverlay }: { production: CreativeProduction; index: number; inOverlay: boolean }) {
  const { previousProduction, teaser, story, reflectionPhoto, fullPerformance } = production;
  const groupRehearsal = production.id === "hoa-chi";
  const [lead = "", ...reflection] = production.paragraphs;
  const bodyParagraphs = teaser ? reflection : production.paragraphs;
  const previousTitleIndex = previousProduction ? lead.indexOf(previousProduction.title) : -1;
  const inlineRecordings = production.recordings?.filter(({ afterParagraph }) => afterParagraph !== undefined && Number.isInteger(afterParagraph) && afterParagraph > 0 && afterParagraph <= production.paragraphs.length) ?? [];
  const trailingRecordings = production.recordings?.filter(recording => !inlineRecordings.includes(recording)) ?? [];
  const photoSizes = "(max-width: 620px) calc(100vw - 34px), (max-width: 900px) 82vw, 42vw";

  return <section className="creative-production" id={production.id} data-status={production.status} aria-labelledby={`${production.id}-title`}>
    <header className="creative-production-heading"><span className="creative-production-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><p className="story-kicker">{production.label}</p><h3 id={`${production.id}-title`} lang={story ? "vi" : undefined}>{production.title}</h3><p className="creative-production-roles">{production.roles}</p></div></header>
    {teaser && <div className="creative-production-body creative-production-feature">
      <div className="creative-production-copy">
        <p className="creative-production-lead">
          {previousProduction && previousTitleIndex >= 0 ? <>
            {lead.slice(0, previousTitleIndex)}
            {inOverlay
              ? <Link className="creative-previous-production" href={`#${previousProduction.id}`} replace lang="vi">{previousProduction.title}</Link>
              : <a className="creative-previous-production" href={`#${previousProduction.id}`} lang="vi">{previousProduction.title}</a>}
            {lead.slice(previousTitleIndex + previousProduction.title.length)}
          </> : lead}
        </p>
      </div>
      <CreativeRecording recording={teaser} productionId={production.id} teaser />
    </div>}
    <div className={`creative-production-body${groupRehearsal ? " creative-production-rehearsal" : ""}`} data-with-images={Boolean(reflectionPhoto || (!story && production.photographs?.length))}>
      <div className="creative-production-copy">{(groupRehearsal ? bodyParagraphs.slice(0, -1) : bodyParagraphs).map((paragraph, index) => {
        const paragraphIndex = teaser ? index + 1 : index;
        return <Fragment key={paragraph}>
          <p className={paragraphIndex === 0 ? "creative-production-lead" : undefined}><ProductionText text={paragraph} /></p>
          {!groupRehearsal && inlineRecordings.filter(recording => recording.afterParagraph === paragraphIndex + 1).map(recording => <CreativeRecording key={recording.id} recording={recording} productionId={production.id} />)}
        </Fragment>;
      })}</div>
      {reflectionPhoto && <StoryFigure image={reflectionPhoto} className="creative-production-photo" sizes={photoSizes} />}
      {groupRehearsal && <>
        <div className="creative-rehearsal-media">
          {inlineRecordings.map(recording => <CreativeRecording key={recording.id} recording={recording} productionId={production.id} compact />)}
          {production.photographs?.filter(({ treatment }) => treatment === "preparation").map(({ image }) => <StoryFigure
            image={image}
            key={image.src}
            className="creative-production-photo creative-production-photo-preparation"
            sizes="(max-width: 620px) 46vw, 212px"
          />)}
        </div>
        <div className="creative-production-copy"><p>{bodyParagraphs.at(-1)}</p></div>
        <div className="creative-rehearsal-performance">
          {production.photographs?.filter(({ treatment }) => treatment !== "preparation").map(({ image }) => <StoryFigure image={image} key={image.src} className="creative-production-photo" sizes={photoSizes} />)}
        </div>
      </>}
      {!groupRehearsal && !story && !!production.photographs?.length && <div className="creative-production-photographs">
        {production.photographs.map(({ image, treatment }) => <StoryFigure
          image={image}
          key={image.src}
          className={`creative-production-photo creative-production-photo-${treatment}`}
          sizes={photoSizes}
        />)}
      </div>}
    </div>
    {story && <div className="creative-production-body creative-production-editorial" data-with-images={Boolean(production.photographs?.length)}>
      <section className="creative-production-copy" aria-labelledby={`${production.id}-world`}>
        <h4 id={`${production.id}-world`}>The World of <span lang="vi">{production.title}</span></h4>
        {story.introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <details className="creative-production-synopsis">
          <summary>Read the full story <small>Contains plot spoilers.</small></summary>
          <div>{story.fullSynopsis.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </details>
      </section>
      {!!production.photographs?.length && <section className="creative-production-gallery" aria-labelledby={`${production.id}-photos`}>
        <h4 id={`${production.id}-photos`}>Performance photographs</h4>
        <CreativePhotoSlideshow id={`${production.id}-slides`} slides={production.photographs.map(({ image }) => <StoryFigure
            image={image}
            key={image.src}
            className="creative-production-photo"
            sizes={photoSizes}
          />)} />
        {production.photoCredit && <p className="creative-photo-credit">{production.photoCredit}</p>}
      </section>}
    </div>}
    {production.id === "cao-van-lau" && <FromPageToStage fullScript={production.script} />}
    {trailingRecordings.length ? <div className="creative-production-recordings">{trailingRecordings.map(recording => <CreativeRecording key={recording.id} recording={recording} productionId={production.id} />)}</div> : null}
    {!!production.highlights?.length && <section className="creative-production-body creative-production-editorial" aria-labelledby={`${production.id}-highlights`}>
      <h4 id={`${production.id}-highlights`}>Performance highlights</h4>
      <div className="creative-production-recordings">{production.highlights.map(recording => <CreativeRecording key={recording.id} recording={recording} productionId={production.id} />)}</div>
    </section>}
    {fullPerformance && <section className="creative-production-body creative-production-editorial creative-full-performance" aria-labelledby={`${production.id}-full-performance`}>
      <h4 id={`${production.id}-full-performance`}>The Full Performance</h4>
      <a href={fullPerformance.href} target="_blank" rel="noopener noreferrer">
        {fullPerformance.poster && <Image src={fullPerformance.poster.src} alt="" width={fullPerformance.poster.width} height={fullPerformance.poster.height} sizes="260px" />}
        Watch the full performance <span aria-hidden="true">↗</span>
      </a>
      <small>Approximately 20 minutes · Vietnamese · Archival recording</small>
    </section>}
    {production.script && production.id !== "cao-van-lau" && <aside className="creative-script-record"><span className="story-kicker">From the archive</span><a href={production.script.href} target="_blank" rel="noopener noreferrer">{production.script.label} <span aria-hidden="true">↗</span></a>{production.script.description && <p>{production.script.description}</p>}{production.script.language && <small>{production.script.language}</small>}</aside>}
    {(production.record || production.evidence?.length) && <aside className="creative-production-record" aria-label={`${production.title}: production record`}>{production.record && <p>{production.record}</p>}{production.evidence?.map(evidence => <a href={evidence.href} key={evidence.href} target="_blank" rel="noopener noreferrer">{evidence.label} <span aria-hidden="true">↗</span></a>)}</aside>}
  </section>;
}

export function CreativeStoryContent({ inOverlay = false }: { inOverlay?: boolean }) {
  const upcoming = creativeProductions.filter(production => production.status === "in-preparation");

  return <article className={`story story-creative ${creativeSerif.variable}`}>
    <header className="story-creative-opening"><div><p className="story-kicker">05 / 05 · AUDIENCE <span aria-hidden="true">/</span> express</p><h1>Writing, directing,<br />and being someone else.</h1><p>There&apos;s something wonderful about bringing a story to life. Sometimes that means writing a script, directing a group of performers, or stepping into the spotlight as someone entirely different. Sometimes, it simply means laughing through rehearsals with friends.</p></div><StoryFigure image={photos.khucNguyetCaArchiveHero} className="story-creative-hero" priority sizes="(max-width: 900px) 100vw, 60vw" /></header>
    <section className="creative-production-archive" aria-labelledby="creative-archive-title"><div className="story-section-heading"><span className="story-kicker">A personal performance archive</span><h2 id="creative-archive-title">On and behind the stage.</h2></div>{creativeProductions.map((production, index) => <Production key={production.id} production={production} index={index} inOverlay={inOverlay} />)}</section>
    <section className="story-creative-photo-essay"><div className="story-section-heading"><span className="story-kicker">Additional performance record</span><h2>The ensemble, and the room.</h2></div><div><StoryFigure image={photos.creativeFamilyScene} /><StoryFigure image={photos.creativeWide} /></div></section>
    <div className="story-creative-end">{upcoming.length > 0 && <span>In preparation: {upcoming.map(production => production.title).join(" · ")}.</span>}{!inOverlay && <Link href="/#inquiry-map">Return to the Inquiry Map ↗</Link>}</div>
  </article>;
}
