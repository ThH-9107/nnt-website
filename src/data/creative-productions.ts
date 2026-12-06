import { photos, type PortfolioImage } from "./photography";

export type CreativeDocument = {
  href: string;
  label: string;
  description?: string;
  language?: string;
};

type RecordingBase = {
  id: string;
  title: string;
  // Use an actual optimized remote file URL, never a large original in /public.
  src: `https://${string}`;
  caption?: string;
  durationLabel?: string;
  languageLabel: string;
  transcript?: CreativeDocument;
  // One-based paragraph number; omitted recordings follow the production story.
  afterParagraph?: number;
};

export type CreativeVideo = RecordingBase & {
  kind: "video";
  poster: string;
  width: number;
  height: number;
  tracks?: {
    src: string;
    srcLang: string;
    label: string;
    kind: "subtitles" | "captions";
    default?: boolean;
  }[];
};

export type CreativeAudio = RecordingBase & { kind: "audio" };
export type CreativeRecording = CreativeVideo | CreativeAudio;

export type CreativeProduction = {
  id: string;
  title: string;
  label: string;
  status: "performed" | "in-preparation";
  roles: string;
  paragraphs: string[];
  previousProduction?: { id: string; title: string };
  teaser?: CreativeVideo;
  story?: { introduction: string[]; fullSynopsis: string[] };
  photographs?: { image: PortfolioImage; treatment: "preparation" | "poster" | "performance" }[];
  photoCredit?: string;
  highlights?: CreativeVideo[];
  fullPerformance?: { href: `https://${string}`; poster?: PortfolioImage };
  record?: string;
  evidence?: CreativeDocument[];
  script?: CreativeDocument;
  recordings?: CreativeRecording[];
};

