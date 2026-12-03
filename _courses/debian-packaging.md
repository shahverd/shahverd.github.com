---
layout: course
title: "Debian Packaging: From Source to Repository"
course_id: debian-packaging
description: "A practical, hands-on course that takes a Go application from source code to a Debian package and a signed APT repository."
permalink: /courses/debian-packaging/
level: "Beginner to Intermediate"
status: "In progress"
image: images/courses/debian-packaging/cover.png
---

## About this course

Learn how Debian packages are structured, built, tested, and distributed. Throughout the course, we'll develop a small Go command-line application called **Syspeek**, package it for Debian, and publish it through an APT repository managed with **aptly**.

You do not need to create a separate repository for the examples. Commands, configuration snippets, and code are presented directly in the lessons.

## What you'll learn

- Understand the relationship between `dpkg`, APT, and Debian packages.
- Prepare reproducible and isolated package build environments.
- Write Debian packaging metadata and build rules for a Go application.
- Test and validate binary and source packages.
- Create, sign, publish, and use an APT repository with aptly.

## Prerequisites

Basic Linux command-line experience is recommended. Familiarity with Go is helpful, but the relevant application code is introduced as part of the course.
