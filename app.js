/* =========================================================
   paoluclouds.mom — 跑路云 Interactive Scripts
   ========================================================= */

(() => {
  'use strict';

  // --- Toast Helper ---
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // --- Live Outage Counter & Victim Counter ---
  const uptimeCounter = document.getElementById('uptime-counter');
  const victimCountEl = document.getElementById('victim-count');
  let elapsedSec = 404; // Start at 00:06:44
  let victimCount = 14892;

  function formatDuration(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  if (uptimeCounter) {
    uptimeCounter.textContent = formatDuration(elapsedSec);
    setInterval(() => {
      elapsedSec += 1;
      uptimeCounter.textContent = formatDuration(elapsedSec);
      if (elapsedSec % 7 === 0 && victimCountEl) {
        victimCount += Math.floor(Math.random() * 3) + 1;
        victimCountEl.textContent = victimCount.toLocaleString('en-US');
      }
    }, 1000);
  }

  // --- Mobile Navigation ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Interactive Hero Terminal ---
  const terminalOutput = document.getElementById('terminal-output');

  const terminalCommands = {
    ping: [
      { cls: '', text: '$ ping -c 4 paoluclouds.mom' },
      { cls: 'term-muted', text: 'PING paoluclouds.mom (127.0.0.1): 56 data bytes' },
      { cls: 'term-danger', text: 'Request timeout for icmp_seq 0 (网线已被物理拔除)' },
      { cls: 'term-danger', text: 'Request timeout for icmp_seq 1 (路由器已被挂咸鱼)' },
      { cls: 'term-warn', text: '--- paoluclouds.mom ping statistics --- 100.0% packet loss' },
    ],
    refund: [
      { cls: '', text: '$ paoluclouds refund --order-id=LAST_YEAR_VIP' },
      { cls: 'term-muted', text: '[INFO] 正在连接财务退款接口...' },
      { cls: 'term-warn', text: '[WARN] HTTP 451: 资金已成功转换为新加坡头等舱机票' },
      { cls: 'term-danger', text: '[ERR] 退款失败：您的账号已被系统自动拉黑' },
    ],
    support: [
      { cls: '', text: '$ paoluclouds ticket create --urgent "服务器连不上了"' },
      { cls: 'term-muted', text: '[INFO] 工单 #99404 已创建，正在路由至客服团队...' },
      { cls: 'term-accent', text: '[PIPE] Forwarding payload -> /dev/null [OK]' },
      { cls: 'term-success', text: '[AUTO-REPLY] 亲，建议重启试试呢（客服已永久下线）' },
    ],
    locate: [
      { cls: '', text: '$ traceroute admin.paoluclouds.mom' },
      { cls: 'term-muted', text: '1  机房拔线现场 (0.4 ms)' },
      { cls: 'term-muted', text: '2  咸鱼二手服务器交易中心 (2.1 ms)' },
      { cls: 'term-warn', text: '3  新加坡樟宜机场 T3 贵宾休息室 (18.4 ms)' },
      { cls: 'term-danger', text: '4  * * * 站长已开启飞行模式，追踪终止' },
    ],
    escape: [
      { cls: '', text: '$ sudo paoluclouds-cli run-away --force --no-refund' },
      { cls: 'term-accent', text: '[1/4] 正在清空所有用户工单与数据库快照...' },
      { cls: 'term-warn', text: '[2/4] 正在群发《海底光缆被鲨鱼啃咬》致歉公告...' },
      { cls: 'term-danger', text: '[3/4] 正在解散 500 人官方售后交流群...' },
      { cls: 'term-success', text: '[4/4] 跑路完成！新马甲 paoluclouds.vip 将于明日 09:00 上线。' },
    ],
  };

  function appendTermLines(lines) {
    if (!terminalOutput) return;
    lines.forEach((item, idx) => {
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = `term-line ${item.cls}`;
        div.textContent = item.text;
        terminalOutput.appendChild(div);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }, idx * 180);
    });
  }

  document.querySelectorAll('.cmd-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (terminalCommands[cmd]) {
        appendTermLines(terminalCommands[cmd]);
      }
    });
  });

  const btnRunEscape = document.getElementById('btn-run-escape');
  if (btnRunEscape) {
    btnRunEscape.addEventListener('click', () => {
      appendTermLines(terminalCommands.escape);
      document.querySelector('.hero-console')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('⚡ 已触发模拟一键跑路协议，请查看终端日志');
    });
  }

  // --- Node Ping Simulation ---
  const pingResults = {
    hk: ['Timeout (已拔线)', '∞ ms (绕火星)', 'Error 404'],
    jp: ['9999 ms', '丢包 99.8%', '站长带走路由器'],
    sg: ['11 ms (仅限站长)', '头等舱满格', '禁止韭菜接入'],
    us: ['NaN ms', '欠费已停机', 'Connection Refused'],
    de: ['Null0 黑洞', '∞ ms', '100% 丢包'],
    home: ['拔插头了', '404 ms', '母鸡过热关机'],
  };

  function runNodePing(card) {
    const key = card.getAttribute('data-node');
    const pingEl = card.querySelector('.node-ping');
    const btn = card.querySelector('.node-ping-btn');
    if (!pingEl || !btn) return;

    btn.disabled = true;
    btn.textContent = '测速中...';
    pingEl.textContent = 'Pinging...';

    setTimeout(() => {
      const pool = pingResults[key] || ['Timeout'];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      pingEl.textContent = pick;
      btn.disabled = false;
      btn.textContent = '重新测速';
    }, 550 + Math.random() * 450);
  }

  document.querySelectorAll('.node-card').forEach((card) => {
    const btn = card.querySelector('.node-ping-btn');
    if (btn) {
      btn.addEventListener('click', () => runNodePing(card));
    }
  });

  const btnPingAll = document.getElementById('btn-ping-all');
  if (btnPingAll) {
    btnPingAll.addEventListener('click', () => {
      document.querySelectorAll('.node-card').forEach((card, i) => {
        setTimeout(() => runNodePing(card), i * 110);
      });
      showToast('📡 正在全网测速，预计全部 100% 丢包...');
    });
  }

  // --- Billing Cycle Toggle ---
  let currentBilling = 'monthly';
  const toggleBtns = document.querySelectorAll('.toggle-btn');

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const billing = btn.getAttribute('data-billing');
      if (!billing || billing === currentBilling) return;
      currentBilling = billing;

      toggleBtns.forEach((b) => b.classList.toggle('active', b === btn));

      document.querySelectorAll('.price-amount .amount').forEach((el) => {
        el.textContent = el.getAttribute(`data-${billing}`);
      });
      document.querySelectorAll('.price-amount .period').forEach((el) => {
        el.textContent = el.getAttribute(`data-${billing}`);
      });

      if (billing === 'lifetime') {
        showToast('🚀 已切换至终身买断：站长提桶速度提升 300%');
      }
    });
  });

  // --- Runaway Excuse Generator ---
  const excuses = [
    '【紧急通知】尊敬的 paoluclouds.mom 用户：由于太平洋海底光缆昨日遭遇深海大白鲨精准啃咬，叠加合作机房财务主管连夜出家，本站所有服务器将在 3 分钟后进入「永久性深度维护」状态。我们已将您的工单备份至宇宙微波背景辐射中，江湖路远，有缘在下一个新域名再见！',
    '【重大公告】因不可抗力因素，上游机房母鸡集体出现情绪低落，拒绝继续超售 10000 倍，运维团队在抢修过程中不慎将整排机柜打包发往了废品回收站。为表达歉意，本站决定即刻关闭官网与工单系统，祝各位开发者前程似锦！',
    '【系统维护】各位老板好！由于站长昨晚做梦梦到财务自由，今早起床决定顺应天命前往热带海岛休假 99 年。所有年付及终身套餐已自动升级为「精神股东纪念版」，无需续费，亦无法开机。感谢一路陪伴！',
    '【不可抗力】接上游紧急通知：香港沙田机房遭遇罕见陨石擦肩而过导致 BGP 路由永久黑洞，同时财务微信因收款过多触发风控（实际已提现）。我们将于 2099 年 2 月 30 日统一为您办理原路退款，请耐心等待！',
    '【品牌升级】为了提供更纯粹的无服务器（Serverless）体验，paoluclouds.mom 现已彻底移除所有物理服务器与在线客服。从此刻起，您的服务器仅存在于美好的回忆之中，真正做到零功耗、零运维、零在线！',
    '【致歉声明】非常抱歉！本站唯一的技术兼老板在去机房插网线的路上被网约车拉去了机场，且手机已开启飞行模式。为防止您的隐私泄露，系统已自动执行 rm -rf /* 并解散所有售后群。',
  ];

  let excuseIndex = 0;
  const excuseTextEl = document.getElementById('excuse-text');
  const excuseIdEl = document.getElementById('excuse-id');
  const btnGenExcuse = document.getElementById('btn-gen-excuse');
  const btnCopyExcuse = document.getElementById('btn-copy-excuse');

  if (btnGenExcuse && excuseTextEl) {
    btnGenExcuse.addEventListener('click', () => {
      excuseIndex = (excuseIndex + 1) % excuses.length;
      excuseTextEl.textContent = excuses[excuseIndex];
      if (excuseIdEl) {
        const randNum = Math.floor(1000 + Math.random() * 8999);
        excuseIdEl.textContent = `NOTICE #2026-${randNum}`;
      }
    });
  }

  if (btnCopyExcuse && excuseTextEl) {
    btnCopyExcuse.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(excuseTextEl.textContent.trim());
        showToast('📋 跑路公告已复制，祝您体面关站！');
      } catch {
        showToast('复制失败，请手动选中复制');
      }
    });
  }

  // --- Prank Checkout & Victim Certificate Modal ---
  const modal = document.getElementById('checkout-modal');
  const modalClose = document.getElementById('modal-close');
  const stepPay = document.getElementById('modal-step-pay');
  const stepLoading = document.getElementById('modal-step-loading');
  const stepDone = document.getElementById('modal-step-done');

  const orderPlanName = document.getElementById('order-plan-name');
  const orderPlanPrice = document.getElementById('order-plan-price');
  const btnConfirmPay = document.getElementById('btn-confirm-pay');
  const escapeTitle = document.getElementById('escape-status-title');
  const escapeLog = document.getElementById('escape-status-log');
  const escapeProgress = document.getElementById('escape-progress');

  const certTime = document.getElementById('cert-time');
  const certPlan = document.getElementById('cert-plan');
  const certId = document.getElementById('cert-id');
  const btnCopyCert = document.getElementById('btn-copy-cert');
  const btnCloseDone = document.getElementById('btn-close-done');

  let selectedPlan = '旗舰提桶版';
  let selectedPrice = '¥39';

  function openCheckout(plan, price) {
    selectedPlan = plan;
    selectedPrice = price;
    orderPlanName.textContent = plan;
    orderPlanPrice.textContent = price;

    stepPay.hidden = false;
    stepLoading.hidden = true;
    stepDone.hidden = true;
    escapeProgress.style.width = '0%';
    modal.hidden = false;
  }

  function closeCheckout() {
    modal.hidden = true;
  }

  document.querySelectorAll('.btn-buy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || '旗舰提桶版';
      const price = btn.getAttribute(`data-price-${currentBilling}`) || '¥199';
      openCheckout(plan, price);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeCheckout);
  if (btnCloseDone) btnCloseDone.addEventListener('click', closeCheckout);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCheckout();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeCheckout();
    }
  });

  document.querySelectorAll('.pay-option input[name="pay"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.pay-option').forEach((opt) => {
        opt.classList.toggle('selected', opt.contains(radio));
      });
    });
  });

  if (btnConfirmPay) {
    btnConfirmPay.addEventListener('click', () => {
      stepPay.hidden = true;
      stepLoading.hidden = false;

      const stages = [
        { pct: '25%', title: '正在火速收款...', log: '款项已秒到站长个人账户 (0.3ms)' },
        { pct: '55%', title: '正在物理拔网线...', log: '正在把香港与新加坡节点路由器挂上咸鱼...' },
        { pct: '85%', title: '正在解散售后群...', log: '已将您移出群聊并开启微信朋友圈屏蔽...' },
        { pct: '100%', title: '跑路成功！', log: '域名解析已切换至 404，正在颁发受害者证书...' },
      ];

      stages.forEach((stage, i) => {
        setTimeout(() => {
          escapeProgress.style.width = stage.pct;
          escapeTitle.textContent = stage.title;
          escapeLog.textContent = stage.log;
        }, i * 650);
      });

      setTimeout(() => {
        stepLoading.hidden = true;
        stepDone.hidden = false;
        const now = new Date();
        certTime.textContent = now.toLocaleString('zh-CN', { hour12: false });
        certPlan.textContent = `${selectedPlan} (${selectedPrice})`;
        certId.textContent = String(Math.floor(100000 + Math.random() * 899999));

        if (victimCountEl) {
          victimCount += 1;
          victimCountEl.textContent = victimCount.toLocaleString('en-US');
        }
      }, stages.length * 650 + 250);
    });
  }

  if (btnCopyCert) {
    btnCopyCert.addEventListener('click', async () => {
      const shareText = `🎉 我刚刚在跑路云 (paoluclouds.mom) 体验了「${selectedPlan}」，成功在 3 秒内被站长拔线拉黑！证书编号：PLZ-${certId.textContent}，退款概率 0.000%。珍爱钱包，远离灵车！`;
      try {
        await navigator.clipboard.writeText(shareText);
        showToast('🏆 受害者战报已复制，快去群里分享吧！');
      } catch {
        showToast('复制失败，请手动截图炫耀');
      }
    });
  }

  // --- Satirical Utility Buttons ---
  const ticketHandler = () => showToast('🕳️ 工单系统已永久路由至 /dev/null，请勿重复提交');
  document.getElementById('btn-ticket')?.addEventListener('click', ticketHandler);
  document.getElementById('btn-ticket-mobile')?.addEventListener('click', ticketHandler);

  document.getElementById('btn-group')?.addEventListener('click', () => {
    showToast('🚫 该维权群已满 500 人且群主（站长小号）已将群解散');
  });

  document.getElementById('btn-contact')?.addEventListener('click', () => {
    showToast('✈️ 您拨打的站长正在万米高空，请换个域名再被割一次');
  });
})();
