import { asset } from "@/lib/asset";

/**
 * A screenshot for the plate beside a project on the projects spread, keyed by
 * the project's slug (the kebab-cased repository name). A project without an
 * entry keeps the "sketch — wireframe" placeholder.
 *
 * Files live in `public/projects/`, captured at 2× so they stay sharp on
 * retina screens. `ratio` must match the file's width / height, because the
 * plate crops to fill.
 */
export interface ProjectImage {
  src: string;
  alt: string;
  /** CSS aspect ratio of the file, e.g. "2400 / 1480". */
  ratio: string;
  caption: string;
}

export const PROJECT_IMAGES: Record<string, ProjectImage> = {
  "lyric-visualizer": {
    src: asset("/projects/lyric-visualizer-screen.jpg"),
    alt: "Lyric Visualizer: a pixel-art cassette on night hills under a VHS screen, with a lyric line filling in, letter by letter, in the colours of the chords.",
    ratio: "1600 / 900",
    caption: "fig. 01 — the screen, mid-line",
  },
  "guitar-splitter": {
    src: asset("/projects/guitar-splitter.jpg"),
    alt: "GuitarSplit: a red cassette header above a mixer with one waveform lane per instrument — guitar, vocals, drums and bass — each with mute, solo, a fader and a save button.",
    ratio: "2300 / 2090",
    caption: "fig. 01 — the mixer, one lane per instrument",
  },
  "guitar-sound-effects": {
    src: asset("/projects/guitar-sound-effects.jpg"),
    alt: "soundbox: a guitar amp head and speaker cabinet on the left, a pedalboard of nine coloured pedals on the right.",
    ratio: "2400 / 1480",
    caption: "fig. 01 — the rig, amp on the left, pedals on the right",
  },
  "son-kaset": {
    src: asset("/projects/son-kaset.jpg"),
    alt: "Son Kaset: a grey pixel-art room where the plant, a painting, the books, the radio, the armchair with a cat and the lamp have their colour back, and a cassette with legs dancing to the music.",
    ratio: "1600 / 900",
    caption: "fig. 01 — the colour coming back",
  },
  songprint: {
    src: asset("/projects/songprint.jpg"),
    alt: "Songprint: one large green fingerprint drawn from a song, thick uneven ridges bending around each other from a small centre.",
    ratio: "1200 / 1100",
    caption: "fig. 01 — the print of my song “too much”",
  },
};
