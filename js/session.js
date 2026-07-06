/* ============ PregQuiz — 答题会话模块 ============
   职责：会话状态、startQuiz/startSessionWith、renderQuestion、onAnswer、renderResult。 */
(function () {
  'use strict';
  var PQ = window.PregQuiz;
  if (!PQ) throw new Error('utils + store must be loaded first');

  // ---------- 会话状态 ----------
  var session = null; // { bankId, list:[q], idx, results:[{qid,correct}], title }

  // ---------- 启动 ----------
  function startQuiz(bankId) {
    var b = PQ.bankById(bankId);
    var list = PQ.buildSession(b);
    startSessionWith(bankId, list, b.name);
  }

  function startSessionWith(bankId, list, title) {
    if (!list || list.length === 0) {
      renderAllMastered(PQ.bankById(bankId) || { id: bankId, name: title || '练习', questions: [] });
      return;
    }
    session = { bankId: bankId, list: list, idx: 0, results: [], title: title || '' };
    renderQuestion();
  }

  function renderAllMastered(b) {
    var weakCount = PQ.weakDomainsGlobal().length;
    PQ.setApp('' +
      '<section class="result">' +
        '<div class="topbar"><button class="back" data-act="home">‹ 返回</button>' +
          '<div class="topbar-title">🎉 已掌握</div></div>' +
        '<div class="result-allok big">这个题库的题你已全部掌握！</div>' +
        '<div class="result-actions">' +
          '<button class="btn primary" data-act="redo" data-bank="' + b.id + '">重新挑战全部</button>' +
          (weakCount > 0 ? '<button class="btn ghost" data-act="weak">🎯 弱项专练</button>' : '') +
          '<button class="btn ghost" data-act="home">返回首页</button>' +
        '</div>' +
      '</section>'
    );
    bindResultScroll();
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', PQ.renderHome); });
    document.querySelectorAll('[data-act="redo"]').forEach(function (x) {
      x.addEventListener('click', function () {
        var bb = PQ.bankById(x.getAttribute('data-bank'));
        // 重置该库进度
        bb.questions.forEach(function (q) { delete PQ.loadProgress()[q.id]; });
        PQ.saveProgress();
        startQuiz(x.getAttribute('data-bank'));
      });
    });
    document.querySelectorAll('[data-act="weak"]').forEach(function (x) { x.addEventListener('click', function () { session = null; PQ.renderWeak(); }); });
  }

  // ---------- 渲染题目 ----------
  function renderQuestion() {
    if (!session || !session.list[session.idx]) { PQ.renderHome(); return; }
    var q = session.list[session.idx];
    var total = session.list.length;
    var cur = session.idx + 1;
    var choices = q.choices.map(function (ch, ci) {
      return '<button class="choice" data-ci="' + ci + '">' +
        '<span class="choice-dot">' + (ci + 1) + '</span>' +
        '<span class="choice-text">' + PQ.esc(ch.text) + '</span></button>';
    }).join('');

    var title = session.title || PQ.bankById(session.bankId).name;
    PQ.setApp('' +
      '<section class="quiz">' +
        '<div class="topbar">' +
          '<button class="back" data-act="quit">‹ 退出</button>' +
          '<div class="topbar-title">' + PQ.esc(title) + '</div>' +
          '<div class="qcount">' + cur + ' / ' + total + '</div>' +
        '</div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + Math.round(cur / total * 100) + '%"></div></div></div>' +
        PQ.illus(q.img) +
        '<div class="q-sit">' + PQ.esc(q.situation) + '</div>' +
        '<div class="choices">' + choices + '</div>' +
      '</section>'
    );
    document.querySelectorAll('[data-act="quit"]').forEach(function (x) {
      x.addEventListener('click', function () { session = null; PQ.renderHome(); });
    });
    document.querySelectorAll('.choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        onAnswer(q, parseInt(btn.getAttribute('data-ci'), 10));
      });
    });
  }

  // ---------- 回答处理 ----------
  function onAnswer(q, ci) {
    var correctIdx = q._correct;
    var isCorrect = ci === correctIdx;
    PQ.recordAnswer(q.id, isCorrect);
    session.results.push({ qid: q.id, correct: isCorrect });

    var chosen = q.choices[ci];
    var right = q.choices[correctIdx];
    var head = isCorrect
      ? '<div class="fb-head ok">✅ 回答正确</div>'
      : '<div class="fb-head no">❌ 回答错误</div>';
    var yourPick = !isCorrect
      ? '<div class="fb-line">你的选择：' + PQ.esc(chosen.text) + '</div>' +
        (chosen.feedback ? '<div class="fb-line fb-fb">' + PQ.esc(chosen.feedback) + '</div>' : '')
      : (chosen.feedback ? '<div class="fb-line fb-fb">' + PQ.esc(chosen.feedback) + '</div>' : '');

    var isLast = session.idx >= session.list.length - 1;
    var nextBtn = isLast
      ? '<button class="btn primary" id="modal-next">查看结果</button>'
      : '<button class="btn primary" id="modal-next">下一题 ›</button>';

    PQ.openModal('' +
      head + yourPick +
      PQ.knowledgeCard(right.knowledge, '💡 正确答案知识点') +
      '<div class="modal-actions">' + nextBtn + '</div>'
    );
    document.getElementById('modal-next').addEventListener('click', function () {
      PQ.closeModal();
      if (isLast) renderResult();
      else { session.idx++; renderQuestion(); }
    });
  }

  // ---------- 结果 ----------
  function renderResult() {
    var b = PQ.bankById(session.bankId);
    var c = PQ.completion(b);
    var weakCount = PQ.weakDomainsGlobal().length;
    var correctCount = session.results.filter(function (r) { return r.correct; }).length;
    var total = session.results.length;
    var wrongThis = session.results.filter(function (r) { return !r.correct; });

    var wrongList = wrongThis.length
      ? '<div class="result-wrong"><div class="rw-title">本次未掌握的题</div>' +
        wrongThis.map(function (r) {
          var q = session.list.filter(function (x) { return x.id === r.qid; })[0];
          var right = q.choices[q._correct];
          return '<div class="rw-item"><div class="rw-sit">' + PQ.esc(q.situation) + '</div>' +
            PQ.knowledgeCard(right.knowledge) + '</div>';
        }).join('') + '</div>'
      : '<div class="result-allok">🎉 本次 ' + total + ' 题全部答对！</div>';

    PQ.setApp('' +
      '<section class="result">' +
        '<div class="topbar"><div class="topbar-title">答题结果</div></div>' +
        '<div class="result-score">' +
          '<div class="rs-big">' + correctCount + ' / ' + total + '</div>' +
          '<div class="rs-sub">本次正确率 ' + (total ? Math.round(correctCount / total * 100) : 0) + '%</div>' +
        '</div>' +
        '<div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:' + c.pct + '%"></div></div>' +
          '<div class="prog-text">' + PQ.esc(b.name) + ' 已掌握 ' + c.correct + ' / ' + c.total + ' （' + c.pct + '%）</div></div>' +
        wrongList +
        '<div class="result-actions">' +
          '<button class="btn primary" data-act="again" data-bank="' + b.id + '">再来一组</button>' +
          (weakCount > 0 ? '<button class="btn ghost" data-act="weak">🎯 弱项专练</button>' : '') +
          '<button class="btn ghost" data-act="browse" data-bank="' + b.id + '">查看题库</button>' +
          '<button class="btn ghost" data-act="home">返回首页</button>' +
        '</div>' +
      '</section>'
    );
    bindResultScroll();
  }

  function bindResultScroll() {
    document.querySelectorAll('[data-act="home"]').forEach(function (x) { x.addEventListener('click', function () { session = null; PQ.renderHome(); }); });
    document.querySelectorAll('[data-act="browse"]').forEach(function (x) { x.addEventListener('click', function () { session = null; PQ.renderBrowse(x.getAttribute('data-bank')); }); });
    document.querySelectorAll('[data-act="again"]').forEach(function (x) { x.addEventListener('click', function () { var id = x.getAttribute('data-bank'); session = null; startQuiz(id); }); });
    document.querySelectorAll('[data-act="weak"]').forEach(function (x) { x.addEventListener('click', function () { session = null; PQ.renderWeak(); }); });
  }

  // ========== 暴露公开 API ==========
  PQ.startQuiz = startQuiz;
  PQ.startSessionWith = startSessionWith;
  PQ.renderQuestion = renderQuestion; // for potential restart

})();
