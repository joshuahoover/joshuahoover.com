---
title: "Twitter Tools Wordpress Plugin Fix"
description: "After getting an hour or so to focus on coding around the Twitter issue I previously posted about, I think I have a fix. For whatever reason the Twitter API is accepting requests…"
pubDate: 2007-09-01T21:17:57.000Z
updatedDate: 2007-11-17T06:27:15.000Z
categories:
  - "Misc"
  - "Software Development"
tags: []
draft: false
permalink: "twitter-tools-wordpress-plugin-fix"
wpId: 36
wpSlug: "twitter-tools-wordpress-plugin-fix"
wpLink: "https://joshuahoover.com/twitter-tools-wordpress-plugin-fix/"
---
![Warning Scrum Master Coding](/images/wp/2007/09/warning_scrum_master_coding.png "Warning Scrum Master Coding")After getting an hour or so to focus on coding around [the Twitter issue I previously posted about](http://joshuahoover.com/2007/09/01/twitter-api-not-exactly-working-right-now/ "Twitter API Not Exactly Working Right Now"), I think I have a fix. For whatever reason the [Twitter API](http://groups.google.com/group/twitter-development-talk/web/api-documentation) is accepting requests from CURL but not from Twitter Tools use of the PHP library [Snoopy](http://sourceforge.net/projects/snoopy/ "Snoopy project on SourceForge.net"). Not all PHP installs have [the CURL extension](http://us3.php.net/curl "PHP CURL documentation") installed, so my code uses it if it's there, otherwise it defaults back to the code [Alex King](http://alexking.org/), the author of Twitter Tools, wrote to use the Twitter API. I'm going to leave a comment on Alex's site pointing him to this post. I'm putting the code here for download if anyone wants it. I'm also leaving a patch file here for Alex in case he's interested in using it. I'm not sure it's worth it or not - not my call. I'm just happy I can spam...errr...inform those at Gestalt using Twitter when I have a new post on this blog. Sure, they can do that even better using RSS, but that's not as cool as saying you got it off Twitter. Heh.

-   [Twitter Tools plugin (zipped file with my additions)](/downloads/twitter_tools.zip)
-   [Twitter Tools CURL patch](/downloads/twitter_tools_curl_patch_jhoover_2007-09-01.diff)

This is not an issue in Alex's code, as he points out in [a recent blog post](http://alexking.org/blog/2007/09/01/twitter-tools-broken "Twitter Tools Broken - Alex King's post"). This is an issue with Twitter's infrastructure, which [users are noticing more](http://blogsearch.google.com/blogsearch?q=twitter+problems "Twitter problems blog search on Google") as the service has grown. Scaling web apps/services is hard. I'll have a post on that in the not so distant future.
