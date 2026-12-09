---
title: 'How AI actually helps in IT jobs (and where it doesn’t)'
description: 'AI is not replacing IT people. It is replacing the slow parts of our day. Here is where it earns its place in a WordPress team, and where a human still has to lead.'
date: 2026-12-09
readTime: '6 min read'
tags: ['AI', 'Careers', 'WordPress']
---

Every week someone asks me whether AI is going to take their IT job. After nine years in WordPress, leading support and care teams, my honest answer is: AI is taking over the *slow parts* of the job. The people who learn to hand those parts off are getting faster, calmer and more valuable.

Here is what that looks like in practice.

## 1. Debugging starts with a better first guess

A white screen, a broken checkout, a fatal error after an update. The old way was to read logs line by line and search forums. Now I paste the error log, the PHP version and the list of active plugins into an AI assistant and ask for the three most likely causes, in order.

It doesn't always get it right. But it gives me a short list to test instead of a blank page, and that alone saves a lot of time.

> AI gives you a starting point, not a verdict. You still test every theory on staging.

## 2. Writing code you would have postponed

Small plugins, WP-CLI commands, a custom REST endpoint, a migration script: work that is easy to describe but tedious to type. With tools like Claude Code, I describe what I want, review what it writes, and adjust.

The skill that matters now is **reviewing code**, not just writing it. You need to spot the insecure query, the missing nonce, the hook that fires too often.

## 3. Explaining technical things to clients

Half of support is translation. A client doesn't want to hear about render-blocking CSS; they want to know why their site feels slow and what it costs them.

I use AI to turn my technical notes into a clear summary: what happened, what we did, what happens next. I always edit it, but it gets me to a good draft quickly.

## 4. Auditing many sites at once

When you look after hundreds of sites, patterns hide in the noise. AI is good at reading through update logs, uptime alerts and speed reports and grouping them: these twelve sites share the same outdated plugin, these five have the same slow query.

## 5. Learning new tools faster

Astro, new hosting panels, a hosting API you have never used. Instead of reading docs for an afternoon, I ask for a guided walkthrough and then read the docs that matter. This very site was built with Claude Code and Astro in part of a working day.

## Where AI does *not* help (yet)

- **Judgement.** Deciding whether to restore a backup or clean a hacked site in place depends on the client, the business and the risk. That is still a human call.
- **Trust.** Clients trust people. When something goes wrong, they want to hear from someone who owns the outcome.
- **Access and safety.** Never paste passwords, client data or private keys into an AI tool. Treat it like a smart colleague who should not see secrets.
- **Final checks.** AI can be confidently wrong. Everything it suggests gets tested before it touches a live site.

## How to start, if you haven't

1. Pick one repetitive task you do every week, like writing update reports.
2. Use AI for that task only, for two weeks, and compare the time.
3. Keep a short list of prompts that work for you and share them with your team.
4. Learn to review: security, performance and edge cases.

AI won't replace people who are good at their jobs. It will make the gap between people who use it well and people who don't much wider. I'd rather be on the right side of that gap, and help my team get there too.
