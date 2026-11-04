(function(){
  function showNotFound(message){
    var root = document.getElementById('quizRoot');
    root.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'wrap';
    var card = document.createElement('div');
    card.className = 'card';
    card.style.margin = '60px auto';
    card.style.maxWidth = '440px';
    card.style.textAlign = 'center';
    var h = document.createElement('h2');
    h.textContent = 'Quiz not found';
    var p = document.createElement('p');
    p.style.color = 'var(--muted)';
    p.textContent = message;
    var a = document.createElement('a');
    a.href = '../index.html';
    a.textContent = '← Back to Cert Prep';
    a.style.display = 'inline-block';
    a.style.marginTop = '12px';
    card.appendChild(h);
    card.appendChild(p);
    card.appendChild(a);
    wrap.appendChild(card);
    root.appendChild(wrap);
  }

  function renderQuiz(manifest, quiz, questions){
    var certTitle = window.CERT_NAV ? window.CERT_NAV.title : 'Cert Prep';
    document.title = quiz.title + ' — ' + certTitle;

    var tplId = quiz.mode === 'exam' ? 'tpl-exam' : 'tpl-practice';
    var tpl = document.getElementById(tplId);
    var root = document.getElementById('quizRoot');
    root.innerHTML = '';
    root.appendChild(tpl.content.cloneNode(true));

    var titleEl = root.querySelector('[data-field="title"]');
    if (titleEl) titleEl.textContent = quiz.title;

    if (quiz.mode !== 'exam') {
      var kicker = root.querySelector('[data-field="kicker"]');
      if (kicker) kicker.textContent = certTitle;
      var desc = root.querySelector('[data-field="description"]');
      if (desc) desc.textContent = quiz.description || '';
      var footer = root.querySelector('[data-field="footer"]');
      if (footer) footer.textContent = certTitle + ' Practice Quiz · For self-study purposes only';
    }

    var config = {
      mode: quiz.mode,
      title: quiz.title,
      randomSubsetSize: quiz.randomSubsetSize,
      pageSize: quiz.pageSize,
      layout: quiz.layout,
      shuffle: quiz.shuffle,
      shuffleOptions: quiz.shuffleOptions,
      autoSubmit: quiz.autoSubmit,
      examMode: quiz.examMode,
      hasSetup: !!quiz.hasSetup,
      timeLimitMinutes: quiz.timeLimitMinutes,
      domainList: Object.keys(manifest.domains || {}),
      domainNames: manifest.domains || {}
    };

    window.QuizEngine.run(config, questions);
  }

  var PREF_KEY = 'cert-exam-setup';
  function loadPrefs(){
    var d = { set: 0, shuffle: false, autoSubmit: true, examMode: false };
    try{ var v = JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); for (var k in v) if (k in d) d[k] = v[k]; }catch(e){}
    return d;
  }
  function savePrefs(p){ try{ localStorage.setItem(PREF_KEY, JSON.stringify(p)); }catch(e){} }

  function launch(certId, manifest, quiz, set, prefs){
    return fetch('../certs/' + certId + '/quiz/' + set.file)
      .then(function(res){ if (!res.ok) throw new Error('quiz file'); return res.json(); })
      .then(function(questions){
        var run = Object.assign({}, quiz, {
          title: quiz.title + ' · ' + set.label,
          timeLimitMinutes: set.timeLimitMinutes,
          shuffle: prefs.shuffle,
          shuffleOptions: prefs.examMode,
          autoSubmit: prefs.autoSubmit,
          examMode: prefs.examMode,
          hasSetup: true
        });
        renderQuiz(manifest, run, questions);
      });
  }

  function showSetup(certId, manifest, quiz){
    var prefs = loadPrefs();
    var sets = quiz.sets;
    if (!(prefs.set >= 0 && prefs.set < sets.length)) prefs.set = 0;
    var total = sets.reduce(function(n, s){ return n + (s.count || 0); }, 0);
    var certTitle = window.CERT_NAV ? window.CERT_NAV.title : 'Cert Prep';
    document.title = quiz.title + ' — ' + certTitle;
    var root = document.getElementById('quizRoot');

    function toggle(id, icon, title, desc, on){
      return '<label class="opt-card' + (on ? ' on' : '') + '" data-opt="' + id + '">' +
        '<span class="opt-ico opt-' + id + '">' + icon + '</span>' +
        '<span class="opt-txt"><b>' + title + '</b><small>' + desc + '</small></span>' +
        '<span class="tgl"><input type="checkbox" id="opt-' + id + '"' + (on ? ' checked' : '') + '><span class="tgl-slider"></span></span></label>';
    }
    root.innerHTML =
      '<div class="setup wrap">' +
      '<h1 class="setup-title">' + quiz.title + '</h1>' +
      '<section class="setup-card"><div class="setup-head"><span class="setup-ico">▤</span><div><h2>1. Chọn set luyện tập</h2>' +
        '<p>' + sets.length + ' sets · ' + total + ' questions in total</p></div></div>' +
        '<div class="setup-body"><div class="set-grid" id="setGrid">' +
        sets.map(function(s, i){
          return '<button type="button" class="set-btn' + (i === prefs.set ? ' active' : '') + '" data-i="' + i + '"><b>' + s.label + '</b><small>' + s.range + '</small><small>' + s.count + ' Q · ' + s.timeLimitMinutes + ' min</small></button>';
        }).join('') +
      '</div></div></section>' +
      '<section class="setup-card"><div class="setup-head"><span class="setup-ico">⚙</span><div><h2>2. Tùy chọn bài thi</h2><p>Điều chỉnh cách luyện tập trước khi bắt đầu</p></div></div>' +
        '<div class="setup-body"><div class="opt-grid">' +
        toggle('shuffle', '⇄', 'Shuffle Questions', 'Randomise question order every session', prefs.shuffle) +
        toggle('autoSubmit', '➤', 'Auto-Submit', 'Submit automatically when time runs out', prefs.autoSubmit) +
        toggle('examMode', '🙈', 'Exam Mode', 'Hide answers &amp; explanations until you submit, and shuffle answer order', prefs.examMode) +
      '</div></div></section>' +
      '<div class="setup-actions"><button type="button" class="setup-start" id="setupStart">Start exam →</button></div>' +
      '</div>';

    root.querySelectorAll('.set-btn').forEach(function(b){
      b.addEventListener('click', function(){
        prefs.set = parseInt(b.getAttribute('data-i'), 10);
        root.querySelectorAll('.set-btn').forEach(function(x){ x.classList.toggle('active', x === b); });
      });
    });
    root.querySelectorAll('.opt-card input').forEach(function(inp){
      inp.addEventListener('change', function(){
        var id = inp.closest('.opt-card').getAttribute('data-opt');
        prefs[id] = inp.checked;
        inp.closest('.opt-card').classList.toggle('on', inp.checked);
      });
    });
    document.getElementById('setupStart').addEventListener('click', function(){
      savePrefs(prefs);
      launch(certId, manifest, quiz, sets[prefs.set], prefs).catch(function(){ showNotFound('Could not load this set.'); });
    });
  }

  function start(){
    var params = new URLSearchParams(location.search);
    var certId = window.CERT_ID;
    var quizId = params.get('quiz') || '';

    if (!certId) { showNotFound('No certification specified.'); return; }
    if (!/^[a-z0-9-]+$/.test(quizId)) { showNotFound('No quiz specified.'); return; }

    fetch('../certs/' + certId + '/quiz/quizzes.json')
      .then(function(res){ if (!res.ok) throw new Error('manifest'); return res.json(); })
      .then(function(manifest){
        var quiz = null;
        (manifest.quizzes || []).forEach(function(q){ if (q.id === quizId) quiz = q; });
        if (!quiz) { showNotFound('No quiz named "' + quizId + '" for this certification.'); return null; }
        if (quiz.sets && quiz.sets.length) {
          var setParam = params.get('set');
          if (setParam !== null && quiz.sets[parseInt(setParam, 10)]) {
            var pr = loadPrefs();
            return launch(certId, manifest, quiz, quiz.sets[parseInt(setParam, 10)], pr);
          }
          showSetup(certId, manifest, quiz);
          return null;
        }
        return fetch('../certs/' + certId + '/quiz/' + quiz.file)
          .then(function(res){ if (!res.ok) throw new Error('quiz file'); return res.json(); })
          .then(function(questions){ renderQuiz(manifest, quiz, questions); });
      })
      .catch(function(){ showNotFound('Could not load this quiz.'); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
