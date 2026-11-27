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
      <p class="hero-lead">I study how digital technologies and media shape governance and civic participation. In the science of science, I’m interested in how data access and collaboration influence the questions researchers can pursue. My interests in demography center on how paid work and caregiving affect fertility plans.</p>
      <p class="education">
        <strong>Master of Social Sciences in Social Data Analytics</strong>
        <span>The University of Hong Kong</span>
      </p>
    </div>
    <figure class="profile-portrait">
      <img src="{{ '/images/beizhen-tang.webp' | relative_url }}" width="960" height="641" alt="Portrait of {{ site.author.name | escape }}" fetchpriority="high" decoding="async">
    </figure>
  </div>
</section>

{% assign publications = site.publications | sort: 'date' | reverse %}
<section class="publications" id="publications" aria-labelledby="publications-heading">
  <div class="profile-shell">
    <h2 id="publications-heading">Publications</h2>
    {% include profile-publications.html items=publications %}
  </div>
</section>
