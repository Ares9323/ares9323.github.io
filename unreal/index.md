---
layout: vapor
title: "Unreal Plugins"
theme: unreal
hero_title: "Unreal Plugins"
hero_sub: "Unreal Plugins Documentation"
crumbs:
  - name: Home
    url: /
  - name: Unreal Plugins
---

<p class="lead">Plugins and editor tools for Unreal Engine, sold on Fab. Each one has its own documentation and changelog.</p>

{% assign none = "" | split: "," %}
{% assign items = site.data.unreal | default: none | sort: "name" %}
{% assign soon = items | where: "coming_soon", true %}
{% assign plugins = items | where_exp: "p", "p.kind != 'asset_pack'" | where_exp: "p", "p.kind != 'companion'" | where_exp: "p", "p.coming_soon != true" %}
{% assign packs = items | where: "kind", "asset_pack" | where_exp: "p", "p.coming_soon != true" %}
<h2 class="rows-title">Plugins</h2>
{% include product-rows.html items=plugins cat="unreal" %}
{% if packs.size > 0 %}
<h2 class="rows-title">Asset packs</h2>
{% include product-rows.html items=packs cat="unreal" %}
{% endif %}
{% assign companion = items | where: "kind", "companion" | where_exp: "p", "p.coming_soon != true" %}
{% if companion.size > 0 %}
<h2 class="rows-title">Companion modules</h2>
{% include product-rows.html items=companion cat="unreal" %}
{% endif %}
{% if soon.size > 0 %}
<h2 class="rows-title">Coming soon</h2>
{% include product-rows.html items=soon cat="unreal" %}
{% endif %}
