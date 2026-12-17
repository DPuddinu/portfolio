---
title: PudduPic Desk
slug: puddu-desk
description: I cull the JPGs before an edit, then move the matching RAW files into Lightroom.
publishDate: 2026-12-13T10:35:00Z
tags: [Photography, Rust, GPUI]
github: https://github.com/DPuddinu/puddu-pic
---

# PudduPic Desk

This is the first step of a shoot for me, before I open Lightroom. I needed something fast and light to pick the photos worth editing.

The RAW files from my Fujifilm X-H2 are 40MP, and flipping through them is slow. I look at the JPGs instead. Whatever I do to a JPG, Desk does to the matching RAW file too.

Try taking a few pictures of a singer during a concert. You get home, open the folder and you have 10 almost identical photos. In one the eyes are closed, in another one the microphone covers half of the face and, of course, the one you like the most is slightly out of focus.

Now repeat this for the whole concert 😂

In Italian we call this first selection _scrematura_, which is also the name I gave to that section of PudduPic Desk.

I open a folder, go through the JPGs with the keyboard and rate them from 1 to 5. When I'm undecided between two shots I can put them side by side. It's a small thing, but I find it a lot easier to spot the difference this way than going back and forth between the two. I can run another pass, and another, until the selection feels right.

Then I move or copy the JPGs and the RAW files into a destination folder. I import that folder into Lightroom for the first edit, or I upload the photos to a [PudduPic](/blog/puddu-pic) gallery.

## Why a desktop app?

The files are already on my computer, and most of them will never leave it.

I wrote Desk in Rust using GPUI for the interface. The code that deals with the files lives in a separate Rust crate, so I can work on the file logic without touching the UI.

There's still another selection to make if I want to publish a carousel. For that I use [PudduScroll](/blog/puddu-scroll).
