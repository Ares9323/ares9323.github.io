---
layout: vapor
title: "D&D"
theme: dnd
hero_title: "D&D"
hero_sub: "Tabletop Tools"
crumbs:
  - name: Home
    url: /
  - name: "D&D"
---

<p class="lead">Tools for running the table and a homebrew adventure, all for D&amp;D 5e.</p>

{% assign none = "" | split: "," %}
{% assign items = site.data.dnd | default: none | sort: "name" %}
{% assign soon = items | where: "coming_soon", true %}
{% assign main = items | where_exp: "p", "p.coming_soon != true" %}
{% if main.size > 0 %}
{% include product-rows.html items=main cat="dnd" %}
{% endif %}
{% if soon.size > 0 %}
<h2 class="rows-title">Coming soon</h2>
{% include product-rows.html items=soon cat="dnd" %}
{% endif %}
