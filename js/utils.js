/* ============ PregQuiz — 工具模块 ============
   职责：命名空间、HTML转义、插画查找、知识点卡片、badge、DOM 辅助、弹层。 */
(function () {
  'use strict';
  var PQ = window.PregQuiz = window.PregQuiz || {};

  // ---------- 常量 ----------
  PQ.SESSION_N = 20;
  PQ.ALL_ID = '__all__';
  PQ.STORE_KEY_PROGRESS = 'preg_quiz_progress_'; // + userId + _v2
  PQ.STORE_KEY_USERS = 'preg_quiz_users_list';
  PQ.STORE_KEY_CURRENT = 'preg_quiz_current_user';

  // ---------- 纯工具 ----------
  PQ.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };

  PQ.illus = function (key) {
    var ILLUS = window.GAME_ILLUS || {};
    return ILLUS[key] ? '<div class="illus">' + ILLUS[key] + '</div>' : '';
  };

  PQ.badge = function (qid, progress) {
    var s = progress && progress[qid] ? progress[qid].s : null;
    if (s === 'correct') return '<span class="badge ok">✓ 已掌握</span>';
    if (s === 'wrong') return '<span class="badge no">✗ 未掌握</span>';
    return '<span class="badge none">— 未答</span>';
  };

  PQ.knowledgeCard = function (k, title) {
    if (!k) return '';
    var parts = '';
    parts += '<div class="kc-row"><span class="kc-k">结论</span><span class="kc-v">' + PQ.esc(k.concept) + '</span></div>';
    if (k.why) parts += '<div class="kc-row"><span class="kc-k">🧠 为什么</span><span class="kc-v">' + PQ.esc(k.why) + '</span></div>';
    if (k.myth) parts += '<div class="kc-row"><span class="kc-k">⚠️ 误区</span><span class="kc-v">' + PQ.esc(k.myth) + '</span></div>';
    if (k.source) parts += '<div class="kc-row"><span class="kc-k">📚 依据</span><span class="kc-v">' + PQ.esc(k.source) + '</span></div>';
    return '<div class="kc">' + (title ? '<div class="kc-title">' + PQ.esc(title) + '</div>' : '') + parts + '</div>';
  };

  // ---------- 正确项预计算（score 最大且唯一） ----------
  PQ.prepQ = function (q) {
    if (q._correct != null) return q; // already prepped
    var max = -1, idx = 0;
    (q.choices || []).forEach(function (c, i) {
      if (c.score > max) { max = c.score; idx = i; }
    });
    q._max = max; q._correct = idx;
    return q;
  };

  // ---------- DOM 辅助 ----------
  PQ.$ = function (sel) { return document.querySelector(sel); };
  PQ.appEl = function () { return document.getElementById('app'); };
  PQ.setApp = function (html) { PQ.appEl().innerHTML = html; };

  // ---------- Shuffle ----------
  PQ.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t2 = a[i]; a[i] = a[j]; a[j] = t2;
    }
    return a;
  };

  // ---------- 弹层 ----------
  PQ.openModal = function (html) {
    var m = document.getElementById('modal');
    document.getElementById('modal-card').innerHTML = html;
    m.classList.remove('hidden');
  };
  PQ.closeModal = function () {
    document.getElementById('modal').classList.add('hidden');
  };
  // 点击遮罩关闭
  document.addEventListener('DOMContentLoaded', function () {
    var m = document.getElementById('modal');
    if (m) m.addEventListener('click', function (e) {
      if (e.target.id === 'modal') PQ.closeModal();
    });
  });

})();
