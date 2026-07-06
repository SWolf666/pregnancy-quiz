/* ============ PregQuiz — 数据存储模块 ============
   职责：多用户管理、进度持久化、题库组装、domain 统计、错题/弱项函数。
   依赖 window.GAME_DATA / GAME_STAGES（data/*.js 装载后可用）。 */
(function () {
  'use strict';
  var PQ = window.PregQuiz;
  if (!PQ) throw new Error('utils.js must be loaded first');

  var DATA, STAGES;

  // ---------- 内部引用刷新 ----------
  function refreshRefs() {
    DATA = window.GAME_DATA || {};
    STAGES = window.GAME_STAGES || [];
  }
  refreshRefs();

  // ========== 用户管理 ==========
  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(PQ.STORE_KEY_USERS)) || []; }
    catch (e) { return []; }
  }
  function saveUsers(list) {
    localStorage.setItem(PQ.STORE_KEY_USERS, JSON.stringify(list));
  }
  function currentUserId() {
    return localStorage.getItem(PQ.STORE_KEY_CURRENT) || '';
  }
  function setCurrentUserId(uid) {
    localStorage.setItem(PQ.STORE_KEY_CURRENT, uid);
  }

  // 添加用户（若不存在）；返回是否新建
  PQ.addUser = function (name) {
    var name2 = String(name).trim();
    if (!name2) return false;
    var list = loadUsers();
    if (list.indexOf(name2) >= 0) return false;
    list.push(name2);
    saveUsers(list);
    // 切到新用户
    setCurrentUserId(name2);
    // 清空当前进度缓存以便重新加载
    _progressCache = null;
    return true;
  };
  // 切换用户
  PQ.switchUser = function (name) {
    setCurrentUserId(name);
    _progressCache = null;
  };
  // 获取用户列表
  PQ.getUsers = function () { return loadUsers(); };
  // 获取当前用户名
  PQ.getCurrentUser = function () {
    var uid = currentUserId();
    if (uid) return uid;
    // 如无可取第一个用户，仍无则返回空
    var list = loadUsers();
    if (list.length) { setCurrentUserId(list[0]); return list[0]; }
    return '';
  };
  // 删除用户
  PQ.removeUser = function (name) {
    var list = loadUsers();
    var idx = list.indexOf(name);
    if (idx < 0) return;
    list.splice(idx, 1);
    saveUsers(list);
    // 清除该用户进度
    localStorage.removeItem(PQ.STORE_KEY_PROGRESS + name + '_v2');
    if (currentUserId() === name) {
      setCurrentUserId(list.length ? list[0] : '');
    }
    _progressCache = null;
  };

  // ========== 进度存储（按用户） ==========
  var _progressCache = null;

  function progressKey() {
    var uid = PQ.getCurrentUser();
    return uid ? PQ.STORE_KEY_PROGRESS + uid + '_v2' : 'preg_quiz_progress_v2';
  }

  PQ.loadProgress = function () {
    if (_progressCache) return _progressCache;
    try {
      _progressCache = JSON.parse(localStorage.getItem(progressKey())) || {};
    } catch (e) { _progressCache = {}; }
    return _progressCache;
  };
  PQ.saveProgress = function () {
    if (!_progressCache) return;
    try { localStorage.setItem(progressKey(), JSON.stringify(_progressCache)); } catch (e) {}
  };
  PQ.invalidateCache = function () { _progressCache = null; };

  // 兼容旧写法
  function progress() { return PQ.loadProgress(); }
  function saveP() { PQ.saveProgress(); }

  // ---------- 进度更新辅助 ----------
  PQ.recordAnswer = function (qid, isCorrect) {
    var prog = progress();
    var prev = prog[qid];
    prog[qid] = {
      s: isCorrect ? 'correct' : 'wrong',
      wrong: (prev && prev.wrong ? prev.wrong : 0) + (isCorrect ? 0 : 1),
      correct: (prev && prev.correct ? prev.correct : 0) + (isCorrect ? 1 : 0),
      last: Date.now()
    };
    saveP();
  };

  function statusOf(qid) {
    var p = progress();
    return p[qid] ? p[qid].s : null;
  }
  function isMastered(qid) { return statusOf(qid) === 'correct'; }

  // ========== 题库组装 ==========
  function isRealQ(q) { return q && Array.isArray(q.choices) && q.choices.length >= 2; }

  function allBankQuestions() {
    refreshRefs();
    var result = [];
    Object.keys(DATA).forEach(function (k) {
      (DATA[k] || []).filter(isRealQ).forEach(function (q) {
        PQ.prepQ(q);
        result.push(q);
      });
    });
    return result;
  }

  function banks() {
    refreshRefs();
    var list = STAGES.map(function (s) {
      return {
        id: s.id, name: s.name, emoji: s.emoji, intro: s.intro,
        domains: s.domains || [],
        questions: (DATA[s.id] || []).filter(isRealQ)
      };
    });
    list.forEach(function (b) { b.questions.forEach(PQ.prepQ); });
    list.push({
      id: PQ.ALL_ID, name: '综合练习', emoji: '🎯',
      intro: '从全部题库中抽题，全面巩固四个阶段的知识。',
      domains: [],
      questions: allBankQuestions()
    });
    return list;
  }

  function bankById(id) {
    return banks().filter(function (b) { return b.id === id; })[0];
  }

  function completion(bank) {
    var total = bank.questions.length;
    var correct = bank.questions.filter(function (q) { return isMastered(q.id); }).length;
    return { total: total, correct: correct, pct: total ? Math.round(correct / total * 100) : 0 };
  }

  function candidates(bank) {
    return bank.questions.filter(function (q) { return !isMastered(q.id); });
  }

  function buildSession(bank) {
    var pool = PQ.shuffle(candidates(bank));
    return pool.slice(0, Math.min(PQ.SESSION_N, pool.length));
  }

  // ========== domain 统计 ==========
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

  function weakDomainsGlobal() {
    var res = [];
    banks().forEach(function (b) {
      domainStats(b).forEach(function (d) {
        var answered = b.questions.filter(function (q) {
          return q.domain === d.id && progress()[q.id];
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

  function weakDrillList() {
    var weak = weakDomainsGlobal(), list = [];
    weak.forEach(function (w) {
      w.questions.forEach(function (q) { if (!isMastered(q.id)) list.push(q); });
    });
    if (list.length === 0) list = allBankQuestions().filter(function (q) { return !isMastered(q.id); });
    return PQ.shuffle(list).slice(0, PQ.SESSION_N);
  }

  function wrongQuestions() {
    return allBankQuestions().filter(function (q) { return statusOf(q.id) === 'wrong'; });
  }

  // ========== 暴露公开 API ==========
  PQ.banks = banks;
  PQ.bankById = bankById;
  PQ.completion = completion;
  PQ.candidates = candidates;
  PQ.buildSession = buildSession;
  PQ.domainStats = domainStats;
  PQ.weakDomainsGlobal = weakDomainsGlobal;
  PQ.weakDrillList = weakDrillList;
  PQ.wrongQuestions = wrongQuestions;
  PQ.refreshRefs = refreshRefs;

})();
