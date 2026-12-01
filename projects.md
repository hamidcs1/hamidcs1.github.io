---
layout: default
title: Projects
nav_label: Projects
permalink: /projects/
---

<div class="container projects-page">
<div class="page-header">
<h1 class="page-title"><span class="prompt-symbol">&gt;</span> Projects</h1>
<p class="page-desc">// Hands-on labs and write-ups: what I built, what broke, and how I fixed it.</p>
</div>

{% assign all_projects = site.projects | sort: "date" | reverse %}
{% if all_projects.size > 0 %}
<div class="projects-list">
{% for project in all_projects %}
{% assign thumb = project.thumbnail %}
<article class="project-row">
<a href="{{ project.url | relative_url }}" class="row-thumb-link" tabindex="-1" aria-hidden="true">
{% if thumb %}
<img src="{{ thumb | relative_url }}" alt="{{ project.title }}" class="project-thumb row-thumb" loading="lazy">
{% else %}
<div class="project-thumb-placeholder row-thumb" aria-hidden="true"><span class="thumb-prompt">&gt;_</span></div>
{% endif %}
</a>
<div class="row-content">
<time class="row-date" datetime="{{ project.date | date_to_xmlschema }}">{{ project.date | date: "%Y-%m-%d" }}</time>
<div class="row-body">
<h2 class="row-title">
<a href="{{ project.url | relative_url }}">{{ project.title }}</a>
</h2>
<p class="row-summary">{{ project.summary }}</p>
{% if project.tags and project.tags.size > 0 %}
<div class="tag-list">
{% for tag in project.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
</div>
{% endif %}
</div>
</div>
</article>
{% endfor %}
</div>
{% else %}
<p class="empty-placeholder">// nothing here yet, first write-ups coming soon</p>
{% endif %}
</div>
