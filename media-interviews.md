---
layout: page
lang: en
navlevel: header
navtitle: press
position: 3
title: Press
permalink: /press
description: Interviews and coverage of Saoud Khalifah in The New York Times, The Wall Street Journal, The Washington Post, the Financial Times and WIRED, and on CNBC, the BBC, Good Morning America and more.
---

{% assign press = site.data.press %}
{% assign tv_count = press.video.size | plus: press.tv.size %}
{% assign print_years = press.print | group_by_exp: "item", "item.date | slice: -4, 4" %}
<p>Interviews, broadcast segments and coverage since 2015, from fake reviews and marketplace fraud at Fakespot to AI security at Ciphero.</p>
<p class="inline-nav" aria-label="Jump to section">
<span><a href="#video">Television and video</a> ({{ tv_count }})</span>
<span><a href="#print">Print and online</a> ({{ press.print.size }})</span>
<span><a href="#audio">Podcasts and radio</a> ({{ press.audio.size }})</span>
<span><a href="#profiles">Profiles and recognition</a> ({{ press.profiles.size }})</span>
</p>
<section class="entry-section">
<h2 id="video">Television and video</h2>
<p><strong>Interview requests:</strong> <a href="https://www.linkedin.com/in/saoud-khalifah/">LinkedIn</a> or <a href="https://x.com/SaoudKhalifah">X</a>. <a href="{{ '/about#bio' | relative_url }}">Short bio</a>, <a href="{{ '/assets/img/sk.jpeg' | relative_url }}" download="saoud-khalifah.jpg">headshot</a> and <a href="{{ '/about#speaking' | relative_url }}">speaking topics</a>.</p>
<div class="press-videos">
{% for item in press.video %}
<figure class="press-video">
{% assign poster_alt = "Saoud Khalifah on " | append: item.outlet %}
{% include youtubeVideoPlayer.html id=item.youtube t=item.start title=item.title poster=item.poster alt=poster_alt play=item.play %}
<figcaption>{{ item.title | escape }} <span class="links-meta">{{ item.outlet }}, {{ item.date }}</span></figcaption>
</figure>
{% endfor %}
</div>
<h3 class="year-title">More television</h3>
<ul class="links">
{% for item in press.tv %}{% include press-entry.html item=item %}{% endfor %}
</ul>
</section>
<section class="entry-section">
<h2 id="print">Print and online</h2>
{% for group in print_years %}
<h3 class="year-title">{{ group.name }}</h3>
<ul class="links">
{% for item in group.items %}{% include press-entry.html item=item %}{% endfor %}
</ul>
{% endfor %}
</section>
<section class="entry-section">
<h2 id="audio">Podcasts and radio</h2>
<ul class="links">
{% for item in press.audio %}{% include press-entry.html item=item %}{% endfor %}
</ul>
</section>
<section class="entry-section">
<h2 id="profiles">Profiles and recognition</h2>
<ul class="links">
{% for item in press.profiles %}{% include press-entry.html item=item %}{% endfor %}
</ul>
</section>
