---
title: Dario Puddinu Photographer
slug: dario-puddinu-photographer
description: Building a second portfolio, this time for my portraits and concert photos.
publishDate: 2026-12-13T10:10:00Z
tags: [Photography, Astro, React, Motion]
url: https://dario-puddinu-photographer.vercel.app/
---

# Dario Puddinu Photographer

Apparently one portfolio wasn't enough.

If you're here you're probably interested in frontend development. If you want to see the pictures I took at a concert, I doubt you want to read my article about how to build an accordion first.

So I made [another website](https://dario-puddinu-photographer.vercel.app/), this time dedicated to my photography.

## Plane or grid?

The part I had the most fun working on was the gallery. In the plane view you can move around the photos, a bit like having prints spread out on a table. It's nice when you have no particular picture in mind and just want to look around.

Now try finding a specific photo you saw a minute ago 😅

That's where I prefer the grid. The pictures are lined up and it's a lot easier to go through a whole shoot. Both views use the same list of photos, generated as a JSON file.

I used Astro for the pages in English and Italian and React for the gallery. With Motion I can use the speed of the scroll to change the offset of the pictures and let them settle back into place when you stop scrolling.

If you're curious about how I pick the photos in the first place, I wrote about [PudduPic Desk](/blog/puddu-desk) as well.
