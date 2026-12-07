---
layout: vapor
title: "Blender Add-ons"
theme: blender
hero_title: "Blender Add-ons"
hero_sub: "Blender Add-ons Documentation"
crumbs:
  - name: Home
    url: /
  - name: Blender Add-ons
---

<p class="lead">Add-ons for Blender. Each one has its own documentation and changelog.</p>

{% assign none = "" | split: "," %}
{% assign items = site.data.blender | default: none | sort: "name" %}
{% assign soon = items | where: "coming_soon", true %}
{% assign main = items | where_exp: "p", "p.coming_soon != true" %}
{% if soon.size > 0 %}<h2 class="rows-title">Add-ons</h2>{% endif %}
{% include product-rows.html items=main cat="blender" %}
{% if soon.size > 0 %}
<h2 class="rows-title">Coming soon</h2>
{% include product-rows.html items=soon cat="blender" %}
{% endif %}
