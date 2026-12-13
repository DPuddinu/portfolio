---
title: PudduPic
slug: puddu-pic
description: How I share a whole photoshoot with the people in it.
publishDate: 2026-12-13T10:30:00Z
tags: [Photography, Next.js, React, Turso]
github: https://github.com/DPuddinu/puddu-pic
---

# PudduPic

If you go to my [photography website](/blog/dario-puddinu-photographer) you'll see a selection of my photos. Now, if I took 50 good pictures of you and decided to put 2 on my website, I guess you'd like to see the other 48 as well 😅

That's what I use PudduPic for.

On my side I have an admin panel where I can create an album, upload the photos and manage them. On the other side there's a gallery you can open from a link, browse through the pictures and download the ones you like.

## Where do I put all these photos?

I built the web app with Next.js and React. I use Drizzle to query a libSQL database hosted on Turso. That's where I keep the information about the albums and the photos belonging to each one. The files themselves go to Cloudflare R2.

One thing I like about this setup is that I can upload a photo without even opening the admin panel. From [PudduPic Desk](/blog/puddu-desk) I ask the web app for a URL, upload the file directly to R2 and then tell PudduPic which album it belongs to.

If I'm preparing a post for Instagram instead, the same selection of photos goes into [PudduScroll](/blog/puddu-scroll).
