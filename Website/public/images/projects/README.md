# Project Screenshots

Put your project screenshots/thumbnails here, e.g.:

```
cv-site.jpg
graphics-lab.jpg
dsa.jpg
```

Then, for each project in `src/lib/data.ts`, add an `image` field
pointing at the file:

```ts
{
  id: "cv-site",
  title: "CV — Personal Site",
  // ...existing fields...
  image: "/images/projects/cv-site.jpg",
}
```

**Recommended:** landscape screenshots, at least 1200×800px (a browser
screenshot or app mockup both work well). Shown in a 16:10-ish frame
inside each project card with a hover zoom effect.

Any project *without* an `image` field keeps using its generated
gradient cover — so you can add real screenshots one at a time, at
your own pace, without anything looking broken in the meantime.
