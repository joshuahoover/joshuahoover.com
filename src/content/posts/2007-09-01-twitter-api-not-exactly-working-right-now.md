---
title: "Twitter API Not Exactly Working Right Now"
description: "I installed the Twitter Tools plugin for Wordpress on my blog here earlier in the week. I noticed on Thursday night that it stopped working. I did a little troubleshooting on it…"
pubDate: 2007-09-01T12:29:26.000Z
updatedDate: 2007-09-01T19:52:41.000Z
categories:
  - "Web 2.0"
tags: []
draft: false
permalink: "twitter-api-not-exactly-working-right-now"
wpId: 27
wpSlug: "twitter-api-not-exactly-working-right-now"
wpLink: "https://joshuahoover.com/twitter-api-not-exactly-working-right-now/"
---
I installed the [Twitter Tools plugin](http://www.google.com/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Falexking.org%2Fprojects%2Fwordpress&ei=S1nZRsXRCpbIiAGO-bzNCQ&usg=AFQjCNHa1XBb3eNxu4B2QwHWnt_GiFDllA&sig2=T4qm63761ySiupGLUorKEw "Twitter Tools home page") for Wordpress on my blog here earlier in the week. I noticed on Thursday night that it stopped working. I did [a little troubleshooting](http://wordpress.org/support/topic/130940?replies=12 "Twitter Tools forum topic on login no longer working") on it and found that the call to the authenticated Twitter API URLs were giving back a [301 response](http://www.somacon.com/p145.php "Article on HTTP 301 Responses") instead of a 200. Previously, when I wrote a new post, my Twitter status would update with the title and link to the post. It was a great way to shamelessly self-promote my blog to those following the [Gestalt Twitter friends of status](http://twitter.com/SumOfParts/with_friends "Friends of SumOfParts Twitter"). Some call it spam, I prefer to think of it as "direct marketing".

It appears [Twitter made some changes to their load balancing setup](http://groups.google.com/group/twitter-development-talk/browse_thread/thread/65e0a0990b120abf "Twitter API email list thread on API issues") and that is not playing nice with previously working consumers of the API like the Twitter Tools plugin for Wordpress. I think I have a way around the problem but that means I need to add some code to Twitter Tools. If I write code then the guys back at [the office](http://gestalt-llc.com/ "Gestalt") might start to freak out. You see, my specialty is running GoTo meetings, a projector (questionable there), and ScrumWorks. This was first pointed out by [James Lorenzen](http://jlorenzen.blogspot.com/ "James' blog"). Never ones to disappoint when it comes to boosting their Scrum Master's self-esteem, James' team members jumped in on the fun. I'd hate to ruin my reputation with those guys but I may have to. My spam operation...errrr...direct marketing efforts demand it.
