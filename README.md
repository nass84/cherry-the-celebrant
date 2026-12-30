# Cherry the Celebrant

Static website (React, Vite, Tailwind). There is no server or database.

```bash
npm install
npm run dev      # http://localhost:4310
npm run build    # writes dist/
```

- **Pages** are in `src/pages`, shared sections in `src/components`.
- **Blog posts** are in `src/data/blog-posts.json`. Separate paragraphs with a blank line, start a paragraph with `**Heading**` for a heading, and use `---` for the flower divider.
- **Contact form** opens the visitor's email app with the message filled in. To send straight from the site, put a form service URL that accepts JSON in `.env.local` as `VITE_CONTACT_FORM_URL`.
- **Publishing** happens on every push to `main`, through GitHub Pages (`.github/workflows/deploy.yml`).
- **Preview or real address:** the workflow sets `BASE_PATH` because the preview lives in a subfolder. Search engines are told to ignore the site while it is set. When the real domain moves here, remove `BASE_PATH` from the workflow and add the domain in the repository's Pages settings.
