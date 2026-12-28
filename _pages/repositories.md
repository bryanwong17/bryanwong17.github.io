---
layout: research
title: Code
description: Code for my papers, with links to each repository and paper.
permalink: /repositories/
---

<div class="section-heading page-heading">
  <h1>{{ page.title }}</h1>
  <a class="direction" href="https://github.com/{{ site.data.socials.github_username }}">GitHub {% include research/icon.liquid name='external' %}</a>
</div>
<p class="page-note">{{ page.description }}</p>
<section class="repos selected">
  {% for repo in site.data.repositories.project_repos %}
    {% assign paper = site.publications | where: 'repo', repo | first %}
    {% assign stats = site.data.github_stats.repos[repo] %}
    <article class="entry feature">
      {% include research/paper-figure.liquid paper=paper sizes='(max-width: 46rem) 90vw, 27rem' %}
      <div>
        <p class="publication-venue">{{ paper.venue }}</p>
        <h3><a href="https://github.com/{{ repo }}">{{ repo | split: '/' | last }}</a></h3>
        <p class="summary">{{ paper.summary | escape }}</p>
        {% if stats %}
          <p class="repo-meta">
            <span>{{ stats.language | default: 'Python' | replace: 'Jupyter Notebook', 'Python' }}</span>
            {% assign stars = stats.stargazers_count | default: 0 %}
            <a href="https://github.com/{{ repo }}/stargazers" data-repo="{{ repo }}" data-one="star" data-many="stars" title="GitHub stars for {{ repo }}"{% if stars == 0 %} hidden{% endif %}>{% include research/icon.liquid name='star' %} <span class="n">{{ stars }}</span> <span class="unit">star{% if stars != 1 %}s{% endif %}</span></a>
            {% if stats.license %}<span>{{ stats.license }}</span>{% endif %}
          </p>
        {% endif %}
        <div class="publication-links">
          <a href="https://github.com/{{ repo }}" aria-label="{{ paper.short }} on GitHub">GitHub {% include research/icon.liquid name='external' %}</a>
          <a href="{{ paper.paperurl | relative_url }}" aria-label="Paper for {{ paper.short }}">Paper {% include research/icon.liquid name='external' %}</a>
          <a class="abstract" href="{{ paper.url | relative_url }}" aria-label="Abstract of {{ paper.short }}">Abstract {% include research/icon.liquid name='right' %}</a>
        </div>
      </div>
    </article>
  {% endfor %}
</section>
