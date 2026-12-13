---
title: PudduPic Desk
slug: puddu-desk
description: Picking the photos I want to keep before uploading an album.
publishDate: 2026-12-13T10:35:00Z
tags: [Photography, Rust, GPUI]
github: https://github.com/DPuddinu/puddu-pic
---

# PudduPic Desk

Try taking a few pictures of a singer during a concert. You get home, open the folder and you have 10 almost identical photos. In one the eyes are closed, in another one the microphone covers half of the face and, of course, the one you like the most is slightly out of focus.

Now repeat this for the whole concert 😂

In Italian we call this first selection _scrematura_, which is also the name I gave to that section of PudduPic Desk.

I open a folder on my computer, go through the pictures using the keyboard and rate them from 1 to 5. When I'm undecided between two shots I can put them side by side. It's a small thing, but I find it a lot easier to spot the difference this way than going back and forth between the two.

## Why a desktop app?

The files are already on my computer and most of them will never make it to [PudduPic](/blog/puddu-pic). I'd rather decide which ones to keep locally, compress them and upload only those.

I wrote Desk in Rust using GPUI for the interface. The code that deals with the files lives in a separate Rust crate, so I can work on the compression and upload logic without touching the UI.

There's still another selection to make if I want to publish a carousel. For that I use [PudduScroll](/blog/puddu-scroll).
