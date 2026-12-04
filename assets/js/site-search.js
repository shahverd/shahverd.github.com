(function () {
  'use strict';

  var root = document.querySelector('[data-search-root]');
  if (!root) return;

  var form = root.querySelector('.site-search-form');
  var input = root.querySelector('.site-search-input');
  var panel = root.querySelector('.site-search-results');
  var list = root.querySelector('.site-search-results-list');
  var status = root.querySelector('[data-search-status]');
  var closeButton = root.querySelector('.site-search-close');
  var documents = null;
  var loading = null;
  var debounceTimer = null;

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[ۀة]/g, 'ه')
      .replace(/[ًٌٍَُِّْـٰ]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function loadIndex() {
    if (documents) return Promise.resolve(documents);
    if (loading) return loading;
    loading = fetch((root.getAttribute('data-index-url') || '/search.json'), { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('Search index could not be loaded');
        return response.json();
      })
      .then(function (data) {
        documents = data.map(function (doc) {
          var title = normalize(doc.title);
          var description = normalize(doc.description);
          var content = normalize(doc.content);
          var metadata = normalize([doc.tags, doc.categories].join(' '));
          return Object.assign({}, doc, {
            _title: title,
            _description: description,
            _content: content,
            _metadata: metadata,
            _all: [title, description, metadata, content].join(' ')
          });
        });
        return documents;
      });
    return loading;
  }

  function openPanel() {
    panel.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function closePanel() {
    panel.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function excerptFor(doc, query) {
    var text = String(doc.description || doc.content || '').replace(/\s+/g, ' ').trim();
    if (!text) return '';
    var normalized = normalize(text);
    var position = normalized.indexOf(query.split(' ')[0]);
    if (position > 65) text = '…' + text.slice(Math.max(0, position - 65));
    return text.slice(0, 170) + (text.length > 170 ? '…' : '');
  }

  function renderResults(query) {
    var terms = normalize(query).split(' ').filter(Boolean);
    if (!terms.length) {
      status.textContent = 'Start typing to search';
      list.innerHTML = '';
      return;
    }

    openPanel();
    status.textContent = 'Searching…';
    loadIndex().then(function (items) {
      var matches = items.map(function (doc) {
        var score = 0;
        var matchedTerms = 0;
        terms.forEach(function (term) {
          var found = false;
          if (doc._title.indexOf(term) !== -1) { score += 12; found = true; }
          if (doc._description.indexOf(term) !== -1) { score += 5; found = true; }
          if (doc._metadata.indexOf(term) !== -1) { score += 4; found = true; }
          if (doc._content.indexOf(term) !== -1) { score += 1; found = true; }
          if (found) matchedTerms += 1;
        });
        return { doc: doc, score: score, matchedTerms: matchedTerms };
      }).filter(function (item) { return item.score > 0 && item.matchedTerms === terms.length; })
        .sort(function (a, b) { return b.score - a.score || a.doc.title.localeCompare(b.doc.title); })
        .slice(0, 8);

      status.textContent = matches.length ? matches.length + ' result' + (matches.length === 1 ? '' : 's') : 'No results found';
      list.innerHTML = matches.map(function (item) {
        var doc = item.doc;
        return '<li><a class="site-search-result" href="' + escapeHtml(doc.url) + '">' +
          '<span class="site-search-result-title">' + escapeHtml(doc.title) + '</span>' +
          '<span class="site-search-result-description">' + escapeHtml(excerptFor(doc, normalize(query))) + '</span>' +
          '</a></li>';
      }).join('');
    }).catch(function () {
      status.textContent = 'Search is temporarily unavailable';
      list.innerHTML = '<li class="site-search-empty">Please try again after reloading the page.</li>';
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var firstResult = list.querySelector('a');
    if (firstResult && !panel.hidden) window.location.href = firstResult.href;
    else renderResults(input.value);
  });

  input.addEventListener('input', function () {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(function () { renderResults(input.value); }, 140);
  });

  input.addEventListener('focus', function () {
    if (input.value.trim()) renderResults(input.value);
  });

  closeButton.addEventListener('click', closePanel);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closePanel();
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      input.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (!root.contains(event.target)) closePanel();
  });
}());
