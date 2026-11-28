# anastabiti.tech

My personal portfolio: the apps I've published on Google Play, my projects at 1337 and 42 Paris, my experience and how to reach me.

Live at **[anastabiti.tech](https://anastabiti.tech)**.

## Stack

- [Astro](https://astro.build), static output and no client-side framework
- Plain CSS with custom properties, dark and light themes
- Self-hosted fonts: Geist, Geist Mono and Instrument Serif
- Deployed to GitHub Pages by GitHub Actions

## Running it locally

Requires Node 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the build
```

## Editing the content

Everything on the page comes from `src/data/`:

| File            | Content                                              |
| --------------- | ---------------------------------------------------- |
| `profile.ts`    | name, links, availability, optional email and CV     |
| `apps.ts`       | Google Play apps: texts, stack, icon and screenshots |
| `experience.ts` | work experience                                      |
| `school.ts`     | 42 level, featured projects, all validated projects  |
| `education.ts`  | studies and spoken languages                         |
| `skills.ts`     | skill groups                                         |

To add an app, put its icon and screenshots in `src/assets/apps/<name>/` and add an entry to `apps.ts`. The first three screenshots are shown on the page; all of them open in the gallery.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). The custom domain is `anastabiti.tech`.

## License

The code is available under the [Apache 2.0 license](LICENSE). The written content, app icons and screenshots are mine, so please don't reuse them as your own.
