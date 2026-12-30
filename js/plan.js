/* Printable lesson plans. plan.html?week=1 or plan.html?term=1
   Story titles, learn boxes and tasks come from the week data, so plans match the lessons. */
(function () {
  'use strict';

  var STATEMENT = 'National Curriculum Statement 2026, English, Writing, Years 4–6';

  // What the data files cannot know. Add an entry when you add a week.
  var WEEKS = {
    1: {
      intention: 'We are learning to identify subjects, verbs, adjectives, adverbs, joining words and similes, and use them in our writing.',
      own: 'I can write a sentence with a subject, a strong verb and a simile.',
      words: ['paddock', 'wharf', 'glared'],
      knowledge: [
        'Clauses contain a subject and a verb, while adverbial phrases do not.',
        'A simile is a comparison between two things using ‘like’ or ‘as’.',
        'Editing includes checking for correct spelling.'
      ],
      practice: ['Expanding sentences using adverbial phrases'],
      sequence: [
        'Day 1 (model): introduce the sheet and key. Think aloud with one example of each key before students hunt. Allow 20 minutes.',
        'Days 2–4 (guided): students take over one more step each day. Explain during marking.',
        'Day 5 (check): no hints. Students self-mark and you collect the sheets.'
      ],
      character: 'Aroha (Others): talk about how Major treats the one who signed up.'
    },
    2: {
      intention: 'We are learning to find the verb and its subject, and to end our sentences with the right punctuation.',
      own: 'I can write a sentence with a clear subject and verb, and end it correctly.',
      words: ['bobbed', 'dangled', 'drooped'],
      knowledge: [
        'A fragment is an incomplete sentence because it lacks something important, such as a subject or verb.',
        'Editing includes checking that known punctuation and layout conventions have been used correctly.',
        'Rereading each sentence and paragraph while writing ensures the writing makes sense and sounds right.'
      ],
      practice: ['Making edits to draft paragraphs using known punctuation'],
      sequence: [
        'Days 1–4: students start on their own from the Learn it box. Teach and model subject and verb during marking. On Day 1, recap how to highlight and number.',
        'Day 5 (check): no hints. Students self-mark and you collect the sheets.'
      ],
      character: 'Manaaki: talk about how the tiny girl welcomes Coco in Wednesday’s story, and how we welcome someone new.'
    }
  };

  var TERMS = {
    1: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'A simile is a comparison between two things using ‘like’ or ‘as’.', 'Editing includes checking for correct spelling.'],
    2: ['Independent clauses can stand alone as complete sentences, while dependent clauses cannot.', 'Speech marks (quotation marks) are used to show exactly what someone is saying.'],
    3: ['A metaphor is a direct comparison that says one thing is another.', 'An appositive is a word or phrase that gives more information about a noun by renaming or explaining.', 'A short, simple sentence can add impact and intensity.'],
    4: ['Figurative language is used to purposefully create vivid images and effects that engage the reader.', 'Vivid, emotive, or descriptive language can enhance creative writing and help engage the reader.']
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function list(items) { return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function section(title, html) { return '<h2>' + title + '</h2>' + html; }
  function table(head, rows) {
    return '<table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }
  function quotes(items) { return list(items.map(function (q) { return '“' + esc(q) + '”'; })); }
  var lines = '<div class="line"></div>';
  var source = '<p class="note">Curriculum statements are quoted from the ' + STATEMENT + '. Check the wording against the official document before filing this plan.</p>';

  function keyNames(cfg, nums) { return nums.map(function (n) { return n + ' ' + cfg.keys[n]; }).join(', '); }

  function weekPlan(cfg, n) {
    var w = WEEKS[n], info = cfg.terms[0].weeks[n - 1], days = n === 1 ? window.STORY_DAYS : window.STORY_WEEK2;
    var focus = info.keys.split(', ').map(Number);
    var used = {};
    Object.keys(days).forEach(function (k) { days[k].tasks.forEach(function (t) { used[t.k] = 1; }); });
    var review = Object.keys(used).map(Number).filter(function (k) { return focus.indexOf(k) < 0; });
    var rows = ['mon', 'tue', 'wed', 'thu', 'fri'].map(function (k) {
      var d = days[k];
      return ['<b>' + d.day + '</b>', esc(d.title), esc((d.label || 'New') + ': ' + d.heading), esc(d.yourTurn)];
    });
    return '<h1>Term 1, Week ' + n + ': ' + esc(info.story) + '</h1>' +
      '<p class="sub">Years 5–6 English, writing. About 10 minutes independent and 4 minutes marking each day. Editing focus: ' + esc(info.editing.toLowerCase()) + '.</p>' +
      section('Curriculum link', quotes(w.knowledge) + '<p>Teaching practice: ' + w.practice.map(function (p) { return '“' + p + '”'; }).join(', ') + '.</p>') +
      section('Learning intention', '<p>' + w.intention + '</p>') +
      section('Success criteria', list(['I can find it.', 'I can explain how I know, using the test.', w.own])) +
      section('Prior learning', '<p>' + (review.length ? 'Review keys: ' + keyNames(cfg, review) + '.' : 'First week: all keys are new. Check what students already call a noun, a verb and an adjective.') + '</p>') +
      section('Sequence', list(w.sequence) + table(['Day', 'Story', 'Learn it', 'Your turn'], rows)) +
      section('Vocabulary', '<p><b>Features:</b> ' + keyNames(cfg, focus) + '.<br><b>Story words:</b> ' + w.words.join(', ') + '.</p>') +
      section('Differentiation', list([
        '<b>Support:</b> keys 1, 2 and 3 only, or work with a reading partner.',
        '<b>Core:</b> all six keys, five fixes and Your turn.',
        '<b>Extension:</b> replace a verb in the story with a stronger one and justify it.',
        '<b>English language learners:</b> pre-teach ' + w.words.join(', ') + ' and act out the verbs.'
      ])) +
      section('Assessment', '<p>Friday score out of 17 (12 finds and 5 fixes) and the Your turn sentence.' + (n === 1 ? ' Take a 15-minute independent writing sample this week as the baseline.' : '') + '</p>') +
      section('Special character', '<p>Optional. ' + w.character + '</p>') +
      section('Reflection', '<p>What worked</p>' + lines + '<p>Who needs help</p>' + lines + '<p>What changes next week</p>' + lines) +
      source;
  }

  function termPlan(cfg, term) {
    var rows = term.weeks.map(function (w, i) {
      var keys = /^[\d, ]+$/.test(w.keys) ? keyNames(cfg, w.keys.split(', ')) : w.keys;
      return ['<b>' + (i + 1) + '</b>', esc(w.story), esc(keys), esc(w.editing)];
    });
    return '<h1>Term ' + term.term + ' overview: ' + esc(term.title) + '</h1>' +
      '<p class="sub">Years 5–6 English, writing. ' + esc(term.skill) + '. A daily 10 to 15 minute Do Now.</p>' +
      section('Curriculum link', quotes(TERMS[term.term])) +
      section('The ten weeks', table(['Week', 'Story focus', 'Focus keys', 'Editing focus'], rows)) +
      section('Every day', '<p>Learn it, read, hunt 12 features across 6 keys, fix 5 mistakes, write one sentence, then mark together.' +
        (term.term > 1 ? ' Each day has the focus keys plus review keys.' : '') + '</p>') +
      section('Evidence of impact', list([
        term.term === 1 ? '<b>Baseline:</b> a 15-minute independent writing sample in Week 1.' : '<b>Compare with:</b> last term’s end-of-term writing sample.',
        '<b>Checkpoint:</b> the same kind of task at the end of this term.',
        '<b>Count:</b> which keys each student now uses correctly in their own writing.',
        '<b>Act:</b> note who needs a small group and what you changed.'
      ]) + lines + lines + lines) +
      source;
  }

  function link(text, query, current) {
    var a = document.createElement('a');
    a.className = 'btn';
    a.href = 'plan.html?' + query;
    a.textContent = text;
    if (current) a.setAttribute('aria-current', 'page');
    document.getElementById('planLinks').appendChild(a);
  }

  function render(cfg) {
    var q = new URLSearchParams(location.search);
    var week = +q.get('week'), termNo = +q.get('term');
    var term = cfg.terms.filter(function (t) { return t.term === termNo; })[0];
    if (!term && !WEEKS[week]) week = 1;
    Object.keys(WEEKS).forEach(function (n) { link('Week ' + n, 'week=' + n, !term && +n === week); });
    cfg.terms.forEach(function (t) { link('Term ' + t.term + ' overview', 'term=' + t.term, term === t); });
    var box = document.getElementById('plan');
    box.innerHTML = term ? termPlan(cfg, term) : weekPlan(cfg, week);
    document.title = box.querySelector('h1').textContent;
  }

  document.getElementById('print').onclick = function () { window.print(); };
  function fail() { document.getElementById('plan').textContent = 'The plan could not load. Open this site from its web address, not by double-clicking the file.'; }
  if (window.STORY_CONFIG) render(window.STORY_CONFIG);
  else fetch('data/config.json').then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(render).catch(fail);
})();
