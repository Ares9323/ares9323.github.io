---
layout: vapor
title: "Bar"
theme: bar
hero_title: "Bar"
hero_sub: "Cocktail Bar"
crumbs:
  - name: Home
    url: /
  - name: "Bar"
---

<h2 class="bar-title">My signature cocktails</h2>

{% for c in site.data.bar %}
<article class="cocktail" id="{{ c.slug }}">
  <div class="cocktail-top">
    <img class="cocktail-icon" src="{{ c.icon }}" alt="" loading="lazy">
    <div class="cocktail-intro">
      <h2>{{ c.name }}</h2>
      <p>{{ c.desc }}</p>
    </div>
  </div>
  <div class="cocktail-cols">
    <div>
      <h3>Ingredients</h3>
      <ul>{% for i in c.ingredients %}<li>{{ i }}</li>{% endfor %}</ul>
    </div>
    <div>
      <h3>Tools</h3>
      <p>{{ c.tools }}</p>
      <h3>Glass</h3>
      <p>{{ c.glass }}</p>
      <h3>Garnish</h3>
      <p>{{ c.garnish }}</p>
    </div>
  </div>
  <h3>Method</h3>
  <p>{{ c.method }}</p>
</article>
{% endfor %}
