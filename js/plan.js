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
    },
    3: {
      intention: 'We are learning to use adjectives and similes to help our reader picture things, and to put commas in lists.',
      own: 'I can write a sentence with an adjective or a simile, and use commas correctly in a list.',
      words: ['platform', 'vanished', 'familiar'],
      knowledge: [
        'A simile is a comparison between two things using ‘like’ or ‘as’.',
        'Editing includes checking that known punctuation and layout conventions have been used correctly.',
        'Rereading each sentence and paragraph while writing ensures the writing makes sense and sounds right.'
      ],
      practice: ['Making edits to draft paragraphs using known punctuation'],
      sequence: [
        'Days 1–4: students start on their own from the Learn it box. Teach and model adjectives, similes and list commas during marking.',
        'Day 5 (check): no hints. Students self-mark and you collect the sheets.'
      ],
      character: 'Aroha (Others): talk about how Major makes room for Mrs Rangi in Friday’s story.'
    },
    4: {
      intention: 'We are learning to use adverbs and adverbial phrases to tell how, when and where, and to check our past tense verbs.',
      own: 'I can write a sentence that tells how, when or where, with the correct past tense verb.',
      words: ['enormous', 'strolled', 'greedily'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'Editing includes checking for correct spelling.', 'Rereading each sentence and paragraph while writing ensures the writing makes sense and sounds right.'],
      practice: ['Expanding sentences using adverbial phrases'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. Model the how, when, where questions and past tense fixes during marking.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Manaaki: talk about how Coco helps her team in her own way.'
    },
    5: {
      intention: 'We are learning to use adverbial phrases to open our sentences, and to put a comma after an opener.',
      own: 'I can start a sentence with an adverbial phrase and put a comma after it.',
      words: ['invention', 'vanished', 'shallows'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Expanding sentences using adverbial phrases', 'Making edits to draft paragraphs using known punctuation'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. Model moving a phrase to the front and adding a comma.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Aroha (Others): talk about how to say sorry, as Chomp could after Thursday’s story.'
    },
    6: {
      intention: 'We are learning to join ideas with and, but, or and so, and to put a comma before but and so when they join two sentences.',
      own: 'I can join two sentences with but or so and put the comma in the right place.',
      words: ['recipe', 'swelled', 'compliments'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Making edits to draft paragraphs using known punctuation'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. Test each comma by covering one side of the joining word.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Aroha (Others): talk about how Mrs Rangi responds when the accident happens.'
    },
    7: {
      intention: 'We are learning to join ideas, to use similes to help our reader picture things, and to choose between its and it’s.',
      own: 'I can write a joined sentence or a simile, and use its and it’s correctly.',
      words: ['lullaby', 'tempting', 'snuggled'],
      knowledge: ['A simile is a comparison between two things using ‘like’ or ‘as’.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Making edits to draft paragraphs using known punctuation'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. Model the “it is / it has” test during marking.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Manaaki: talk about how we care for animals that depend on us.'
    },
    8: {
      intention: 'We are learning to find subjects, verbs and adverbials, and to make our verbs agree with their subjects.',
      own: 'I can write a sentence where the subject and verb agree, and add how or where.',
      words: ['henhouse', 'flock', 'shearing'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Expanding sentences using adverbial phrases'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. Read each fix aloud and ask “one or more than one?”.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Aroha (Others): talk about how Major protects the smallest one.'
    },
    9: {
      intention: 'We are learning to use adjectives, adverbials and joining words, and to use apostrophes correctly.',
      own: 'I can write a detailed sentence and use an apostrophe for owning or for missing letters.',
      words: ['gloopy', 'drooped', 'miserable'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Expanding sentences using adverbial phrases', 'Making edits to draft paragraphs using known punctuation'],
      sequence: ['Days 1–4: students start on their own from the Learn it box. For each apostrophe ask “owning, missing letters or neither?”.', 'Day 5 (check): no hints. Students self-mark and you collect the sheets.'],
      character: 'Aroha (Others): talk about what Major gives up for the others.'
    },
    10: {
      intention: 'We are learning to use everything from this term in our own writing and to edit it carefully.',
      own: 'I can write a sentence with a clear subject and verb, add detail, and check it.',
      words: ['enormous', 'startled', 'assembly'],
      knowledge: ['Clauses contain a subject and a verb, while adverbial phrases do not.', 'A simile is a comparison between two things using ‘like’ or ‘as’.', 'Editing includes checking that known punctuation and layout conventions have been used correctly.'],
      practice: ['Making edits to draft paragraphs using known punctuation'],
      sequence: ['Days 1–4: students work independently and explain their answers during marking.', 'Day 5 (check): no hints. Take the end of term writing sample as well.'],
      character: 'Aroha (Others): talk about why Major shares the star.'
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
    var w = WEEKS[n], info = cfg.terms[0].weeks[n - 1], days = n === 1 ? window.STORY_DAYS : window['STORY_WEEK' + n];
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

  var DAYS = ['mon', 'tue', 'wed', 'thu', 'fri'];
  function dayPlan(cfg, n, k) {
    var w = WEEKS[n], d = (n === 1 ? window.STORY_DAYS : window['STORY_WEEK' + n])[k], p = window.PLAN_DAYS[n][k];
    var model = n === 1 && k === 'mon', check = k === 'fri';
    var text = d.paragraphs.join(' ');
    var answers = d.tasks.map(function (t) {
      var found = [], re = new RegExp('\\{' + t.k + ':([^}]+)\\}', 'g'), m;
      while ((m = re.exec(text))) found.push(esc(m[1]));
      return ['<b>' + t.k + ' ' + esc(t.n) + '</b>', found.join('; '), esc(t.why)];
    });
    var fixes = [], re = /\{([^|}]+)\|([^}]+)\}/g, m;
    while ((m = re.exec(d.fix))) fixes.push([esc(m[1]), esc(m[2])]);
    var how = model ? 'Teacher models first (about 20 minutes): show the sheet and key, and think aloud before students hunt.'
      : check ? 'Check day: no hints. Students work alone, self-mark, and you collect the sheets.'
      : n === 1 ? 'Guided: students take over one more step than yesterday.'
      : 'Students start on their own from the Learn it box.';
    return '<article class="lesson"><h1>' + d.day + ': ' + esc(d.title) + '</h1>' +
      '<p class="sub">Term 1, Week ' + n + '. ' + how + '</p>' +
      section('Learning intention', '<p>We are learning to ' + p[0] + '.</p>') +
      section('Curriculum link', quotes([w.knowledge[p[5]]])) +
      section('Success criteria', list(['I can find the features in today’s story.', 'I can explain one answer using the test.', 'I can do this: ' + esc(d.yourTurn)])) +
      section('Teach', list(['<b>Learn it:</b> ' + d.learn, '<b>Model:</b> ' + p[1], '<b>Watch for:</b> ' + p[2], '<b>Story words:</b> ' + p[3] + '.'])) +
      section('Lesson flow', table(['Time', 'What happens'], [
        [model ? '8 min' : '0.5 min', model ? 'Introduce the sheet, key, highlighting and numbering.' : 'Read the Learn it box.'],
        ['1.5 min', 'Read the story quietly.'], ['5 min', 'Hunt for the 12 answers.'], ['2 min', 'Fix the 5 mistakes.'], ['1 min', 'Your turn.'],
        ['1 min', 'Read the story aloud. Ask what was funny.'], ['3 min', 'Mark, explain, and hear one or two sentences.']])) +
      section('Answers', table(['Key', 'Answer', 'Why'], answers)) +
      section('Fix it', table(['Mistake', 'Correction'], fixes)) +
      section('Support and extension', list(['<b>Support:</b> keys 1, 2 and 3 only, or a reading partner. Pre-teach the story words.', '<b>Extension:</b> ' + p[4]])) +
      section('Notes for next time', lines + lines) + '</article>';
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
    var week = +q.get('week'), termNo = +q.get('term'), dayKey = q.get('day');
    var term = cfg.terms.filter(function (t) { return t.term === termNo; })[0];
    if (!term && !WEEKS[week]) week = 1;
    Object.keys(WEEKS).forEach(function (n) { link('Week ' + n, 'week=' + n, !term && +n === week); });
    cfg.terms.forEach(function (t) { link('Term ' + t.term + ' overview', 'term=' + t.term, term === t); });
    var box = document.getElementById('plan');
    if (!term) {
      var nav = document.getElementById('planLinks');
      nav.appendChild(document.createElement('br'));
      link('Whole week', 'week=' + week, !dayKey);
      DAYS.forEach(function (k) { link(k.charAt(0).toUpperCase() + k.slice(1), 'week=' + week + '&day=' + k, dayKey === k); });
      link('All 5 lessons', 'week=' + week + '&day=all', dayKey === 'all');
    }
    box.innerHTML = term ? termPlan(cfg, term)
      : dayKey === 'all' ? DAYS.map(function (k) { return dayPlan(cfg, week, k); }).join('') + source
      : DAYS.indexOf(dayKey) > -1 ? dayPlan(cfg, week, dayKey) + source
      : weekPlan(cfg, week);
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
