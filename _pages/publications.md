---
layout: research
title: Publications
description: Conference papers, journal articles and preprints by Bryan Wong.
permalink: /publications/
---

<div class="section-heading page-heading">
  <h1>{{ page.title }}</h1>
  <a class="direction" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar {% include research/icon.liquid name='external' %}</a>
</div>
<p class="page-note">Citation counts from <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>, updated {{ site.data.scholar.updated | date: '%-d %B %Y' }}.</p>
{% assign years = site.publications | sort: 'date' | reverse | group_by_exp: 'paper', "paper.date | date: '%Y'" %}
{% for year in years %}
<section class="catalogue by-year">
  <h2>{{ year.name }}</h2>
  <div>
    {% for paper in year.items %}
      {% include research/publication-card.liquid paper=paper %}
    {% endfor %}
  </div>
</section>
{% endfor %}
