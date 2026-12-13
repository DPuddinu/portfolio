---
title: PudduScroll
slug: puddu-scroll
description: How I split a photo across two slides of an Instagram carousel.
publishDate: 2026-12-13T10:40:00Z
tags: [Photography, Rust, egui]
github: https://github.com/DPuddinu/pudduscroll
---

# PudduScroll

You know those posts on Instagram where you start swiping and the photo continues on the next slide?

I wanted to do that with my horizontal pictures. Let's say I have a photo of the whole band on stage and I want to use it in a carousel of vertical photos. I can crop it, leaving half of the band out, or I can use two slides.

There's a small problem with the second option. What happens if after cutting the photo in half I decide to move it a little bit to the left?

## Let the app cut it

In PudduScroll I work on a single strip. I put a frame across two slides, drop the photo in it and move it around until I'm happy with the crop. The line between the slides is there so I can see where the cut will be. I can still move the picture as a whole.

Only when I export the carousel does the app generate a JPEG or PNG for each slide. I wrote the layout and export logic in Rust and used egui with eframe for the desktop app.

I can also save the empty layout as a template. Next time I finish selecting the pictures in [Desk](/blog/puddu-desk), I can send the full album to [PudduPic](/blog/puddu-pic) and reuse that layout with a few of my favourites.
