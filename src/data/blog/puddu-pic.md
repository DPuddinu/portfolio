---
title: PudduPic
slug: puddu-pic
description: Clients rate and tag each photo. I turn that feedback into a Lightroom selection.
publishDate: 2026-12-13T10:30:00Z
tags: [Photography, Next.js, React, Turso]
github: https://github.com/DPuddinu/puddu-pic
---

# PudduPic

If you go to my [photography website](/blog/dario-puddinu-photographer) you'll see a selection. I can come back with 50 pictures I like and put 2 of them on the site.

PudduPic is for the other 48. I share them with whoever I photographed.

On my side I have an admin panel where I can create an album, upload the photos and manage them. You get a link to a gallery. From there you can rate each photo from 1 to 5, give it a color tag, and download the pictures you want, one by one or the whole gallery as a zip.

When you're done I filter the album and take that selection into Lightroom, which is where I start editing.

## Where do I put all these photos?

I built the web app with Next.js and React. I use Drizzle to query a libSQL database hosted on Turso. That's where I keep the information about the albums and the photos belonging to each one. The files themselves go to Cloudflare R2.

One thing I like about this setup is that I can upload a photo without even opening the admin panel. From [PudduPic Desk](/blog/puddu-desk) I ask the web app for a URL, upload the file directly to R2 and then tell PudduPic which album it belongs to.

If I'm preparing a post for Instagram instead, the same selection of photos goes into [PudduScroll](/blog/puddu-scroll).
