---
layout: profile
permalink: /
title: Beizhen Tang
excerpt: Beizhen Tang’s research and publications on institutions, digital technologies, and society.
redirect_from:
  - /about/
  - /about.html
---

<section class="profile-hero" id="profile" aria-labelledby="profile-name">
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
    </div>
    <figure class="profile-portrait">
      <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" width="960" height="641" alt="Portrait of {{ site.author.name | escape }}" fetchpriority="high" decoding="async">
    </figure>
  </div>
</section>

<section class="research" id="research" aria-labelledby="research-heading">
  <div class="profile-shell">
    <h2 id="research-heading">Research</h2>
    <p class="research-overview">I study how institutions and digital technologies shape whose knowledge informs decisions and what people can do with the resources available to them. My work draws on survey research and computational methods to examine how these processes vary across communities and countries.</p>
    <ul class="research-topics">
      <li>
        <h3>Computational journalism and generative search</h3>
        <p>I use large-scale text analysis to examine how news outlets across 130 countries frame AI’s benefits and risks. This work has led me to ask which news sources generative search systems cite, what evidence and context they preserve, and how readers judge whether that evidence supports a claim.</p>
      </li>
      <li>
        <h3>Digital governance and civic participation</h3>
        <p>My research on smart cities found that greater digital development was associated with higher interpersonal trust and lower civic participation. My work on rural women’s participation in local governance has led me to ask when opportunities to participate give residents a say in local decisions.</p>
      </li>
      <li>
        <h3>Scientific resilience and knowledge production</h3>
        <p>I study which questions scientists can still pursue when they lose access to essential data, and how prior experience with alternative datasets and collaboration networks helps them continue their research.</p>
      </li>
      <li>
        <h3>Work, gender, and family decisions</h3>
        <p>I have examined how working conditions relate to fertility intentions. I am interested in how the division of paid work and unpaid care shapes the family plans people make and whether they can carry them out.</p>
      </li>
    </ul>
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
