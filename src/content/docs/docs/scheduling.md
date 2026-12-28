---
title: "How scheduling works"
description: "Study starts with what’s due, then adds new cards and stops. Your interactions help the server estimate when to review again."
---

## From a swipe to a review

When you leave a card after seeing its answer, it counts as remembered. Tapping **Got it** and swiping up do the same. If you tapped **Forgot**, the card comes back after about 10 minutes. Opening the key points counts as a hard recall. The server turns each answer into a rating and updates the card’s FSRS-6 memory state, which gives the next interval.

Before 1.9.0, a card you turned over also counted as a hard recall once it had been on screen for 8 seconds, even if you knew it. A card you always remember then came up about 12 times in its first year. With a 1.9.0 server it’s about 5.

Quickly swiping past a card without turning it over means you know it, but only if you’ve studied it before. The first time you swipe past a new card like that, nothing is recorded and it comes back the next day. Swipe past it again then, and it counts as easy. Before 1.3.0, the first quick swipe already counted.

Looking back at an earlier card, or leaving one without seeing its answer, records nothing unless you mark the card. Speech that repeats by itself doesn’t change the answer either. Before 1.4.0, both could count as a review or a hard recall.

## Days, not hours

A review falls due on a study day, which starts at 4 am on your device’s clock. Everything due that day is ready at once. This needs a 1.4.0 app and server; otherwise reviews become due by the exact hour. Upgrading doesn’t rewrite any saved due date.

With a 1.9.0 server, cards you learned on one day don’t all come back on one day. Each interval of two days or more moves by a small amount that stays the same for that card and review, for example up to two days either way for a week and three for a month.

## What comes next

Cards you forgot about 10 minutes ago come first, then due cards, starting with the ones you’re most likely to forget, then today’s new cards. With several decks, new cards take turns between the three oldest sources, and the two cards made by **Study both ways** are kept apart when there are other new cards; both need a 1.7.0 server. After that you’re done until the next card is due. **Keep practicing** goes through cards that aren’t due yet, once each. If you’ve set **Reviews a day** and more cards are due than that, the order turns around: cards you’re most likely to remember come first, and new cards wait until you’ve caught up.

App versions before 1.3.0, and servers before 1.3.0, use an endless feed that mixes in cards that aren’t due.

## Adjust your workload

The target is the share of cards you want to still remember when they come up for review. The server default is 90%. To set your own, sign in and open **My space → Settings → Study plan → How much to remember**. A higher target brings cards back sooner, so you review more each day. A change applies to upcoming reviews and leaves your history as it is.

To limit new material, set **New cards a day** on the same page. Only cards you study for the first time that day count, so reviews that are due still appear. With a server before 1.9.0, cards that were handed out but not studied count too, and yesterday’s leftovers come on top. The count restarts at 4 am on your device, or at midnight with a server before 1.7.0. The default is **No limit**. **Reviews a day** below it spreads a backlog over several days without changing any due date; it needs a 1.6.0 app and server.

To take a card out of the feed, open **More → Hide card**. **Hide for 24 hours** brings it back the next day, and **Hide until I bring it back** keeps it hidden until you restore it under **Study plan → Hidden cards**. Neither counts as a review. A small eligible deck can produce a short page.
