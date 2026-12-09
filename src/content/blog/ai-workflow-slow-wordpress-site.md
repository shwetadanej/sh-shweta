---
title: 'My AI-assisted checklist for fixing a slow WordPress site'
description: 'The step-by-step process I use to move a WordPress site from a red PageSpeed score towards 90+, and where AI speeds up each step.'
date: 2026-12-02
readTime: '5 min read'
tags: ['Performance', 'AI', 'WordPress']
---

A slow site loses visitors before they read a word. Here is the checklist I follow when a client's WordPress site scores in the 50s or 60s on mobile, and how AI fits into each step.

## Step 1: Measure before touching anything

Run PageSpeed Insights on mobile for the home page and the two most important inner pages. Note the score and the four numbers that matter most: Largest Contentful Paint, First Contentful Paint, Total Blocking Time and Cumulative Layout Shift.

**Where AI helps:** paste the full report and ask for the top five fixes ranked by likely impact. It turns a long audit into a short to-do list.

## Step 2: Make a staging copy and a backup

Never optimise on the live site. Every change happens on staging, with a fresh backup.

## Step 3: Fix what blocks the first paint

- Remove CSS and JavaScript that the page does not use.
- Defer non-critical scripts, and delay third-party scripts like chat widgets until the visitor interacts.
- Inline the small amount of critical CSS the first screen needs.

**Where AI helps:** ask it to explain what a specific script does before you defer it, so you don't break a form or a checkout.

## Step 4: Images and fonts

- Serve modern formats (WebP or AVIF) at the right size.
- Lazy-load images below the fold, but never the main hero image.
- Self-host fonts, and limit the number of weights.

## Step 5: Caching and CDN

Page caching, browser caching and a CDN like Cloudflare in front. Check that logged-in users and the cart are excluded from the cache.

## Step 6: The server side

Slow database queries, too many plugins doing the same job, an old PHP version. Query Monitor shows what is slow.

**Where AI helps:** paste a slow query and ask why it is slow and how to index or cache it. Then verify the answer.

## Step 7: Measure again and explain

Run the same tests again and compare. Then send the client a short, plain-language summary: what was slow, what changed, what the new numbers are.

**Where AI helps:** turning your technical notes into that summary in minutes.

---

If your score is in the red, [send me a message](../../contact/).
