import { ftTranscendence } from './ft_transcendence';
import { matcha } from './matcha';
import { inceptionOfThings } from './inception-of-things';
import { cloud1 } from './cloud-1';
import { ftIrc } from './ft_irc';
import { minishell } from './minishell';
import { cub3d } from './cub3d';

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

/** One file per project. The order here is the order of the previous / next links. */
export const briefs: ProjectBrief[] = [ftTranscendence, matcha, inceptionOfThings, cloud1, ftIrc, minishell, cub3d];
