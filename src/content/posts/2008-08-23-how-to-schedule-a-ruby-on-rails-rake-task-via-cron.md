---
title: "How to Schedule a Ruby on Rails Rake Task Via Cron"
description: "If you ever want to run a Rails Rake task on a schedule via cron, here is the entry you need to make in crontab: /5 cd /var/www/apps/railsapp/ && /usr/local/bin/rake…"
pubDate: 2008-08-23T11:57:01.000Z
updatedDate: 2008-08-23T11:57:01.000Z
categories:
  - "Linux"
tags: []
draft: false
permalink: "how-to-schedule-a-ruby-on-rails-rake-task-via-cron"
wpId: 251
wpSlug: "how-to-schedule-a-ruby-on-rails-rake-task-via-cron"
wpLink: "https://joshuahoover.com/how-to-schedule-a-ruby-on-rails-rake-task-via-cron/"
---
If you ever want to run a Rails Rake task on a schedule via cron, here is the entry you need to make in `[crontab](http://www.foogazi.com/2006/12/07/understand-cron-jobs-in-5-minutes/)`:

`*/5 * * * * cd /var/www/apps/rails_app/ && /usr/local/bin/rake RAILS_ENV=production rake_task:goes_here`

The above snippet will run the given Rails Rake task using the production environment every 5 minutes. Note that you need to first change the directory path to your rails app and then call the rake task. This may all be common knowledge but it was new to me.
