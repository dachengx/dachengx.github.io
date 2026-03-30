---
layout: page
permalink: /explorations/
title: Explorations
description: >
  A collection of exploratory projects beyond my primary research.
  These efforts reflect my curiosity about a wide range of physics, engineering, and computation.
nav: true
nav_order: 4
---

{% assign explorations = site.explorations | sort: 'date' | reverse %}
{% for item in explorations %}

<div class="d-flex flex-column flex-sm-row align-items-start mb-4">
  {% if item.thumbnail %}
  <img src="{% if item.thumbnail contains '://' %}{{ item.thumbnail }}{% else %}/{{ item.thumbnail }}{% endif %}"
       class="img-fluid rounded z-depth-1 flex-shrink-0 align-self-center mr-sm-4 mb-3 mb-sm-0" width="200" alt="{{ item.title }}">
  {% endif %}
  <div>
    <h5 class="mb-1"><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h5>
    {% if item.date %}<small class="text-muted">{{ item.date | date: "%Y.%m" }}</small>{% endif %}
    <p class="mt-1 mb-1">{{ item.description }}</p>
  </div>
</div>
{% endfor %}
