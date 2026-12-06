"use client";

import Image from "next/image";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import type { CreativeRecording as Recording } from "@/data/creative-productions";

function pauseOtherRecordings(player: HTMLMediaElement) {
  player.closest(".story-creative")?.querySelectorAll<HTMLMediaElement>(".creative-recording video, .creative-recording audio").forEach(recording => {
    if (recording !== player && !recording.paused) recording.pause();
  });
}

export function CreativeRecording({ recording, productionId, teaser = false, compact = false }: { recording: Recording; productionId: string; teaser?: boolean; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const playerRef = useRef<HTMLMediaElement | null>(null);
  const captionId = `creative-${productionId}-${recording.id}-caption`;
  const playerId = `creative-${productionId}-${recording.id}-player`;

  useEffect(() => {
    if (loaded && !failed) playerRef.current?.focus({ preventScroll: true });
  }, [loaded, failed]);

  function loadTeaser() {
    // Mount the video before playing so the request remains part of the click gesture.
    flushSync(() => setLoaded(true));
    void playerRef.current?.play().catch(() => {
      // Native controls remain available if the browser rejects playback.
    });
  }

  return <figure className={`creative-recording creative-recording-${recording.kind}${teaser ? " creative-recording-teaser" : ""}${compact ? " creative-recording-compact" : ""}`}>
    {!teaser && !compact && <div className="creative-recording-heading"><span className="story-kicker">{recording.kind === "video" ? recording.afterParagraph ? "Rehearsal recording" : "Performance recording" : "Voice recording"}</span><h4>{recording.title}</h4></div>}
    <div id={playerId} className="creative-recording-frame" style={recording.kind === "video" && !failed ? { aspectRatio: `${recording.width} / ${recording.height}`, maxWidth: `${650 * recording.width / recording.height}px` } : undefined}>
      {!loaded && (recording.kind === "video" ? <div className="creative-recording-poster" style={teaser ? { aspectRatio: `${recording.width} / ${recording.height}` } : undefined}>
        <Image src={recording.poster} alt="" fill={teaser} width={teaser ? undefined : recording.width} height={teaser ? undefined : recording.height} unoptimized={recording.poster.startsWith("https://res.cloudinary.com/")} sizes={teaser ? "(max-width: 620px) calc(100vw - 34px), (max-width: 1000px) 84vw, 888px" : "(max-width: 900px) 90vw, 50vw"} />
        <button type="button" className="creative-recording-load creative-recording-load-video" onClick={teaser ? loadTeaser : () => setLoaded(true)} aria-controls={playerId} aria-describedby={captionId} aria-label={teaser ? undefined : `Load video: ${recording.title}`}><span aria-hidden="true">▷</span> {teaser ? "Watch the teaser" : "Load video"}</button>
      </div> : <button type="button" className="creative-recording-load" onClick={() => setLoaded(true)} aria-controls={playerId} aria-describedby={captionId} aria-label={`Load audio: ${recording.title}`}><span aria-hidden="true">▷</span> Load audio</button>)}
      {loaded && !failed && (recording.kind === "video" ? <video
      ref={element => { playerRef.current = element; }}
      src={recording.src}
      poster={recording.poster}
      width={recording.width}
      height={recording.height}
      controls
      preload="none"
      playsInline
      aria-label={recording.title}
      aria-describedby={captionId}
      onPlay={event => pauseOtherRecordings(event.currentTarget)}
      onError={() => setFailed(true)}
      crossOrigin={recording.tracks?.length ? "anonymous" : undefined}
    >
      {recording.tracks?.map(track => <track key={`${track.srcLang}-${track.kind}`} {...track} />)}
      Your browser cannot play this recording. <a href={recording.src}>Open the recording.</a>
    </video> : <audio ref={element => { playerRef.current = element; }} src={recording.src} controls preload="none" aria-label={recording.title} aria-describedby={captionId} onPlay={event => pauseOtherRecordings(event.currentTarget)} onError={() => setFailed(true)}>Your browser cannot play this recording. <a href={recording.src}>Open the recording.</a></audio>)}
      {failed && <p className="creative-recording-fallback" role="status">This recording could not be loaded. You can try opening the file using the link below.</p>}
    </div>
    <figcaption id={captionId}>
      {compact && <strong>{recording.title}</strong>}
      {recording.caption}
      <span className="creative-recording-language">{recording.durationLabel ?? "Original audio"} · {recording.languageLabel}</span>
      {(!teaser || failed || recording.transcript) && <span className="creative-recording-links">
        {(!teaser || failed) && <a href={recording.src} target="_blank" rel="noopener noreferrer">Open recording <span aria-hidden="true">↗</span></a>}
        {recording.transcript && <a href={recording.transcript.href} target="_blank" rel="noopener noreferrer">{recording.transcript.label} <span aria-hidden="true">↗</span></a>}
      </span>}
    </figcaption>
  </figure>;
}
