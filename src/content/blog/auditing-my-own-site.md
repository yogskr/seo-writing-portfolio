---
title: Auditing my own site, before and after the move to Astro
description: >-
  The current version sends crawlers an empty page. This is the audit, the fix,
  and the results once there are any to show.
category: content-audit
draft: true
summary: >-
  My portfolio was a React single-page app. Its server sent the same empty HTML
  file for every URL, so a crawler that doesn't run JavaScript had nothing to
  read. Astro builds each page as complete HTML instead.
preview:
  caption: What a crawler received from the old site
  code: |-
    <body>
      <div id="root"></div>
    </body>

# Before publishing: Yoga edits the text, adds the "After the move" results,
# sets publishedDate, and changes draft to false.
---

Before auditing anyone else's content, I checked my own. I requested the site the way a simple crawler does: ask for a URL, read the HTML that comes back, and run no scripts.

## What a crawler receives

The home page looks complete in a browser. The HTML behind it holds no headline, no text and no links. This is the whole body:

<figure class="code-figure">
<figcaption>What a crawler received from the old site</figcaption>

```html
<body>
  <div id="root"></div>
</body>
```

</figure>

React fills that empty `div` after the page loads. Until the script runs, there is no content on the page.

## Every URL gives the same answer

Next I requested pages and files that should each return something different.

<figure class="table-figure">
<figcaption>Checked on the live site, 19 December 2026</figcaption>

| URL             | Expected               | Received            |
| --------------- | ---------------------- | ------------------- |
| `/`             | Home page              | 200, home page HTML |
| `/work`         | Its own page and title | 200, home page HTML |
| `/robots.txt`   | Crawl rules            | 200, home page HTML |
| `/sitemap.xml`  | A list of URLs         | 200, home page HTML |
| `/no-such-page` | A 404 error            | 200, home page HTML |

</figure>

All of them returned the same 1,443-byte file with the same title. A page that doesn't exist reported success, and the sitemap was a web page.

## Why this matters

- A crawler that doesn't run JavaScript can't read the articles or follow the links.
- Every page shares one title in the HTML, so nothing tells them apart.
- A missing page that returns 200 looks like a real page.

## The fix

The content can stay as it is. What changes is where the HTML gets made:

1. Build every page as complete HTML with Astro.
2. Give each page its own title, description and canonical URL.
3. Publish a real sitemap and `robots.txt`.
4. Return a 404 status for pages that don't exist.

## After the move

**To do before publishing:** run the same checks after launch and add the results here, with the date they were run.

## Check your own site

Open a page, view its source, and search for a sentence you can see on screen. If the sentence isn't there, a crawler that skips JavaScript can't see it either.
