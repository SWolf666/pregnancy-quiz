/* 备孕·孕期·分娩·育儿 知识答题库引擎
   范式：选题库 → 抽 20 道（未掌握+未答）→ 答题/浏览 → 看完成度
   进度以 localStorage 持久化，刷新不丢。 */
(function () {
  'use strict';

  var STORE_KEY = 'preg_quiz_progress_v2';
  var SESSION_N = 20;

  var ILLUS = window.GAME_ILLUS || {};
  var STAGES = window.GAME_STAGES || [];
  var DATA = window.GAME_DATA || {};
  var ALL_ID = '__all__';

  /* ---------- 进度持久化 ---------- */
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {}
  }
  var progress = loadProgress();

  /* ---------- 题库组装 ---------- */
  // 真题干：≥2 个选项（排除旧版单选项的"后果分支"节点）
  function isRealQ(q) { return q && Array.isArray(q.choices) && q.choices.length >= 2; }
  function allBankQuestions() {
    return Object.keys(DATA).reduce(function (acc, k) {
      return acc.concat((DATA[k] || []).filter(isRealQ));
    }, []);
  }
  function banks() {
    var list = STAGES.map(function (s) {
      return {
        id: s.id, name: s.name, emoji: s.emoji, intro: s.intro,
        domains: s.domains || [],
        questions: (DATA[s.id] || []).filter(isRealQ)
      };
    });
    list.push({
      id: ALL_ID, name: '综合练习', emoji: '🎯',
      intro: '从全部题库中抽题，全面巩固四个阶段的知识。',
      domains: [], questions: allBankQuestions()
    });
    return list;
  }
  function bankById(id) {
    return banks().filter(function (b) { return b.id === id; })[0];
  }

  /* ---------- 正确性预计算（correct = score 最大且唯一） ---------- */
  function prepQ(q) {
    var max = -1, idx = 0;
    q.choices.forEach(function (c, i) {
      if (c.score > max) { max = c.score; idx = i; }
    });
    q._max = max; q._correct = idx; return q;
  }
  allBankQuestions().forEach(prepQ);

  /* ---------- 掌握度 / 候选 ---------- */
  function statusOf(qid) { return progress[qid] ? progress[qid].s : null; }
  function isMastered(qid) { return statusOf(qid) === 'correct'; }

  function completion(bank) {
    var total = bank.questions.length;
    var correct = bank.questions.filter(function (q) { return isMastered(q.id); }).length;
    return { total: total, correct: correct, pct: total ? Math.round(correct / total * 100) : 0 };
  }
  // 未正确解答 且 未答过 → 即 status != 'correct'
  function candidates(bank) {
    return bank.questions.filter(function (q) { return !isMastered(q.id); });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function buildSession(bank) {
    var pool = shuffle(candidates(bank));
    return pool.slice(0, Math.min(SESSION_N, pool.length));
  }

  /* ---------- 知识域掌握度 / 弱项诊断 / 错题本 ---------- */
  // 某题库按 domain 统计掌握度（仅含该库定义的 domain）
  function domainStats(bank) {
    var byDom = {};
    bank.questions.forEach(function (q) {
      if (!q.domain) return;
      byDom[q.domain] = byDom[q.domain] || { total: 0, correct: 0 };
      byDom[q.domain].total++;
      if (isMastered(q.id)) byDom[q.domain].correct++;
    });
    return bank.domains.map(function (d) {
      var s = byDom[d.id] || { total: 0, correct: 0 };
      return { id: d.id, name: d.name, total: s.total, correct: s.correct,
        pct: s.total ? Math.round(s.correct / s.total * 100) : 0 };
    }).filter(function (x) { return x.total > 0; });
  }
  // 全局弱项：已答过且掌握度 < 100% 的 domain（跨所有阶段）
  function weakDomainsGlobal() {
    var res = [];
    banks().forEach(function (b) {
      domainStats(b).forEach(function (d) {
        var answered = b.questions.filter(function (q) {
          return q.domain === d.id && progress[q.id];
        }).length;
        if (answered > 0 && d.pct < 100) {
          res.push({
            stageId: b.id, stageName: b.name, domainId: d.id, domainName: d.name,
            pct: d.pct, total: d.total, correct: d.correct,
            questions: b.questions.filter(function (q) { return q.domain === d.id; })
          });
        }
      });
    });
    res.sort(function (a, b) { return a.pct - b.pct; });
    return res;
  }
  // 弱项专练题池：弱 domain 中未掌握的题；若无则回退全部未掌握
  function weakDrillList() {
    var weak = weakDomainsGlobal(), list = [];
    weak.forEach(function (w) {
      w.questions.forEach(function (q) { if (!isMastered(q.id)) list.push(q); });
    });
    if (list.length === 0) list = allBankQuestions().filter(function (q) { return !isMastered(q.id); });
    return shuffle(list).slice(0, SESSION_N);
  }
  // 错题本：所有"答错过"的题
  function wrongQuestions() {
    return allBankQuestions().filter(function (q) { return statusOf(q.id) === 'wrong'; });
  }

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function illus(key) {
    return ILLUS[key] ? '<div class="illus">' + ILLUS[key] + '</div>' : '';
  }
  function $(sel) { return document.querySelector(sel); }
  function appEl() { return document.getElementById('app'); }
  function setApp(html) { appEl().innerHTML = html; }

  function badge(qid) {
    var s = statusOf(qid);
    if (s === 'correct') return '<span class="badge ok">✓ 已掌握</span>';
    if (s === 'wrong') return '<span class="badge no">✗ 未掌握</span>';
    return '<span class="badge none">— 未答</span>';
  }

  function knowledgeCard(k, title) {
    if (!k) return '';
    var parts = '';
    parts += '<div class="kc-row"><span class="kc-k">结论</span><span class="kc-v">' + esc(k.concept) + '</span></div>';
    if (k.why) parts += '<div class="kc-row"><span class="kc-k">🧠 为什么</span><span class="kc-v">' + esc(k.why) + '</span></div>';
    if (k.myth) parts += '<div class="kc-row"><span class="kc-k">⚠️ 误区</span><span class="kc-v">' + esc(k.myth) + '</span></div>';
    if (k.source) parts += '<div class="kc-row"><span class="kc-k">📚 依据</span><span class="kc-v">' + esc(k.source) + '</span></div>';
    return '<div class="kc">' + (title ? '<div class="kc-title">' + esc(title) + '</div>' : '') + parts + '</div>';
  }

  /* ============ 首页：选题库 + 完成度 ============ */
  function renderHome() {
    var bs = banks();
    var totalQ = allBankQuestions().length;
    var totalCorrect = allBankQuestions().filter(function (q) { return isMastered(q.id); }).length;
    var globalPct = totalQ ? Math.round(totalCorrect / totalQ * 100) : 0;
    var unmastered = allBankQuestions().filter(function (q) { return !isMastered(q.id); }).length;

    var cards = bs.map(function (b) {
      var c = completion(b);
      var avail = candidates(b).length;
      var btnLabel = avail > 0
        ? ('开始答题（' + Math.min(SESSION_N, avail) + ' 题）')
        : '已全部掌握 🎉';
      return '' +
        '<div class="bank-card" style="--c:' + bankColor(b.id) + '">' +
          '<div class="bank-head">' +
            '<div class="bank-emoji">' + b.emoji + '</div>' +
            '<div class="bank-meta"><div class="bank-name">' + esc(b.name) + '</div>' +
            '<div class="bank-intro">' + esc(b.intro) + '</div></div>' +
          '</div>' +
          '<div class="prog">' +
            '<div class="prog-bar"><div class="prog-fill" style="width:' + c.pct + '%"></div></div>' +
            '<div class="prog-text">已掌握 ' + c.correct + ' / ' + c.total + ' （' + c.pct + '%）</div>' +
          '</div>' +
          '<div class="bank-actions">' +
            '<button class="btn primary" data-act="quiz" data-bank="' + b.id + '"' + (avail === 0 ? ' disabled' : '') + '>' + btnLabel + '</button>' +
            '<button class="btn ghost" data-act="browse" data-bank="' + b.id + '">查看题库</button>' +
          '</div>' +
        '</div>';
    }).join('');

    var wrongCount = wrongQuestions().length;
    var weak = weakDomainsGlobal();
    var reviewChip = unmastered > 0
      ? '<button class="chip" data-act="quiz" data-bank="' + ALL_ID + '">📕 复习未掌握（' + Math.min(SESSION_N, unmastered) + ' 题）</button>'
      : '<span class="chip done">📕 全部掌握，太棒了</span>';
    var extraChips = '';
    if (wrongCount > 0) extraChips += '<button class="chip" data-act="wrongbook">📕 错题本（' + wrongCount + '）</button>';
    if (weak.length > 0) extraChips += '<button class="chip" data-act="weak">🎯 弱项专练（' + weak.length + ' 项）</button>';

    var weakPanel = weak.length ? (
      '<div class="weak-panel"><div class="wp-title">📊 我的弱项（已答且未满分的知识域）</div>' +
      weak.map(function (w) {
        return '<div class="weak-row"><span class="wr-name">' + esc(w.stageName) + ' · ' + esc(w.domainName) + '</span>' +
          '<span class="wr-pct ' + (w.pct < 60 ? 'low' : '') + '">' + w.correct + '/' + w.total + '（' + w.pct + '%）</span></div>';
      }).join('') + '</div>') : '';

    setApp('' +
      '<section class="home">' +
        '<div class="hero">' +
          '<div class="hero-title">选个题库，开练吧</div>' +
          '<div class="hero-sub">每次从「未掌握 + 未答」的题中精选 ' + SESSION_N + ' 道</div>' +
          '<div class="hero-stat">总进度 <b>' + totalCorrect + '/' + totalQ + '</b> · <b>' + globalPct + '%</b></div>' +
        '</div>' +
        '<div class="chips">' + reviewChip + extraChips + '</div>' +
        weakPanel +
        '<div class="bank-list">' + cards + '</div>' +
      '</section>'
    );
    bindHome();
  }

  function bankColor(id) {
    var map = { prep: '#ff7a59', pregnancy: '#ff9f43', delivery: '#54a0ff', parenting: '#1dd1a1' };
    return map[id] || '#9b6dff';
  }

  function bindHome() {
    document.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-act');
        var bank = btn.getAttribute('data-bank');
        if (act === 'quiz') startQuiz(bank);
        else if (act === 'browse') renderBrowse(bank);
        else if (act === 'wrongbook') renderWrongBook();
        else if (act === 'weak') renderWeak();
      });
    });
  }

  /* ============ 浏览题库（查看详细内容） ============ */
  function renderBrowse(bankId) {
    var b = bankById(bankId);
    var c = completion(b);
    var avail = candidates(b).length;
    var items = b.questions.map(function (q, i) {
      var correct = q.choices[q._correct];
      var choiceHtml = q.choices.map(function (ch, ci) {
        var cls = ci === q._correct ? 'c-correct' : 'c-other';
        var tag = ci === q._correct ? '<span class="c-tag">✓ 正确答案</span>' : '';
        return '<li class="' + cls + '"><span class="c-text">' + esc(ch.text) + '</span>' + tag + '</li>';
      }).join('');
      return '' +
        '<div class="browse-item">' +
          '<div class="bi-top">' +
            '<span class="bi-num">Q' + (i + 1) + '</span>' +
            '<span class="bi-sit">' + esc(q.situation) + '</span>' +
            badge(q.id) +
          '</div>' +
          '<ul class="bi-choices">' + choiceHtml + '</ul>' +
          '<details class="bi-kc"><summary>💡 知识点详解</summary>' + knowledgeCard(correct.knowledge) + '</details>' +
        '</div>';
    }).join('');

    setApp('' +
      '<section class="browse">' +
        '<div class="topbar">' +
          '<button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">' + b.emoji + ' ' + esc(b.name) + ' 题库</div>' +
        '</div>' +
        '<div class="browse-summary">' +
          '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + c.pct + '%"></div></div>' +
          '<div class="prog-text">已掌握 ' + c.correct + ' / ' + c.total + ' （' + c.pct + '%）</div></div>' +
          '<button class="btn primary" data-act="quiz" data-bank="' + b.id + '"' + (avail === 0 ? ' disabled' : '') + '>' +
            (avail > 0 ? ('开始答题（' + Math.min(SESSION_N, avail) + ' 题）') : '已全部掌握 🎉') + '</button>' +
        '</div>' +
        '<div class="browse-list">' + items + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', renderHome);
    });
    document.querySelectorAll('[data-act="quiz"]').forEach(function (x) {
      x.addEventListener('click', function () { startQuiz(x.getAttribute('data-bank')); });
    });
  }

  /* ============ 错题本 ============ */
  function renderWrongBook() {
    var list = wrongQuestions();
    var items = list.map(function (q) {
      var correct = q.choices[q._correct];
      return '<div class="browse-item">' +
        '<div class="bi-top"><span class="bi-sit">' + esc(q.situation) + '</span>' + badge(q.id) + '</div>' +
        '<details class="bi-kc"><summary>💡 正确答案与知识点</summary>' + knowledgeCard(correct.knowledge) + '</details>' +
      '</div>';
    }).join('');
    var empty = list.length ? '' : '<div class="result-allok">🎉 暂时没有答错的题，继续保持！</div>';

    setApp('' +
      '<section class="browse">' +
        '<div class="topbar"><button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">📕 错题本</div></div>' +
        '<div class="browse-summary"><div class="prog-text">共 ' + list.length + ' 道答错的题</div>' +
          (list.length ? '<button class="btn primary" data-act="wrong-drill">复习错题</button>' : '') +
        '</div>' +
        empty +
        '<div class="browse-list">' + items + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', renderHome);
    });
    var wd = document.querySelector('[data-act="wrong-drill"]');
    if (wd) wd.addEventListener('click', function () {
      startSessionWith(ALL_ID, shuffle(list).slice(0, SESSION_N), '错题复习');
    });
  }

  /* ============ 弱项专练 ============ */
  function renderWeak() {
    var weak = weakDomainsGlobal();
    var items = weak.map(function (w) {
      return '<div class="weak-item">' +
        '<div class="wi-head"><span class="wi-name">' + esc(w.stageName) + ' · ' + esc(w.domainName) + '</span>' +
          '<span class="wi-pct ' + (w.pct < 60 ? 'low' : '') + '">' + w.correct + '/' + w.total + '（' + w.pct + '%）</span></div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill ' + (w.pct < 60 ? 'low' : '') + '" style="width:' + w.pct + '%"></div></div></div>' +
      '</div>';
    }).join('');
    var empty = weak.length ? '' : '<div class="result-allok">🎉 暂无弱项，已答的都掌握了！</div>';

    setApp('' +
      '<section class="browse">' +
        '<div class="topbar"><button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">🎯 弱项专练</div></div>' +
        '<div class="browse-summary"><div class="prog-text">以下为已答且未达 100% 的知识域</div>' +
          (weak.length ? '<button class="btn primary" data-act="weak-drill">开始专练</button>' : '') +
        '</div>' +
        empty +
        '<div class="browse-list">' + items + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', renderHome);
    });
    var bd = document.querySelector('[data-act="weak-drill"]');
    if (bd) bd.addEventListener('click', function () {
      startSessionWith(ALL_ID, weakDrillList(), '弱项专练');
    });
  }

  /* ============ 答题会话 ============ */
  var session = null; // { bankId, list:[q], idx, results:[{qid,correct}] }

  function startSessionWith(bankId, list, title) {
    if (!list || list.length === 0) {
      renderAllMastered(bankById(bankId) || { id: bankId, name: title || '练习', questions: [] });
      return;
    }
    session = { bankId: bankId, list: list, idx: 0, results: [], title: title || '' };
    renderQuestion();
  }

  function startQuiz(bankId) {
    var b = bankById(bankId);
    var list = buildSession(b);
    startSessionWith(bankId, list, b.name);
  }

  function renderQuestion() {
    var q = session.list[session.idx];
    var total = session.list.length;
    var cur = session.idx + 1;
    var choices = q.choices.map(function (ch, ci) {
      return '<button class="choice" data-ci="' + ci + '">' +
        '<span class="choice-dot">' + (ci + 1) + '</span>' +
        '<span class="choice-text">' + esc(ch.text) + '</span></button>';
    }).join('');

    setApp('' +
      '<section class="quiz">' +
        '<div class="topbar">' +
          '<button class="back" data-act="home">‹ 退出</button>' +
          '<div class="topbar-title">' + esc(session.title || bankById(session.bankId).name) + '</div>' +
          '<div class="qcount">' + cur + ' / ' + total + '</div>' +
        '</div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + Math.round(cur / total * 100) + '%"></div></div></div>' +
        illus(q.img) +
        '<div class="q-sit">' + esc(q.situation) + '</div>' +
        '<div class="choices">' + choices + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', function () { session = null; renderHome(); });
    });
    document.querySelectorAll('.choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        onAnswer(q, parseInt(btn.getAttribute('data-ci'), 10));
      });
    });
  }

  function onAnswer(q, ci) {
    var correctIdx = q._correct;
    var isCorrect = ci === correctIdx;
    // 更新进度（以"是否掌握"为准：答对→correct；答错→wrong）
    var prev = progress[q.id];
    progress[q.id] = {
      s: isCorrect ? 'correct' : 'wrong',
      wrong: (prev && prev.wrong ? prev.wrong : 0) + (isCorrect ? 0 : 1),
      correct: (prev && prev.correct ? prev.correct : 0) + (isCorrect ? 1 : 0),
      last: Date.now()
    };
    saveProgress();
    session.results.push({ qid: q.id, correct: isCorrect });

    var chosen = q.choices[ci];
    var right = q.choices[correctIdx];
    var head = isCorrect
      ? '<div class="fb-head ok">✅ 回答正确</div>'
      : '<div class="fb-head no">❌ 回答错误</div>';
    var yourPick = !isCorrect
      ? '<div class="fb-line">你的选择：' + esc(chosen.text) + '</div>' +
        (chosen.feedback ? '<div class="fb-line fb-fb">' + esc(chosen.feedback) + '</div>' : '')
      : (chosen.feedback ? '<div class="fb-line fb-fb">' + esc(chosen.feedback) + '</div>' : '');

    var isLast = session.idx >= session.list.length - 1;
    var nextBtn = isLast
      ? '<button class="btn primary" id="modal-next">查看结果</button>'
      : '<button class="btn primary" id="modal-next">下一题 ›</button>';

    openModal('' +
      head + yourPick +
      knowledgeCard(right.knowledge, '💡 正确答案知识点') +
      '<div class="modal-actions">' + nextBtn + '</div>'
    );
    document.getElementById('modal-next').addEventListener('click', function () {
      closeModal();
      if (isLast) renderResult();
      else { session.idx++; renderQuestion(); }
    });
  }

  function renderResult() {
    var b = bankById(session.bankId);
    var c = completion(b);
    var weakCount = weakDomainsGlobal().length;
    var correctCount = session.results.filter(function (r) { return r.correct; }).length;
    var total = session.results.length;
    var wrongThis = session.results.filter(function (r) { return !r.correct; });

    var wrongList = wrongThis.length
      ? '<div class="result-wrong"><div class="rw-title">本次未掌握的题</div>' +
        wrongThis.map(function (r) {
          var q = session.list.filter(function (x) { return x.id === r.qid; })[0];
          var right = q.choices[q._correct];
          return '<div class="rw-item"><div class="rw-sit">' + esc(q.situation) + '</div>' +
            knowledgeCard(right.knowledge) + '</div>';
        }).join('') + '</div>'
      : '<div class="result-allok">🎉 本次 ' + total + ' 题全部答对！</div>';

    setApp('' +
      '<section class="result">' +
        '<div class="topbar"><div class="topbar-title">答题结果</div></div>' +
        '<div class="result-score">' +
          '<div class="rs-big">' + correctCount + ' / ' + total + '</div>' +
          '<div class="rs-sub">本次正确率 ' + (total ? Math.round(correctCount / total * 100) : 0) + '%</div>' +
        '</div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + c.pct + '%"></div></div>' +
          '<div class="prog-text">' + esc(b.name) + ' 已掌握 ' + c.correct + ' / ' + c.total + ' （' + c.pct + '%）</div></div>' +
        wrongList +
        '<div class="result-actions">' +
          '<button class="btn primary" data-act="again" data-bank="' + b.id + '">再来一组</button>' +
          (weakCount > 0 ? '<button class="btn ghost" data-act="weak">🎯 弱项专练</button>' : '') +
          '<button class="btn ghost" data-act="browse" data-bank="' + b.id + '">查看题库</button>' +
          '<button class="btn ghost" data-act="home">返回首页</button>' +
        '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', function () { session = null; renderHome(); });
    });
    document.querySelectorAll('[data-act="browse"]').forEach(function (x) {
      x.addEventListener('click', function () { session = null; renderBrowse(x.getAttribute('data-bank')); });
    });
    document.querySelectorAll('[data-act="again"]').forEach(function (x) {
      x.addEventListener('click', function () { var id = x.getAttribute('data-bank'); session = null; startQuiz(id); });
    });
    document.querySelectorAll('[data-act="weak"]').forEach(function (x) {
      x.addEventListener('click', function () { session = null; renderWeak(); });
    });
  }

  function renderAllMastered(b) {
    setApp('' +
      '<section class="result">' +
        '<div class="topbar"><button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">🎉 已掌握</div></div>' +
        '<div class="result-allok big">这个题库的题你已全部掌握！</div>' +
        '<div class="result-actions">' +
          '<button class="btn primary" data-act="redo" data-bank="' + b.id + '">重新挑战全部</button>' +
          '<button class="btn ghost" data-act="home">返回首页</button>' +
        '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) {
      x.addEventListener('click', renderHome);
    });
    document.querySelectorAll('[data-act="redo"]').forEach(function (x) {
      x.addEventListener('click', function () {
        // 重置该库进度后开练
        var bb = bankById(x.getAttribute('data-bank'));
        bb.questions.forEach(function (q) { delete progress[q.id]; });
        saveProgress();
        startQuiz(x.getAttribute('data-bank'));
      });
    });
  }

  /* ---------- 弹层 ---------- */
  function openModal(html) {
    var m = document.getElementById('modal');
    document.getElementById('modal-card').innerHTML = html;
    m.classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modal').classList.add('hidden');
  }

  /* ---------- 启动 ---------- */
  function init() {
    document.getElementById('modal').addEventListener('click', function (e) {
      if (e.target.id === 'modal') closeModal();
    });
    renderHome();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 暴露给自动化/测试
  window.Game = {
    banks: banks, bankById: bankById, completion: completion,
    candidates: candidates, buildSession: buildSession, progress: function () { return progress; }
  };
})();
