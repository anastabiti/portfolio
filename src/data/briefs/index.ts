import { ftTranscendence } from './ft_transcendence';
import { matcha } from './matcha';

export interface ProjectBrief {
  /** Used in the URL: /projects/<slug>/ */
  slug: string;
  title: string;
  lead: string;
  meta: { label: string; value: string }[];
  overview: string[];
  teamStack: string[];
  contribution: string;
  parts: { title: string; text: string; points: string[] }[];
  flow?: { title: string; steps: { title: string; text: string }[] };
  myStack: string[];
  repo?: string;
  codeNote?: string;
}

/** One file per project. The order here is the order of the previous / next links. */
export const briefs: ProjectBrief[] = [ftTranscendence, matcha];