// To add a production, include its verified story here. Optional photographs,
// script, and recordings render only when real assets are supplied. A video
// requires an optimized HTTPS URL, lightweight poster, and actual dimensions.
// Subtitle/caption tracks and transcripts must contain authentic, reviewed text.
// The Hỏa Chí rehearsal is hosted remotely; 1919 has a reviewed reading copy.
// Dragon audio and subtitle files have not been supplied.
export const creativeProductions: CreativeProduction[] = [
  {
    id: "hoa-chi",
    title: "Hỏa Chí",
    label: "November 2025 · Fantasy House",
    status: "performed",
    roles: "Main Antagonist · Audition-selected",
    paragraphs: [
      "More than a month of after-school rehearsals, a cast of around fifty to sixty people, and an unexpected discovery: apparently, I could sing.",
      "The vocal rehearsals became some of my favorite moments of Hỏa Chí. Between practicing songs and experimenting with my voice, there was also a dragon that needed a voiceover. Apparently, mine would do.",
      "Staying after school could be tiring, but it was very fun knowing that everyone was trying their best. The production was much bigger than any one role; dozens of us were working toward the same performance.",
      "We eventually performed before more than 1,000 students, teachers, and staff, and Fantasy House placed first among the four Houses. Looking back, though, it is those afternoons of singing, rehearsing, and figuring things out together that I remember most fondly.",
    ],
    photographs: [
      { image: photos.hoaChiPreparation, treatment: "preparation" },
      { image: photos.creativeAudience, treatment: "performance" },
    ],
    recordings: [{
      kind: "video",
      id: "vocal-rehearsal",
      title: "Vocal rehearsal",
      src: "https://res.cloudinary.com/m6yc0cyk/video/upload/c_limit,w_960/q_auto/f_auto/v1792830094/practice.mp4",
      poster: "https://res.cloudinary.com/m6yc0cyk/video/upload/so_2,c_limit,w_960/q_auto/v1792830094/practice.jpg",
      width: 540,
      height: 960,
      languageLabel: "Vietnamese",
      afterParagraph: 2,
    }],
  },
  {
    id: "khuc-nguyet-ca",
    title: "Khúc Nguyệt Ca",
    label: "Fantasy House · 2026",
    status: "performed",
    roles: "Lead Actor (Thương Long) · Teaser Production · Vocal & Dance Performance",
    previousProduction: { id: "hoa-chi", title: "Hỏa Chí" },
    paragraphs: [
      "A year after lending my voice to a dragon in Hỏa Chí, I returned to the same world — this time, as one.",
      "In Hỏa Chí I played the main antagonist. This time I played Thương Long, an elderly dragon whose past is marked by exile, loss, and an unresolved bond with his younger sister. He helps a young girl recognize a strength she’s never seen in herself, even as he faces the consequences of a past he can’t change.",
      "There was more to playing Thương Long than dialogue. I sang a duet with Thương Lan, his younger sister, and joined the ensemble for the closing dance. I also helped make the teaser, which gave us a way to introduce the story before it reached the stage.",
    ],
    teaser: {
      kind: "video",
      id: "teaser",
      title: "Khúc Nguyệt Ca teaser",
      src: "https://res.cloudinary.com/m6yc0cyk/video/upload/c_limit,w_1280/q_auto/f_auto/v1796471157/TEASER_VNGHE_1.mp4",
      poster: "/images/creative/khuc-nguyet-ca/project-poster.webp",
      width: 888,
      height: 480,
      durationLabel: "1:26",
      languageLabel: "Vietnamese",
    },
    story: {
      introduction: [
        "Following the events of Hỏa Chí, humans and dragons have learned to live alongside one another. As their village prepares for Long Nhân Vũ Hội, a festival celebrating this shared world, two siblings find themselves on very different paths.",
        "Thiên Sơn is admired by the entire village, while his younger sister, Nguyệt Dao, struggles to escape the constant comparisons with her brother. After an accident during the festival preparations leads to public humiliation, she leaves the village and ventures into the forest.",
        "There, an encounter with a mysterious dark force and an elderly dragon named Thương Long sets in motion a story of rejection, self-belief, sibling bonds, and the consequences of resentment.",
      ],
      fullSynopsis: [
        "As the village prepares for Long Nhân Vũ Hội, Nguyệt Dao drops a tray of ceremonial offerings. Her brother Thiên Sơn and the other villagers criticize her harshly, once again comparing her with her brother.",
        "Humiliated and resentful, Nguyệt Dao flees into the forest. There she encounters Hắc Tinh, a dark force that tries to turn her anger into a desire for revenge. Just as she is about to give in, an elderly dragon named Thương Long intervenes.",
        "Thương Long was once expelled from the village after letting a criminal escape while protecting his younger sister. He has lived in isolation ever since. Seeing something of his own past in Nguyệt Dao, he helps her recognize abilities she already has and find the confidence to use them.",
        "They return to find Hắc Tinh attacking the village. Thương Long confronts the dark force and strikes a fatal blow. Only then does he discover who Hắc Tinh really is: Thương Lan, his younger sister.",
        "Like Nguyệt Dao, Thương Lan had been rejected by the villagers and fled into the forest. Resentment gradually consumed her until she became the force Thương Long had just fought. He helped Nguyệt Dao turn away from the path his sister took, but the truth comes too late to save Thương Lan.",
        "The production closes with the village celebrating Long Nhân Vũ Hội.",
      ],
    },
    photographs: [
      {
        treatment: "performance",
        image: photos.khucNguyetCaEncounter,
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/vocal-performance.webp",
          width: 1450,
          height: 967,
          title: "Vocal performance",
          caption: "",
          alt: "A performer in a shimmering cloak sings into a microphone beside a dragon-costumed performer.",
        },
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/ensemble-performance.webp",
          width: 1500,
          height: 1000,
          title: "The ensemble in motion",
          caption: "",
          alt: "Performers with blue fans surround the dragon-costumed figure in a pool of stage light.",
        },
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/dramatic-moment.webp",
          width: 1500,
          height: 1000,
          title: "A dramatic moment",
          caption: "",
          alt: "A dragon-costumed performer stands beside a lowered figure as the audience watches from the side.",
        },
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/character-spotlight.webp",
          width: 1450,
          height: 967,
          title: "The dragon in the spotlight",
          caption: "",
          alt: "A performer with a red dragon head stands beside a kneeling figure in a silver cloak.",
        },
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/ensemble.webp",
          width: 1200,
          height: 800,
          title: "Ensemble choreography",
          caption: "",
          alt: "The ensemble raises blue fans beneath a projection of red and blue dragons, with the audience visible in front of the stage.",
        },
      },
      {
        treatment: "performance",
        image: {
          src: "/images/creative/khuc-nguyet-ca/closing-gallery.webp",
          width: 1800,
          height: 1200,
          title: "The stage and the audience",
          caption: "",
          alt: "A wide view of the audience and the ensemble arranged beneath a projection of two dragons.",
        },
      },
    ],
    photoCredit: "Photography by the school’s media team.",
    record: "Annual House Performance · Completed · Approximately 20 minutes",
  },
  {
    id: "cao-van-lau",
    title: "The Beauty of Vietnamese Culture — 1919",
    label: "Performed November 15 · Certificate January 2025",
    status: "performed",
    roles: "Team Lead · Writer · Director · Performer",
    paragraphs: [
      "It all started on a Sunday afternoon, with a laptop open to Cao Văn Lầu’s Wikipedia page.",
      "What began as a little research into the life of the composer behind Dạ cổ hoài lang soon turned into something much bigger. Hours went into reading about his life, figuring out how to tell his story, and eventually writing every line of dialogue and planning every scene of a fifteen-minute musical.",
      "There was something incredibly satisfying about imagining an entire performance from scratch. But getting those ideas off the screen and onto the stage was another challenge altogether. Rehearsal after rehearsal, our team worked to bring the script to life, weaving together acting, traditional music, and cải lương.",
      "And then came the actual performance.",
      "Somehow, the scenes I’d spent a Sunday afternoon imagining on my laptop played out exactly as we’d rehearsed them. There are few feelings quite like watching something you’ve written come alive in front of you.",
      "Our production received First Prize, but even now, it’s that feeling of seeing everything come together that gives me chills.",
    ],
    photographs: [
      { image: photos.creativePoster, treatment: "poster" },
    ],
    record: "A six-student production, with Thanh playing Cao Văn Lầu. First Prize in a grade-wide project involving approximately 300 students.",
    evidence: [{ href: "/documents/certificates/vietnamese-culture-first-prize.pdf", label: "First Prize certificate" }],
    script: {
      href: "/documents/creative/1919-vietnamese-script.pdf",
      label: "Read the original script",
      description: "1919 · Vietnamese · Public reading copy",
      language: "Vietnamese",
    },
  },
  {
    id: "khoi-sac-27",
    title: "Khởi Sắc 27",
    label: "September 2026–May 2027 · In preparation",
    status: "in-preparation",
    roles: "Main Antagonist (Cast)",
    paragraphs: [
      "Apparently, playing villains has become something of a tradition.",
      "After two rounds of auditions, I was selected to play the main antagonist in Khởi Sắc 27, our school’s annual Grade 12 performing-arts fundraiser.",
      "This story is still being written. For now, there is a character to understand, a performance to prepare for, and plenty to look forward to in May 2027.",
    ],
  },
];
