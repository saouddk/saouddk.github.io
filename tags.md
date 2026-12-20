---
layout: page
lang: en
permalink: /tags
title: Topics
description: Every post grouped by topic, from AI and security to philosophy and Fakespot.
---

{% assign sorted_tags = site.tags | sort %}
<p class="inline-nav" aria-label="Jump to topic">
{% for tag in sorted_tags %}<a href="#{{ tag[0] | slugify }}">{{ tag[0] }}</a>{% endfor %}
</p>

{% for tag in sorted_tags %}
<section class="entry-section">
<h2 id="{{ tag[0] | slugify }}">{{ tag[0] }}</h2>
<ul class="links">
{% assign tagged = tag[1] | sort: "date" | reverse %}
{% for post in tagged %}
<li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a> <span class="links-meta">({{ post.date | date: "%b&nbsp;%Y" }})</span></li>
{% endfor %}
</ul>
</section>
{% endfor %}
