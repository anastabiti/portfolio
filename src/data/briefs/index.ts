import type { ImageMetadata } from 'astro';
import type { Lang } from '../../i18n/ui';
import { ftTranscendence } from './ft_transcendence';
import { matcha } from './matcha';
import { inceptionOfThings } from './inception-of-things';
import { cloud1 } from './cloud-1';
import { ftIrc } from './ft_irc';
import { minishell } from './minishell';
import { cub3d } from './cub3d';
import { soLong } from './so_long';
import { briefsFr } from './fr';

export interface ProjectBrief {
  /** Used in the URL: /projects/<slug>/ */
  slug: string;
  title: string;
  lead: string;
  /** Solo projects say "What I built" instead of "My part". */
  solo?: boolean;
  meta: { label: string; value: string }[];
  /** A short muted demo video, served from public/. */
  demo?: { video: string; poster: string; width: number; height: number; caption: string };
  /** Screenshots shown as a grid at the top of the page. */
  shots?: { src: ImageMetadata; alt: string }[];
  overview: string[];
  /** The whole project's stack (the team's, for team projects). */
  stack: string[];
  contribution?: string;
  parts: { title: string; text: string; points: string[] }[];
  flow?: { title: string; steps: { title: string; text: string }[] };
  /** What I used myself, for team projects. */
  myStack?: string[];
  code?: { label: string; href: string }[];
  /** Shown instead of code links, e.g. for a private repository. */
  codeNote?: string;
}

/** The French text of a brief. Links, images and stacks come from the English version. */
export type BriefText = Pick<ProjectBrief, 'lead' | 'meta' | 'overview' | 'parts'> & {
  contribution?: string;
  flow?: ProjectBrief['flow'];
  codeNote?: string;
  demoCaption?: string;
  codeLabels?: string[];
  shotAlts?: string[];
};

/** One file per project. The order here is the order of the previous / next links. */
export const briefs: ProjectBrief[] = [ftTranscendence, matcha, inceptionOfThings, cloud1, ftIrc, minishell, cub3d, soLong];

function translate(brief: ProjectBrief, text?: BriefText): ProjectBrief {
  if (!text) return brief;
  return {
    ...brief,
    lead: text.lead,
    meta: text.meta,
    overview: text.overview,
    parts: text.parts,
    contribution: text.contribution ?? brief.contribution,
    flow: text.flow ?? brief.flow,
    codeNote: text.codeNote ?? brief.codeNote,
    demo: brief.demo && { ...brief.demo, caption: text.demoCaption ?? brief.demo.caption },
    code: brief.code?.map((link, i) => ({ ...link, label: text.codeLabels?.[i] ?? link.label })),
    shots: brief.shots?.map((shot, i) => ({ ...shot, alt: text.shotAlts?.[i] ?? shot.alt })),
  };
}

export function getBriefs(lang: Lang): ProjectBrief[] {
  return lang === 'fr' ? briefs.map((brief) => translate(brief, briefsFr[brief.slug])) : briefs;
}
