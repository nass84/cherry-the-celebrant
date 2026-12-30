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
- **Hosting** must serve `index.html` for unknown paths, because page addresses such as `/prices` are handled in the browser.
