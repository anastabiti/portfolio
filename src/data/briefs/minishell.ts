import type { ProjectBrief } from './index';

export const minishell: ProjectBrief = {
  slug: 'minishell',
  title: 'minishell',
  lead: 'A small bash, written in C with a partner. My partner parsed the command line; I built everything that runs it: processes, pipes, redirections, heredocs, builtins and signals.',
  meta: [
    { label: 'My role', value: 'Execution: processes, pipes, builtins' },
    { label: 'Team', value: '2 developers' },
    { label: 'Validated', value: 'Jul 2022' },
    { label: 'Workload', value: '210 h' },
  ],

  overview: [
    'minishell is the 42 project where you write your own shell, modeled on bash: a prompt with history, programs found through PATH, quotes and variable expansion, pipes, redirections, heredocs, a set of builtins, exit codes and the usual keyboard shortcuts.',
    'Only readline and a short list of system calls are allowed, so everything, from parsing a command line to wiring the file descriptors of a pipeline, is written by hand in C.',
  ],
  stack: ['C', 'fork & execve', 'pipe & dup2', 'File descriptors', 'Signals', 'readline', 'Make'],

  contribution:
    'We split the work cleanly: my partner wrote the tokenizer, syntax checks and quote handling, and I wrote the execution side, 27 files and about 2,100 lines of C.',
  parts: [
    {
      title: 'Running commands',
      text: 'From a parsed command to a running process.',
      points: [
        'Finds programs through PATH with access(), and answers command not found with exit status 127',
        'Forks, rewires the file descriptors with dup2, runs execve and reads the exit status, so $? is always right',
        'Builtins like cd, export and exit run inside the shell itself, so they can change its state',
      ],
    },
    {
      title: 'Pipes',
      text: 'Pipelines of any length, like ls | grep .c | wc -l.',
      points: [
        'One pipe per link, each command in its own child process with its input and output rewired',
        'Unused pipe ends are closed in every process, so each command sees the end of its input and the pipeline finishes',
        'The shell waits for the whole pipeline before showing the prompt again',
      ],
    },
    {
      title: 'Redirections & heredoc',
      text: 'Files and inline input as a command’s input or output.',
      points: [
        '< to read a file, > to overwrite and >> to append, opened with the matching flags',
        'Heredoc (<<) collects lines until the delimiter into a temporary file, with its own Ctrl-C handling to cancel it',
      ],
    },
    {
      title: 'Builtins',
      text: 'The commands a shell has to run itself.',
      points: [
        'echo with -n, cd (home when there is no argument), pwd, export, unset, env and exit',
        'export with or without a value, and export alone lists the variables as declare -x',
        'exit checks its argument and returns 255 for a non-numeric one, like bash',
      ],
    },
    {
      title: 'Prompt, environment & signals',
      text: 'The parts you only notice when they are wrong.',
      points: [
        'A readline prompt with history',
        'Ctrl-C gives a fresh prompt, Ctrl-\\ is ignored and Ctrl-D exits, as in bash',
        'The environment is copied at startup into the shell’s own list, which export and unset edit',
      ],
    },
  ],

  flow: {
    title: 'Inside a pipeline',
    steps: [
      { title: 'Parse', text: 'For ls | grep .c > out.txt, my partner’s parser returns two commands, the redirection attached to the second.' },
      { title: 'Plumb', text: 'A pipe is created to connect them.' },
      { title: 'Fork', text: 'Each command gets its own child: ls writes into the pipe, grep reads from it.' },
      { title: 'Redirect', text: 'out.txt is opened, truncated, and becomes grep’s standard output.' },
      { title: 'Run', text: 'Each child finds its program through PATH and replaces itself with execve.' },
      { title: 'Wait', text: 'The shell waits for both, stores the exit status in $?, and shows a new prompt.' },
    ],
  },

  code: [{ label: 'View the code', href: 'https://github.com/anastabiti/Minishell-atabiti-mkarim' }],
};
