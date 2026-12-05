---
layout: resume
title: Resume
permalink: /resume/
description: Résumé of Mostafa Shahverdy, Senior Software Engineer with 15+ years of experience in backend development and application security.
comments: false
resume:
  name_first: MOSTAFA
  name_last: SHAHVERDY
  role: Senior Software Engineer, Application Security
  focus: Backend Engineering · Application Security · Automation · Cloud Infrastructure
  # Phone is intentionally not shown on the public page (spam/scraping). Uncomment to show it again.
  # phone: '+98 (918) 750-5369'
  # phone_url: 'tel:+989187505369'
  email: shahverdy.m@gmail.com
  github: https://github.com/shahverd
  linkedin: https://www.linkedin.com/in/shahverd
  # Optional: put a real PDF in the repo (e.g. /assets/files/mostafa-shahverdy-cv.pdf) and uncomment.
  # When set, the page links to it instead of opening the print dialog.
  # pdf: /assets/files/mostafa-shahverdy-cv.pdf
  experience:
    - company: Bank Saderat Iran
      subtitle: Senior Software Engineer, Application Security · Hamedan, Iran
      date: 2014 – Present
      bullets:
        - Assess the security of web applications, APIs, and internal services through vulnerability analysis and source-code and architecture review; report findings and support development teams through remediation.
        - Developed an in-house tool for automated application scanning and security assessment, complemented by manual testing with Burp Suite, curl, and other tools.
        # TODO: add numbers where you can, e.g. number of branches/users, time saved per loan or recovery check, fraud cases flagged, applications assessed, vulnerabilities found.
        - Independently designed and built internal banking automation used by employees across multiple branches, including a Python-based loan disbursement workflow and debt-recovery tool (which checks debtor and guarantor account balances), a fraud-detection solution, and a range of smaller utilities.
        - Designed and built a large Go application for bulk calculation of custom interest on high-balance provincial accounts, handling many customer-specific interest contract types that the core banking system does not compute.
        - Owned the full delivery cycle of these tools, from operational requirements and approach selection to implementation, testing, deployment, and support.
        - Applied security-conscious dependency management and favored minimal, maintainable implementations in an environment with strict software approval requirements.
    - company: M-TND
      # TODO: confirm the engagement type (contract / part-time). It overlaps with the bank role, so it should say so.
      subtitle: Remote Software Engineer (Part-time, alongside Bank Saderat role) · Belfast, United Kingdom
      date: 2016 – 2018 | 2020 – 2022
      bullets:
        - Primary engineer on *EyeSignUp CRM*, a commercial customer relationship management product built with PHP, MySQL, AngularJS, and the LAMP stack.
        - Worked with stakeholders to clarify requirements and deliver product functionality.
        - Owned maintenance, CI/CD, and deployment; coordinated the work of a junior frontend developer.
    - company: Freelance Software Developer
      subtitle: Web Development & WordPress Solutions
      date: 2012 – 2014
      bullets:
        - Delivered client websites and custom WordPress plugins, managing each project independently from requirements through delivery and follow-up changes.
    - company: Bu-Ali Sina University
      subtitle: Programmer · Hamedan, Iran
      date: 2009 – 2012
      bullets:
        - Built a PHP application for exploring a Persian ICT lexical database of 30,000+ terms and semantic relationships for the collaborative *ICTWordnet* academic project, and contributed to the database itself.
        - Implemented and experimentally validated an error-control algorithm for video streaming, based on *Error Control for Video Streaming with Small Data Units* (Korhonen and Frossard).
        - Teaching assistant for Computer Networks and Internet Engineering.
    - company: Telecommunication Company of Hamedan
      subtitle: Programmer · Hamedan, Iran
      date: 2008 – 2009
      bullets:
        - Developed a PHP application to manage BTS maintenance activities and coordinate technician visits to network sites.
  skills:
    - name: Languages
      value: Python, JavaScript, Go, SQL
    - name: Backend & Web
      value: Backend development, REST API design, web applications
    - name: Architecture & Engineering
      value: Modular and layered architecture, SOLID principles, design patterns, code review
    - name: Cloud & Infrastructure
      value: AWS (EC2, S3, Lambda, Lightsail), Linux, Docker, Docker Compose
    - name: Databases & Delivery
      value: PostgreSQL, MySQL, Git, CI/CD, deployment automation
    - name: Quality & Security
      value: Application security assessment, API security, vulnerability analysis, source-code review, Burp Suite, curl, custom security tooling, unit and integration testing
    - name: AI-Assisted Development
      value: AI coding assistants for design, implementation, and code review
  projects:
    # TODO: add install counts or users to descriptions if they are decent.
    - name: Typist
      url: https://chromewebstore.google.com/detail/typist-%D8%AA%D8%A7%DB%8C%D9%BE%D8%B3%D8%AA/lkdccdhdmdolnlhdebnmjfeieamofadf
      description: Chrome extension for practicing Persian touch typing.
      stack: JavaScript
    - name: Shamsi Calendar Add-on
      url: https://shamsical.ir/website/
      description: Google Workspace Calendar add-on providing Persian (Shamsi) calendar functionality.
    - name: Js-Injector
      url: https://github.com/shahverd/js-injector
      description: Chrome extension for injecting custom JavaScript into websites.
      stack: JavaScript
  education:
    # TODO: optionally add a thesis: "thesis: <title>" under the M.Sc. entry.
    - institution: Payame Noor University
      degree: M.Sc. in Computer Engineering · 2018
      field: Software Engineering
    - institution: Bu-Ali Sina University
      degree: B.Sc. in Computer Engineering · 2010
      field: Software Engineering
  awards:
    # TODO: add the year to "Employee of the Year".
    - Employee of the Year — Bank Saderat Iran, Hamedan Province.
    - Hamedan ACM Programming Contest — 1st place (2007), 2nd place (2006).
  certificate:
    name: Building Modern Applications on AWS
    url: https://courses.edx.org/certificates/f087d1b81808471caa0bd79d09458e49
  languages:
    - Persian — Native
    - English — Professional Working Proficiency
---
Senior Software Engineer with 15+ years of experience in backend development and application security. At Bank Saderat Iran, independently designed, built, and operated internal automation tools used across multiple branches, alongside security reviews of web applications and APIs. Previously the primary engineer on a commercial CRM product and author of open-source browser extensions. Experienced in taking projects from requirements through deployment and support, favoring minimal, maintainable code and careful dependency management, including in strictly controlled environments, and making productive use of AI coding assistants.
