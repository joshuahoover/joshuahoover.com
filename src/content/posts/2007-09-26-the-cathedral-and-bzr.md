---
title: "The Cathedral and bzr"
description: "Horrible title, but I couldn't resist. Apparently, I need to get in a time machine and catch up on the latest and greatest in version control systems (VCS). Bazaar (bzr for short)…"
pubDate: 2007-09-26T04:13:09.000Z
updatedDate: 2007-09-26T04:13:09.000Z
categories:
  - "Software Development"
tags: []
draft: false
permalink: "the-cathedral-and-bzr"
wpId: 61
wpSlug: "the-cathedral-and-bzr"
wpLink: "https://joshuahoover.com/the-cathedral-and-bzr/"
---
Horrible title, but I couldn't resist. Apparently, I need to get in a time machine and catch up on the latest and greatest in version control systems (VCS). [Bazaar](http://bazaar-vcs.org/ "Bazaar project site") (bzr for short) is a distributed version control system along the lines of [BitKeeper](http://www.bitkeeper.com/ "BitKeeper site"), [git](http://git.or.cz/ "git project site"), and [a number of others](http://en.wikipedia.org/wiki/List_of_revision_control_software#Distributed_model "Wikipedia list of distributed version control systems"). I'd be lying if I told you I completely understand the advantages of a distributed version control system over a centralized one like [Subversion](http://subversion.tigris.org/ "Subversion project site"). But, the cool guys from [Joyent](http://www.joyent.com/ "Joyent's site") seemed pretty hyped up about Bazaar as their VCS of choice in [one of their podcasts](http://joyeur.com/2007/08/08/ps-pipe-grep-episode-18-trial-and-error "ps pipe grep: Episode 18 (Trial and Error)") I listened to a couple of weeks ago. Oh, and that little Linux distro uses it too. What's the name again? [Ubuntu](http://ubuntu.com/ "Ubuntu project site"). That's it! [Ubuntu uses Bazaar](https://launchpad.net/ubuntu "Ubuntu in Launchpad, bzr hosting") to manage the complexity of such a large code base.![The Cathedral and The bzr](/images/wp/2007/09/cathedral_and_bzr.jpg)

I started to read a bit more about decentralized VCS; knowing that Linus Torvalds is a HUGE proponent of it I figured I'd see what he had to say. I found [this crazy long email reply](http://lwn.net/Articles/246381/ "Re: clarification on git, central repositories and commit access lists") Linus gives about a month ago to Adam Treat of the [KDE](http://www.kde.org/ "KDE project site") dev team, who asked Linus some questions about moving from Subversion to git. It makes my brain hurt trying to think about version control in the way Linus does. I'm not even going to try to summarize his thoughts here because I'm still processing them. I hope to come back and elaborate some more if I get the time to check out Bazaar and further investigate if distributed VCS is something that makes sense for a company like [Gestalt](http://www.gestalt-llc.com/ "Gestalt's site") to consider using.

P.S. Knowing version control systems, the important functions they serve and how to properly use them in configuration management is key to being [an ideal QCer on an agile team](http://joshuahoover.com/2007/09/04/the-ideal-quality-control-person-for-an-agile-team/ "The Ideal Quality Control Person for an Agile Team") in my (rarely) humble opinion.
