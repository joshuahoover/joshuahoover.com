---
title: "Adding tags to a Launchpad bug using launchpadlib"
description: "I found the solution here\") but it was buried a bit in the bug comments. If you ever try something like the code below to append a tag to an existing Launchpad bug using…"
pubDate: 2009-09-04T16:57:54.000Z
updatedDate: 2009-09-04T17:40:30.000Z
categories:
  - "Launchpad"
tags: []
draft: false
permalink: "adding-tags-to-launchpad-using-launchpadlib"
wpId: 568
wpSlug: "adding-tags-to-launchpad-using-launchpadlib"
wpLink: "https://joshuahoover.com/adding-tags-to-launchpad-using-launchpadlib/"
---
I found the solution [here](https://bugs.edge.launchpad.net/launchpadlib/+bug/254901 "appending tags to bug.tags is not supported properly on lp_save()") but it was buried a bit in the bug comments. If you ever try something like the code below to append a tag to an existing Launchpad bug using [launchpadlib](https://help.launchpad.net/API/launchpadlib "launchpadlib help page"), it won't work work. It fails silently.

```
bug = launchpad.bugs[1]
bug.tags.append('new-tag')
bug.lp_save()
```

The solution is to do something like this instead:

```
bug = launchpad.bugs[1]
bug.tags = bug.tags + ['new-tag']
bug.lp_save()
```

Not too bad. Of course, if you try the first approach initially, which seems like it would/should work but fails silently, you could go out of your mind. Sanity returns. :)
