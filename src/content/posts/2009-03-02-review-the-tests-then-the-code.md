---
title: "Review The Tests, Then The Code"
description: "Last week I was talking with one of the developers at work and he was telling me about improvements his team was making in regards to (informal/desk check) code reviews. I told…"
pubDate: 2009-03-02T02:47:18.000Z
updatedDate: 2009-03-02T02:47:18.000Z
categories:
  - "Agile"
  - "Software Development"
tags: []
draft: false
permalink: "review-the-tests-then-the-code"
wpId: 456
wpSlug: "review-the-tests-then-the-code"
wpLink: "https://joshuahoover.com/review-the-tests-then-the-code/"
---
![magnifying-glass](/images/wp/2009/03/magnifying-glass.png "magnifying-glass")

Last week I was talking with [one of the developers at work](http://jlorenzen.blogspot.com "James Lorenzen's Blog") and he was telling me about improvements his team was making in regards to (informal/desk check) code reviews. I told him that was great and then followed that up with a recommendation on how to improve even more.  Next time there is a code review, start with the tests. This will do two things: 1) Stress the importance of having tests 2) Make the review go quicker, as the tests will either be there and make the intent of the code clear or they won't be there and the review is postponed until tests are in place.

I know [I'm not the first to make this suggestion](http://weblogs.asp.net/rosherove/archive/2007/03/13/test-reviews-vs-code-reviews-some-helpful-tips.aspx "Roy Osherove: Test Reviews Vs. Code Reviews - Some Helpful Tips"), but I felt it was worth repeating. [Code reviews do have value](http://railspikes.com/2008/7/11/testing-is-overrated "uke Francl - Testing is Overrated"), even when you pair program. At least, I think they do. Pair programming provides two sets of eyes on the code at the time of creation, but it's surprising what someone who hasn't seen the code before will find during a review.

Oh, and if reviewing the tests during a code review doesn't make the intent of the code any clearer, then I suggest the team investigate [behavior driven development](http://en.wikipedia.org/wiki/Behavior_Driven_Development "Wikipedia entry on BDD") (BDD). I'm becoming quite partial to the [Cucumber framework](http://wiki.github.com/aslakhellesoy/cucumber "Cucumber on github") for BDD, as I like it's emphasis on user stories with acceptance tests/examples written in plain text and backed by executable steps.
