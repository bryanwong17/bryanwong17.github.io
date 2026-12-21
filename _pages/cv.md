---
layout: research
title: CV
description: Curriculum vitae of Bryan Wong.
permalink: /cv/
cv_pdf: 202612_Bryan_CV.pdf # built from main.tex with: bin/cv 202612_Bryan_CV
cv_updated: December 2026
cv_pages: 2
---

{% assign pdf = page.cv_pdf | prepend: '/assets/pdf/' | relative_url | bust_file_cache %}

<div class="section-heading page-heading">
  <h1>Curriculum vitae</h1>
  <a class="direction" href="{{ pdf }}" download="{{ page.cv_pdf }}">{% include research/icon.liquid name='download' %} Download CV (PDF)</a>
</div>
<p class="page-note">Last updated in {{ page.cv_updated }}.</p>
<div class="cv-preview">
  {% for n in (1..page.cv_pages) %}
    {% assign i = n | minus: 1 %}
    <figure>
      <div class="cv-page">
        <img src="{{ '/assets/img/cv/page-' | append: n | append: '.webp' | relative_url | bust_file_cache }}" alt="CV page {{ n }}. Download the PDF above for selectable text." width="1800" height="2330" loading="lazy">
        {% for link in site.data.cv_links[i] %}
          <a href="{{ link.url }}" target="_blank" rel="noopener" title="{{ link.url | remove: 'mailto:' | escape }}" aria-label="{{ link.text | escape }}: {{ link.url | remove: 'mailto:' | remove: 'https://' | remove: 'http://' | escape }}" style="left:{{ link.left }}%;top:{{ link.top }}%;width:{{ link.width }}%;height:{{ link.height }}%"></a>
        {% endfor %}
      </div>
      <figcaption>Page {{ n }} of {{ page.cv_pages }}</figcaption>
    </figure>
  {% endfor %}
</div>
