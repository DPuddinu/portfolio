---
title: Rifugio Domo Mea
slug: rifugio-domo-mea
description: Moving the website of an animal refuge in Olmedo from WordPress to Astro.
publishDate: 2026-12-13T10:00:00Z
tags: [Astro, Tailwind, Sardinia]
url: https://www.rifugiodomomea.it/
---

# Rifugio Domo Mea

If you happen to be in Sardinia, a few km from Sassari there's a place called [Rifugio Domo Mea](https://www.rifugiodomomea.it/). It's an animal refuge in Olmedo, you can book a guided visit and get to know the animals living there.

One of them is Gavino, a goat described on the website as the real boss of the group 😂

I worked on moving the website from WordPress to Astro. Most of what you need to know before going there, like how long the visit lasts and whether you can bring your dog (you can't), is pretty much the same every time you open the page.

So I used Astro to generate those pages at build time and Tailwind CSS for the styling. The content is in TypeScript files, with the same structure for Italian, English, French and Spanish. This way if I add a question to the FAQ I don't have to touch the component that renders it.

And what about the forms? I used Astro Actions for those. I can keep the pages static and run the code on the server when someone actually submits a form.
