---
layout: research
title: News
description: Papers, awards and talks by Bryan Wong.
permalink: /news/
---

<div class="page-heading">
  <h1>{{ page.title }}</h1>
</div>
{% assign years = site.news | sort: 'date' | reverse | group_by_exp: 'item', "item.date | date: '%Y'" %}
{% for year in years %}
<section class="catalogue">
  <h2>{{ year.name }}</h2>
  <ul class="rows">
    {% for item in year.items %}
      <li>
        <time datetime="{{ item.date | date: '%Y-%m' }}">{{ item.date | date: '%B' }}</time>
        <div>{{ item.content | markdownify }}</div>
      </li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
