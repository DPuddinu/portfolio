---
title: PudduScroll
slug: puddu-scroll
description: A fast desktop app, inspired by SCRL, for photos that continue across a carousel.
publishDate: 2026-12-13T10:40:00Z
tags: [Photography, Rust, egui]
github: https://github.com/DPuddinu/pudduscroll
---

# PudduScroll

You know those posts on Instagram where you start swiping and the photo continues on the next slide?

I wanted to do that with my horizontal pictures. Let's say I have a photo of the whole band on stage and I want to use it in a carousel of vertical photos. I can crop it, leaving half of the band out, or I can use two slides.

There's a small problem with the second option. What happens if after cutting the photo in half I decide to move it a little bit to the left?

## Let the app cut it

I built PudduScroll for that. It's a fast, lightweight desktop app, with SCRL as the reference. I work on a single strip. I put a frame across two slides, drop the photo in it and move it around until I'm happy with the crop. The line between the slides is there so I can see where the cut will be. I can still move the picture as a whole.

Only when I export the carousel does the app cut the photo into one file per slide, at full resolution. I can save them as JPEG or PNG, or compress them if I need something smaller to post.

I wrote the layout and export logic in Rust and used egui with eframe for the interface.

I can also save the empty layout as a template. Next time I finish selecting the pictures in [Desk](/blog/puddu-desk), I can send the full album to [PudduPic](/blog/puddu-pic) and reuse that layout with a few of my favourites.
