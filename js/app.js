(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var noMotion = $('noMotion');
  noMotion.checked = store.get('noMotion') === '1';
  function applyMotion() { document.documentElement.classList.toggle('no-motion', noMotion.checked); }
  noMotion.addEventListener('change', function () { store.set('noMotion', noMotion.checked ? '1' : '0'); applyMotion(); });
  applyMotion();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  // Dates are handled as UTC midnight so daylight saving cannot shift a week.
  function day(iso) { var p = iso.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function monday(t) { return t - ((new Date(t).getUTCDay() + 6) % 7) * 864e5; }
  function nice(t) {
    return new Date(t).toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function nzToday() {
    var test = new URLSearchParams(location.search).get('date'); // e.g. ?date=2027-02-03
    if (/^\d{4}-\d{2}-\d{2}$/.test(test || '')) return day(test);
    return day(new Intl.DateTimeFormat('en-CA', { timeZone: 'Pacific/Auckland', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
  }

  function findToday(cfg) {
    var now = nzToday();
    var weekday = (new Date(now).getUTCDay() + 6) % 7; // Monday = 0
    for (var i = 0; i < cfg.terms.length; i++) {
      var t = cfg.terms[i], start = day(t.start), end = day(t.end);
      if (now < start) {
        return { term: t, week: 1, message: 'No school today. Term ' + t.term + ' starts ' + nice(start) + '.' };
      }
      if (now <= end) {
        var week = Math.floor((monday(now) - monday(start)) / (7 * 864e5)) + 1;
        if (week > t.weeks.length) {
          return { term: t, week: null, message: 'Term ' + t.term + ', week ' + week + ': all ' + t.weeks.length + ' story weeks are done. Pick a favourite to revisit.' };
        }
        if (weekday > 4) {
          return { term: t, week: week, message: 'It’s the weekend. See you Monday!' };
        }
        var c = cfg.characters[weekday];
        return { term: t, week: week, character: c, message: c.day + ' with ' + c.name + '. Term ' + t.term + ', week ' + week + '.' };
      }
    }
    return { term: null, message: 'This year’s terms are finished. Update the dates in data/config.json.' };
  }

  function openTerm(cfg, term, week, note) {
    $('dlgTitle').textContent = 'Term ' + term.term + ': ' + term.title;
    $('dlgNote').textContent = (note ? note + ' ' : '') + 'Only Term 1, Week 1 is built so far.';
    var list = $('dlgWeeks');
    list.textContent = '';
    var current = null;
    term.weeks.forEach(function (w, i) {
      var li = el('li', i + 1 === week ? 'is-today' : '');
      li.appendChild(el('strong', '', 'Week ' + (i + 1) + ': ' + w.story));
      var names = /^[\d, ]+$/.test(w.keys)
        ? w.keys.split(', ').map(function (n) { return n + ' ' + cfg.keys[n]; }).join(' · ')
        : w.keys;
      li.appendChild(el('small', '', 'Keys: ' + names));
      li.appendChild(el('small', '', 'Editing: ' + w.editing));
      if (term.term === 1 && i === 0) { [['mon', 'Monday with Tiko'], ['tue', 'Tuesday with Boomer'], ['wed', 'Wednesday with Coco'], ['thu', 'Thursday with Chomp'], ['fri', 'Friday with Major']].forEach(function (d) { var a = el('a', '', 'Open ' + d[1]); a.href = 'day.html?day=' + d[0]; a.style.display = 'block'; li.appendChild(a); }); }
      if (i + 1 === week) current = li;
      list.appendChild(li);
    });
    $('termDialog').showModal();
    if (current) current.scrollIntoView({ block: 'center' });
    else $('termDialog').scrollTop = 0;
  }

  function render(cfg) {
    document.title = cfg.appName;
    $('appName').textContent = cfg.appName;
    var today = findToday(cfg);
    $('todayText').textContent = today.message;

    cfg.characters.forEach(function (c, i) {
      var li = el('li', today.character === c ? 'is-today' : '');
      li.style.setProperty('--c', c.colour);
      li.style.setProperty('--k', c.ink);
      li.style.setProperty('--i', i);
      li.appendChild(el('span', 'day', c.day));
      var img = el('img');
      img.src = 'img/characters/' + c.id + '.webp';
      img.alt = '';
      li.appendChild(img);
      li.appendChild(el('h3', '', c.name));
      li.appendChild(el('p', '', c.strength));
      $('squad').appendChild(li);
    });

    cfg.terms.forEach(function (t) {
      var b = el('button', 'door');
      b.type = 'button';
      var img = el('img');
      img.src = 'img/covers/term' + t.term + '.webp';
      img.alt = '';
      img.width = 960;
      img.height = 540;
      b.appendChild(img);
      b.appendChild(el('span', 'term', 'Term ' + t.term));
      b.appendChild(el('span', 'title', t.title));
      b.appendChild(el('span', 'skill', t.skill));
      b.addEventListener('click', function () {
        openTerm(cfg, t, today.term === t ? today.week : null, '');
      });
      $('doors').appendChild(b);
    });

    $('todayBtn').addEventListener('click', function () {
      if (today.term) openTerm(cfg, today.term, today.week, today.message);
    });
  }

  function fail() {
    var e = $('loadError');
    e.hidden = false;
    e.textContent = 'The term list could not load. Open this site from its web address (GitHub Pages), not by double-clicking the file.';
  }

  if (window.STORY_CONFIG) render(window.STORY_CONFIG);
  else fetch('data/config.json').then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(render).catch(fail);
})();
