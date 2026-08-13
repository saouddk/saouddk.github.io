---
layout: page
lang: en
permalink: /tags
title: Topics
description: Every post grouped by topic, from AI and security to philosophy and Fakespot.
---

<div class="tag-index">
  <nav class="tag-cloud" aria-label="Jump to topic">
    {% assign sorted_tags = site.tags | sort %}
    {% for tag in sorted_tags %}
    <a class="tag-cloud-link" href="#{{ tag[0] | slugify }}">{{ tag[0] }} <span class="tag-count">{{ tag[1].size }}</span></a>
    {% endfor %}
  </nav>

  {% for tag in sorted_tags %}
  <section class="tag-group">
    <h2 id="{{ tag[0] | slugify }}">{{ tag[0] }}</h2>
    <ul class="tag-post-list">
      {% assign tagged = tag[1] | sort: "date" | reverse %}
      {% for post in tagged %}
      <li>
        <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
        <span class="tag-post-date">{{ post.date | date: "%b %Y" }}</span>
        {% if post.description %}<span class="tag-post-desc">{{ post.description | escape }}</span>{% endif %}
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endfor %}
</div>
