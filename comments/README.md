# Comments

Each `.txt` file in this folder is one comment shown in the "Comments" section of the homepage.
Files starting with `_` and non-`.txt` files are ignored.

Format:

```
Name: your name
Date: 2026-12-16

Your comment here.
```

- `Name:` is required, max 30 characters.
- `Date:` is optional, `YYYY-MM-DD`.
- A blank line separates the header from the comment body.
- The body is required, max 1000 characters.
- Length preview: Chinese comments (Han characters are at least half of all letters) show
  the first 50 Han characters; English and Russian comments show the first 30 words
  (about 180 letters). The rest is behind a "show full comment" toggle.

Submit a comment by opening a pull request that adds a new file here. The site is rebuilt
(`npm run build`) and comments are read automatically when the site is deployed.
Invalid files are skipped with a warning during the build.
