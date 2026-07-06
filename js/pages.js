/* ============ PregQuiz — 页面渲染模块 ============
   职责：首页、题库浏览、错题本、弱项专练、用户管理 页面渲染。 */
(function () {
  'use strict';
  var PQ = window.PregQuiz;
  if (!PQ) throw new Error('utils + store + session must be loaded first');

  // ========== 首页 ==========
  PQ.renderHome = function () {
    var bs = PQ.banks();
    var allQs = bs[bs.length - 1].questions; // 综合=最后一个，已包含全部
    var totalQ = allQs.length;
    // 重新计算全局掌握度
    var prog = PQ.loadProgress();
    var totalCorrect = allQs.filter(function (q) { return prog[q.id] && prog[q.id].s === 'correct'; }).length;
    var globalPct = totalQ ? Math.round(totalCorrect / totalQ * 100) : 0;
    var unmastered = allQs.filter(function (q) { return !prog[q.id] || prog[q.id].s !== 'correct'; }).length;

    var cards = bs.map(function (b) {
      if (b.id === PQ.ALL_ID) return ''; // 综合在首页不显示为卡片，用 chips 代替
      var c = PQ.completion(b);
      var avail = PQ.candidates(b).length;
      var btnLabel = avail > 0
        ? ('开始答题（' + Math.min(PQ.SESSION_N, avail) + ' 题）')
        : '已全部掌握 🎉';
      return '' +
        '<div class="bank-card" style="--c:' + bankColor(b.id) + '">' +
          '<div class="bank-head">' +
            '<div class="bank-emoji">' + b.emoji + '</div>' +
            '<div class="bank-meta"><div class="bank-name">' + PQ.esc(b.name) + '</div>' +
            '<div class="bank-intro">' + PQ.esc(b.intro) + '</div></div>' +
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
    }).filter(function (s) { return s; }).join('');

    var wrongCount = PQ.wrongQuestions().length;
    var weak = PQ.weakDomainsGlobal();
    var uid = PQ.getCurrentUser();
    var chips = '';

    if (unmastered > 0) chips += '<button class="chip" data-act="quiz" data-bank="' + PQ.ALL_ID + '">📕 未掌握复习（' + Math.min(PQ.SESSION_N, unmastered) + ' 题）</button>';
    else chips += '<span class="chip done">📕 全部掌握，太棒了</span>';
    if (wrongCount > 0) chips += '<button class="chip" data-act="wrongbook">📕 错题本（' + wrongCount + '）</button>';
    if (weak.length > 0) chips += '<button class="chip" data-act="weak">🎯 弱项专练（' + weak.length + ' 项）</button>';

    var weakPanel = weak.length ? (
      '<div class="weak-panel"><div class="wp-title">📊 我的弱项（已答未满分的知识域）</div>' +
      weak.map(function (w) {
        return '<div class="weak-row"><span class="wr-name">' + PQ.esc(w.stageName) + ' · ' + PQ.esc(w.domainName) + '</span>' +
          '<span class="wr-pct ' + (w.pct < 60 ? 'low' : '') + '">' + w.correct + '/' + w.total + '（' + w.pct + '%）</span></div>';
      }).join('') + '</div>') : '';

    var userBar = uid
      ? '<div class="user-bar">👤 ' + PQ.esc(uid) + ' <button class="chip" data-act="user" style="font-size:12px">切换用户</button></div>'
      : '<div class="user-bar"><button class="chip" data-act="user" style="font-size:12px">开始使用 → 请先添加用户</button></div>';

    PQ.setApp('' +
      '<section class="home">' +
        userBar +
        '<div class="hero">' +
          '<div class="hero-title">选个题库，开练吧</div>' +
          '<div class="hero-sub">每次从「未掌握 + 未答」的题中精选 ' + PQ.SESSION_N + ' 道</div>' +
          '<div class="hero-stat">总进度 <b>' + totalCorrect + '/' + totalQ + '</b> · <b>' + globalPct + '%</b></div>' +
        '</div>' +
        '<div class="chips">' + chips + '</div>' +
        weakPanel +
        '<div class="bank-list">' + cards + '</div>' +
      '</section>'
    );
    bindHomeEvents();
  };

  function bankColor(id) {
    var map = { prep: '#ff7a59', pregnancy: '#ff9f43', delivery: '#54a0ff', parenting: '#1dd1a1' };
    return map[id] || '#9b6dff';
  }

  function bindHomeEvents() {
    document.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-act');
        var bank = btn.getAttribute('data-bank');
        if (act === 'quiz') PQ.startQuiz(bank);
        else if (act === 'browse') PQ.renderBrowse(bank);
        else if (act === 'wrongbook') PQ.renderWrongBook();
        else if (act === 'weak') PQ.renderWeak();
        else if (act === 'user') PQ.renderUserManager();
      });
    });
  }

  // ========== 题库浏览 ==========
  PQ.renderBrowse = function (bankId) {
    var b = PQ.bankById(bankId);
    var c = PQ.completion(b);
    var avail = PQ.candidates(b).length;
    var items = b.questions.map(function (q, i) {
      var choiceHtml = q.choices.map(function (ch, ci) {
        var cls = ci === q._correct ? 'c-correct' : 'c-other';
        var tag = ci === q._correct ? '<span class="c-tag">✓ 正确答案</span>' : '';
        return '<li class="' + cls + '"><span class="c-text">' + PQ.esc(ch.text) + '</span>' + tag + '</li>';
      }).join('');
      return '' +
        '<div class="browse-item">' +
          '<div class="bi-top">' +
            '<span class="bi-num">Q' + (i + 1) + '</span>' +
            '<span class="bi-sit">' + PQ.esc(q.situation) + '</span>' +
            PQ.badge(q.id, PQ.loadProgress()) +
          '</div>' +
          '<ul class="bi-choices">' + choiceHtml + '</ul>' +
          '<details class="bi-kc"><summary>💡 知识点详解</summary>' + PQ.knowledgeCard(q.choices[q._correct].knowledge) + '</details>' +
        '</div>';
    }).join('');

    PQ.setApp('' +
      '<section class="browse">' +
        '<div class="topbar">' +
          '<button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">' + b.emoji + ' ' + PQ.esc(b.name) + ' 题库</div>' +
        '</div>' +
        '<div class="browse-summary">' +
          '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + c.pct + '%"></div></div>' +
          '<div class="prog-text">已掌握 ' + c.correct + ' / ' + c.total + ' （' + c.pct + '%）</div></div>' +
          '<button class="btn primary" data-act="quiz" data-bank="' + b.id + '"' + (avail === 0 ? ' disabled' : '') + '>' +
            (avail > 0 ? ('开始答题（' + Math.min(PQ.SESSION_N, avail) + ' 题）') : '已全部掌握 🎉') + '</button>' +
        '</div>' +
        '<div class="browse-list">' + items + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', PQ.renderHome); });
    document.querySelectorAll('[data-act="quiz"]').forEach(function (x) { x.addEventListener('click', function () { PQ.startQuiz(x.getAttribute('data-bank')); }); });
  };

  // ========== 错题本 ==========
  PQ.renderWrongBook = function () {
    var list = PQ.wrongQuestions();
    var items = list.map(function (q) {
      var correct = q.choices[q._correct];
      return '<div class="browse-item">' +
        '<div class="bi-top"><span class="bi-sit">' + PQ.esc(q.situation) + '</span>' + PQ.badge(q.id, PQ.loadProgress()) + '</div>' +
        '<details class="bi-kc"><summary>💡 正确答案与知识点</summary>' + PQ.knowledgeCard(correct.knowledge) + '</details>' +
      '</div>';
    }).join('');
    var empty = list.length ? '' : '<div class="result-allok">🎉 暂时没有答错的题，继续保持！</div>';

    PQ.setApp('' +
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
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', PQ.renderHome); });
    var wd = document.querySelector('[data-act="wrong-drill"]');
    if (wd) wd.addEventListener('click', function () {
      PQ.startSessionWith(PQ.ALL_ID, PQ.shuffle(list).slice(0, PQ.SESSION_N), '错题复习');
    });
  };

  // ========== 弱项专练 ==========
  PQ.renderWeak = function () {
    var weak = PQ.weakDomainsGlobal();
    var items = weak.map(function (w) {
      return '<div class="weak-item">' +
        '<div class="wi-head"><span class="wi-name">' + PQ.esc(w.stageName) + ' · ' + PQ.esc(w.domainName) + '</span>' +
          '<span class="wi-pct ' + (w.pct < 60 ? 'low' : '') + '">' + w.correct + '/' + w.total + '（' + w.pct + '%）</span></div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill ' + (w.pct < 60 ? 'low' : '') + '" style="width:' + w.pct + '%"></div></div></div>' +
      '</div>';
    }).join('');
    var empty = weak.length ? '' : '<div class="result-allok">🎉 暂无弱项，已答的都掌握了！</div>';

    PQ.setApp('' +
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
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', PQ.renderHome); });
    var bd = document.querySelector('[data-act="weak-drill"]');
    if (bd) bd.addEventListener('click', function () {
      PQ.startSessionWith(PQ.ALL_ID, PQ.weakDrillList(), '弱项专练');
    });
  };

  // ========== 用户管理 ==========
  PQ.renderUserManager = function () {
    var users = PQ.getUsers();
    var current = PQ.getCurrentUser();
    var list = users.length ? users.map(function (u) {
      var isCurrent = u === current;
      return '<div class="user-card' + (isCurrent ? ' current' : '') + '">' +
        '<div class="uc-left"><span class="uc-avatar">' + (isCurrent ? '👤' : '👻') + '</span>' +
          '<span class="uc-name">' + PQ.esc(u) + '</span>' +
          (isCurrent ? '<span class="uc-badge">当前</span>' : '') +
        '</div>' +
        '<div class="uc-right">' +
          (isCurrent ? '' : '<button class="btn ghost sm" data-act="switch-user" data-user="' + PQ.esc(u) + '">切换</button>') +
          '<button class="btn ghost sm danger" data-act="remove-user" data-user="' + PQ.esc(u) + '">删除</button>' +
        '</div>' +
      '</div>';
    }).join('') : '<div class="empty-msg">还没有用户，添加一个吧</div>';

    PQ.setApp('' +
      '<section class="browse">' +
        '<div class="topbar"><button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">👤 用户管理</div></div>' +
        '<div class="browse-summary"><div class="prog-text">每用户独立记录答题进度</div></div>' +
        '<div class="user-list">' + list + '</div>' +
        '<div class="user-add">' +
          '<input type="text" id="new-user-input" placeholder="输入用户名…" maxlength="20" />' +
          '<button class="btn primary" id="btn-add-user">添加用户</button>' +
        '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', PQ.renderHome); });
    document.querySelectorAll('[data-act="switch-user"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        PQ.switchUser(btn.getAttribute('data-user'));
        PQ.invalidateCache();
        PQ.renderHome();
      });
    });
    document.querySelectorAll('[data-act="remove-user"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-user');
        if (confirm('确定删除用户「' + name + '」？其答题进度也将清除。')) {
          PQ.removeUser(name);
          PQ.invalidateCache();
          PQ.renderUserManager();
        }
      });
    });
    document.getElementById('btn-add-user').addEventListener('click', function () {
      var input = document.getElementById('new-user-input');
      var name = input.value.trim();
      if (!name) { alert('请输入用户名'); return; }
      var ok = PQ.addUser(name);
      if (!ok) { alert('用户已存在或输入无效'); return; }
      input.value = '';
      PQ.invalidateCache();
      PQ.renderHome(); // 添加后直接回首页
    });
    document.getElementById('new-user-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('btn-add-user').click();
    });
  };

})();
