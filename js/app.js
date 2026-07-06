/* ============ PregQuiz — 入口与路由 ============
   职责：初始化检测用户状态、引导至用户管理或首页。 */
(function () {
  'use strict';
  var PQ = window.PregQuiz;
  if (!PQ) throw new Error('Preceding modules not loaded');

  function init() {
    // 检查是否有用户
    var users = PQ.getUsers();
    if (users.length === 0) {
      // 无用户 → 引导创建
      PQ.renderUserManager();
    } else {
      // 确保有 current user（取第一个）
      var uid = PQ.getCurrentUser();
      if (!uid) {
        PQ.switchUser(users[0]);
        PQ.invalidateCache();
      }
      PQ.renderHome();
    }
  }

  // ---------- 启动 ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
