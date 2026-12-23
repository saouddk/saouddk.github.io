---
layout: page
lang: en
navlevel: header
navtitle: research
position: 2
title: Research
permalink: /research
description: Vulnerability disclosures, AI supply-chain research, papers and programs by Saoud Khalifah, including CVE-2026-113999 and CVE-2026-112565 in Apple Model I/O and a TensorFlow Lite heap overflow.
---

<p>I have been finding and reporting vulnerabilities since my teens, and I still do. You cannot defend what you have never taken apart. This page indexes the disclosures, supply-chain research, papers and programs I have worked on.</p>
<nav class="inline-nav research-nav" aria-label="Jump to section">
{% for section in site.data.research %}<a href="#{{ section.id }}">{{ section.title }}</a>{% endfor %}
</nav>
{% for section in site.data.research %}
<section class="entry-section">
<h2 id="{{ section.id }}">{{ section.title }}</h2>
{% if section.intro %}<p class="entry-section-intro">{{ section.intro }}</p>{% endif %}
<ul class="entry-list">
{% for item in section.items %}
<li class="entry">
<span class="entry-title">{% if item.post %}<a href="{{ item.post | relative_url }}">{{ item.title | escape }}</a>{% else %}{{ item.title | escape }}{% endif %}</span> <span class="links-meta">({{ item.where }}, {{ item.date | replace: " ", "&nbsp;" }})</span>
{% if item.note %}<span class="entry-note">{{ item.note }}</span>{% endif %}
{% if item.links %}<span class="entry-links">{% for link in item.links %}<a href="{% if link.url contains '://' %}{{ link.url }}{% else %}{{ link.url | relative_url }}{% endif %}">{{ link.label }}</a>{% endfor %}</span>{% endif %}
</li>
{% endfor %}
</ul>
{% if section.footer %}<p class="entry-section-footer">{{ section.footer }}</p>{% endif %}
</section>
{% endfor %}
<p class="entry-contact">Found something in my work, or want to coordinate a disclosure? Reach me on <a href="https://www.linkedin.com/in/saoud-khalifah/">LinkedIn</a> or <a href="https://x.com/SaoudKhalifah">X</a>.</p>
