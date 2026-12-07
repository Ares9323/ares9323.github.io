---
layout: vapor
title: "Apps"
theme: apps
hero_title: "Apps"
hero_sub: "Apps & Tools"
crumbs:
  - name: Home
    url: /
  - name: Apps
---

<p class="lead">Software I built for myself and for others, on Windows and Android. Android apps have their own page and changelog.</p>

{% assign none = "" | split: "," %}
{% assign all = site.data.apps | default: none | sort: "name" %}
{% assign platforms = "windows|android|multi" | split: "|" %}
{% assign titles = "Windows|Android|Multi platform" | split: "|" %}
{% for pl in platforms %}
{% assign items = all | where: "platform", pl %}
{% assign live = items | where_exp: "p", "p.coming_soon != true" %}
{% assign soon = items | where: "coming_soon", true | where_exp: "p", "p.hidden != true" %}
{% if live.size > 0 or soon.size > 0 %}
<h2 class="rows-title">{{ titles[forloop.index0] }}</h2>
{% include product-rows.html items=live cat="apps" %}
{% if soon.size > 0 %}{% include product-rows.html items=soon cat="apps" %}{% endif %}
{% endif %}
{% endfor %}
