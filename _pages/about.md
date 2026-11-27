---
layout: profile
permalink: /
title: Beizhen Tang
excerpt: Beizhen Tang studies digital technologies, governance, civic participation, the science of science, and demography.
redirect_from:
  - /about/
  - /about.html
---

<section class="profile-hero" id="research" aria-labelledby="profile-name">
  <div class="profile-shell hero-inner">
    <div class="hero-copy">
      <h1 id="profile-name">{{ site.author.name | escape }}</h1>
      <p class="education">
        <strong>Master of Social Sciences in Social Data Analytics</strong>
        <span>The University of Hong Kong</span>
      </p>
      {% if site.author.email or site.author.googlescholar or site.author.orcid %}
        <div class="profile-links" id="contact" role="group" aria-label="Contact and academic profiles">
          {% if site.author.email %}
            <a class="profile-email" href="mailto:{{ site.author.email | escape }}">{{ site.author.email | escape }}</a>
          {% endif %}
          {% if site.author.googlescholar %}
            <a href="{{ site.author.googlescholar | escape }}" target="_blank" rel="noopener">Google Scholar</a>
          {% endif %}
          {% if site.author.orcid %}
            <a href="{{ site.author.orcid | escape }}" target="_blank" rel="noopener">ORCID</a>
          {% endif %}
        </div>
      {% endif %}
      <p class="hero-lead">I study how digital technologies and media shape governance and civic participation. In the science of science, I’m interested in how data access and collaboration influence the questions researchers can pursue. My interests in demography center on how paid work and caregiving affect fertility plans.</p>
    </div>
    <figure class="profile-portrait">
      <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" width="960" height="641" alt="Portrait of {{ site.author.name | escape }}" fetchpriority="high" decoding="async">
    </figure>
  </div>
</section>

{% assign publications = site.publications | sort: 'date' | reverse %}
<section class="publications" id="publications" aria-labelledby="publications-heading">
  <div class="profile-shell">
    <h2 id="publications-heading">Publications</h2>
    <p class="publication-legend">
      <span>* Corresponding author</span>
      <span>† Co-first author</span>
    </p>
    {% include profile-publications.html items=publications %}
  </div>
</section>
