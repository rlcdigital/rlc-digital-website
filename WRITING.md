# Writing an article

Every article is one file in `_articles/`. The file name becomes the address: `_articles/lock-timesheet-period-in-jira.md` is published at `https://www.rlc.digital/articles/lock-timesheet-period-in-jira/`. Use lower case letters, numbers and hyphens in the name.

Push the file to `main` and GitHub Pages publishes it within a few minutes. The new article goes to the top of `/articles/` and into `sitemap.xml`. You don't need to edit any other file.

## Template

Copy this to the top of the file, fill it in, then write the article in Markdown below the closing `---`.

```markdown
---
title: How to lock a timesheet period in Jira
seo_title: Lock a timesheet period in Jira
summary: Close approved weeks by hand or automatically.
description: Jira Cloud lets users change worklogs in any past week. Lock approved weeks with Timesheet Management PRO.
topic: Jira time tracking
date: 2026-12-06 09:00
modified: 2026-12-06
image: /assets/articles/lock-period.png
image_alt: Periods table with one locked week
preview_image: /assets/articles/lock-period.png   # optional: link previews only, not shown on the page; image is used for previews when this is not set
takeaways:
  - Jira Cloud has no period lock.
  - PRO locks a week once its time is approved.
cta: pro
---

Your first paragraph is the lead and shows in larger type.

## First heading

Text...
```

Fields:

- `title`, `summary`, `topic` and `date` are required. Delete any other line you don't need.
- `title` is the heading, the browser tab title and the link text in the list.
- `seo_title` is optional. It replaces `title` in the browser tab title and link previews only; the heading and list keep `title`.
- `summary` is the line under the title in the list.
- `description` is for search engines and link previews. If you leave it out, the summary is used.
- `topic` is free text. Each new topic gets its own tab on `/articles/` once there are two or more topics. Spell a topic the same way every time.
- `date` is the publish date, in Eastern Time. It is not shown. It sets the order on the list, newest first, and holds back future-dated articles.
- `modified` only goes into search data and the sitemap. It is never shown.
- `author` defaults to RLC Digital. It only goes into search data and is not shown.
- `cta: pro` adds the PRO button after the article. `cta: lite` adds the LITE and PRO buttons.
- Put a value in double quotes if it contains a colon, ` #`, or starts with a quote mark, `[`, `{`, `&`, `*`, `@` or a backtick. Inside double quotes, write a double quote as `\"`.
- A topic is matched ignoring capitals and punctuation, and the newest article's spelling is the one shown.

Use `##` for section headings. An article with three or more of them gets an "On this page" list automatically.

Copy rules: no em dash or en dash, and write "user", never "person". Check every page and article with the `ai-writing-signs` skill before it is published (owner, 2026-12-23).

## Images

Put the image in `assets/articles/` and set `image` to its path, starting with `/`. Always set `image_alt` too: say what the image shows. The image appears under the title and in link previews. To show an image in link previews only, not on the page, set `preview_image` instead (no `image_alt` needed). `image` is used for previews when `preview_image` is not set.

To place an image inside the text instead, use Markdown: `![Periods table with one locked week](/assets/articles/lock-period.png)`.

## Shape of a guide article

A guide teaches the practice first and shows PRO last. Keep these six parts in this order:

1. Lead: two or three short paragraphs. Open on a situation the reader has lived, then define the practice. No product name, no made-up numbers.
2. `takeaways`: three bullets in front matter, about the practice. None names PRO. The PRO product is first named in its own section (part 5); its title in "On this page" is the only earlier mention.
3. Three or four `##` sections that teach, with no product: the practice, the rules behind it, the methods compared with a verdict on each. Include at least one table, one numbered list and one link to an outside source such as a standard setter or Atlassian documentation.
4. `## How teams handle this today`: spreadsheet, Jira on its own, then named apps. One or two sentences each on what it does and where it stops, each linked to the vendor's own page. No competitor prices.
5. One `##` section whose title names Timesheet Management PRO, starting at least 60% of the way through. One animated GIF, then the price line. Set `cta: pro` for the button.
6. `## Common questions`: four `###` questions, at most one about PRO, with matching FAQPage JSON-LD at the end of the file.

Aim for 1,600 to 2,200 words.

Put the GIF and a still of the frame that shows the result (not always the last frame) in `assets/articles/<slug>/`. Users who turn on reduced motion see the still:

```html
<figure class="article-figure">
  <picture>
    <source srcset="/assets/articles/<slug>/<name>.png" media="(prefers-reduced-motion: reduce)">
    <img src="/assets/articles/<slug>/<name>.gif" alt="<what the clip shows, step by step>" width="<w>" height="<h>" loading="lazy">
  </picture>
  <figcaption><one line></figcaption>
</figure>
```

Set `preview_image` to a 1200x630 image with no cursor and no notices. It is separate from the figure's still.

Wrap a wide Markdown table in a scroll container so it keeps its table semantics and keyboard users can scroll it. Keep the blank lines and `markdown="1"`:

```html
<div class="table-scroll" tabindex="0" role="region" aria-label="Table: <what it shows>" markdown="1">

| A | B |
|---|---|
| ... | ... |

</div>
```

## Style (owner rule, 2026-12-08, every article)

- No stock phrases: "in today's digital age", "it's worth noting", "delve", "empower" and the like.
- No rigid "first, second, finally" lists, and no formulaic wrap-up at the end. Number a list only when the order matters.
- Vary sentence lengths. Use active voice. Cut filler transitions.
- Keep the facts and examples intact. Change how an idea is framed, not what it says.
- A style pass must not drop a condition of a rule, a limit of a recipe or something a competitor can do. Compare it with the text before, sentence by sentence.

## Before you push

Ask Claude to run the `humanizer` skill on the new article, then read the result. It keeps what the article says and makes the wording read naturally. Every article on the site goes through it.

## Holding an article back

If `date` is in the future, the article is not published. It goes live with the first push after that date and time, not on the date by itself. To publish on a given day, push any change on that day once the time has passed.

## Previewing locally

One-time setup, with Homebrew:

```sh
brew install ruby@3.3
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle config set --local path vendor/bundle
bundle install
```

Then, from this folder:

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle exec jekyll serve
```

Open http://localhost:4000/articles/. The page rebuilds when you save. Stop the server with Ctrl+C. Add `--future` to preview an article dated in the future. That only builds the article's own page. The list, the related block and the sitemap leave it out until its date.
