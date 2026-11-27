---
layout: profile
permalink: /
title: Beizhen Tang
excerpt: Beizhen Tang studies how digital technologies and information environments shape governance and civic participation.
redirect_from:
  - /about/
  - /about.html
---

<section class="profile-hero" aria-labelledby="profile-name">
  <div class="profile-shell hero-inner">
    <div class="hero-copy">
      <p class="profile-field">Computational social science</p>
      <h1 id="profile-name">{{ site.author.name | escape }}</h1>
      <p class="hero-lead">I study how digital technologies and information environments shape governance and civic participation.</p>
      <p class="education">
        <strong>Master of Social Sciences in Social Data Analytics</strong>
        <span>Faculty of Social Sciences, The University of Hong Kong</span>
      </p>
      <div class="hero-actions">
        <a class="primary-link" href="{{ '/publications/' | relative_url }}">View publications</a>
        {% if site.author.email %}
          <a class="text-link" href="mailto:{{ site.author.email | escape }}">Email me</a>
        {% endif %}
      </div>
    </div>
    <figure class="profile-portrait">
      <img src="{{ '/images/beizhen-tang.webp' | relative_url }}" alt="Portrait of {{ site.author.name | escape }}" fetchpriority="high" decoding="async">
    </figure>
  </div>
</section>

<section class="profile-shell content-section research" id="research" aria-labelledby="research-heading">
  <div class="research-overview">
    <h2 id="research-heading">Research</h2>
    <p>I use machine learning, media data analysis, and social network analysis to study technology and society.</p>
  </div>
  <div class="research-topics">
    <div class="research-topic">
      <h3>Digital governance</h3>
      <p>How smart cities and digital village initiatives shape digital inclusion and participation in local governance.</p>
    </div>
    <div class="research-topic">
      <h3>AI, media, and politics</h3>
      <p>How news media frame AI across countries, and how digital information environments shape political behavior.</p>
    </div>
  </div>
</section>

{% assign journal_articles = site.publications | where: 'category', 'manuscripts' | sort: 'date' | reverse %}
{% if journal_articles.size > 0 %}
  <section class="featured-work content-section" aria-labelledby="selected-heading">
    <div class="profile-shell">
      <header class="section-heading">
        <h2 id="selected-heading">Selected publications</h2>
        <a class="text-link" href="{{ '/publications/' | relative_url }}">All publications</a>
      </header>
      {% include profile-publications.html items=journal_articles count=2 %}
    </div>
  </section>
{% endif %}
