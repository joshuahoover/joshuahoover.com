---
title: "Shared: Do I Need an API Gateway if I Use a Service Mesh?"
description: "I believe the confusion arises because the following: - there is overlap in technologies used (proxies) - there is overlap in capabilities (traffic control, routing, metric…"
pubDate: 2020-01-29T19:54:56.000Z
updatedDate: 2020-01-29T19:54:57.000Z
categories:
  - "Shared"
tags:
  - "shared"
draft: false
permalink: "shared-do-i-need-an-api-gateway-if-i-use-a-service-mesh"
wpId: 5424
wpSlug: "shared-do-i-need-an-api-gateway-if-i-use-a-service-mesh"
wpLink: "https://joshuahoover.com/shared-do-i-need-an-api-gateway-if-i-use-a-service-mesh/"
---
> I believe the confusion arises because the following:
> 
> -   there is overlap in technologies used (proxies)
> -   there is overlap in capabilities (traffic control, routing, metric collection, security/policy enforcement, etc.)
> -   a belief that “service mesh” replaces API management
> -   a misunderstanding of the capabilities of a service mesh
> -   some service meshes have their own gateways
> 
> The last bullet is especially confusing to the discussion.

– [Christian Posta: Do I Need an API Gateway if I Use a Service Mesh?](https://blog.christianposta.com/microservices/do-i-need-an-api-gateway-if-i-have-a-service-mesh/) Good post, especially relevant for my current work where we're deep diving into Kubernetes/Istio land. Previously, I was working on products that had an API Gateway as a main component. I noticed right away a lot of overlap between what Istio provides and products like Apigee, Kong, etc. provide as API Gateways. Confusing. Christian's post helps identify the overlaps while digging into the differences. -Josh
