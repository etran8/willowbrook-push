# Local Images

This folder is where your own photos go once you have them — right now the site uses
free stock photos from Unsplash (see `src/lib/site-data.ts`) as placeholders so the
site looks complete out of the box.

## Suggested folders & filenames

```
public/images/practice/  front-desk.jpg (the homepage hero photo)
public/images/doctors/   whitfield.jpg, chen.jpg, nandakumar.jpg
public/images/services/  general-dentistry.jpg, cosmetic-dentistry.jpg,
                          dental-implants.jpg, emergency-dentistry.jpg
public/images/blog/      five-tips-healthier-smile.jpg, what-to-expect-first-visit.jpg,
                          dental-implants-vs-bridges.jpg, handling-dental-emergency.jpg
```

You don't have to use these exact names — whatever you pick, just make sure the path
you type in `site-data.ts` matches the real filename (including capitalization).

## Recommended sizes

- Doctor photos: roughly 1200×900px (4:3), JPG or WebP, under ~500KB each.
- Service/blog cover photos: roughly 1600×1000px (16:10), JPG or WebP, under ~800KB each.
  Larger is fine — Next.js resizes images automatically — but a huge source file
  (several MB+) will slow down the build.

## How to actually switch an image over

See the comments next to each image field in `src/lib/site-data.ts` — each one shows
the local path it would use once a matching file exists here.
