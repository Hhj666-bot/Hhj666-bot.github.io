(() => {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'theme';
  // Renamed from 'lang' so earlier visitors start in English again.
  const LANG_KEY = 'site-lang';

  function loadSetting(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function saveSetting(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The choice still applies for this visit without storage.
    }
  }

  function currentTheme() {
    return root.dataset.theme
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  const storedTheme = loadSetting(THEME_KEY);
  if (storedTheme === 'light' || storedTheme === 'dark') root.dataset.theme = storedTheme;

  // The scene is a fixed city of lit windows. It is what the glass panels refract,
  // so it is drawn once per size or theme on a canvas, with a few lights on top.
  const canvas = document.getElementById('scene');
  const lights = document.getElementById('scene-lights');
  let sceneSize = '';

  function drawScene(force) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const size = `${width}x${Math.round(height / 120)}`;
    if (!force && size === sceneSize) return;
    sceneSize = size;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const context = canvas.getContext('2d');
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    const style = getComputedStyle(root);
    const color = (name) => style.getPropertyValue(name).trim();
    let seed = 11;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const candidates = [];

    function layer(options) {
      let x = -random() * 40;
      while (x < width) {
        const w = options.minWidth + random() * (options.maxWidth - options.minWidth);
        const h = height * (options.minHeight + random() * (options.maxHeight - options.minHeight));
        const top = height - h;
        context.fillStyle = options.body;
        context.fillRect(x, top, w, h);
        if (options.spires && random() < 0.35) {
          context.beginPath();
          context.moveTo(x, top);
          context.lineTo(x + w / 2, top - Math.min(60, w * 0.6));
          context.lineTo(x + w, top);
          context.fill();
        }
        const columns = Math.max(1, Math.floor((w - options.pad) / options.stepX));
        const offset = x + (w - columns * options.stepX + options.stepX - options.cellW) / 2;
        for (let row = top + options.pad; row + options.cellH < height - 4; row += options.stepY) {
          for (let column = 0; column < columns; column += 1) {
            const cx = offset + column * options.stepX;
            const lit = random() < options.lit;
            context.globalAlpha = lit ? options.litAlpha : options.offAlpha;
            context.fillStyle = lit ? options.litColor : color('--win-off');
            context.fillRect(cx, row, options.cellW, options.cellH);
            if (lit && options.pulses && row > height * 0.35) candidates.push([cx, row, options.cellW, options.cellH]);
          }
        }
        context.globalAlpha = 1;
        x += w + options.gap;
      }
    }

    layer({
      body: color('--far'), minWidth: 44, maxWidth: 96, minHeight: 0.34, maxHeight: 0.7,
      stepX: 14, stepY: 18, cellW: 6, cellH: 9, pad: 10, gap: 4,
      lit: 0.14, litColor: color('--win-far'), litAlpha: 0.75, offAlpha: 0.45,
    });
    layer({
      body: color('--near'), minWidth: 70, maxWidth: 150, minHeight: 0.14, maxHeight: 0.44,
      stepX: 20, stepY: 26, cellW: 11, cellH: 15, pad: 14, gap: 10, spires: true,
      lit: 0.24, litColor: color('--win-lit'), litAlpha: 1, offAlpha: 0.9, pulses: true,
    });

    lights.replaceChildren(...candidates
      .sort(() => random() - 0.5)
      .slice(0, 16)
      .map(([x, y, w, h], index) => {
        const light = document.createElement('span');
        light.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;animation-delay:-${(index * 1.7) % 11}s`;
        return light;
      }));
  }

  document.querySelector('.theme').addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    saveSetting(THEME_KEY, next);
    drawScene(true);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => drawScene(true));
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => drawScene(false));
  });

  const CHINESE = {
    hiveCase: "React 界面展示可用工具，独立的 Electron 后台服务负责运行编程助手。我修复了 DeepSeek Harness 在 MCP 会话中未正确接收工具能力的问题，并补充运行时诊断，方便用户在开始任务前检查本机环境。",
    hiveCaseTitle: "工具如何交给编程助手",
    squadCase: "指挥面板每页显示 4 个单位。玩家可以在第一页选两名士兵，翻到第二页再选一名，然后将三人一起编队。只有全部选中成员都已编队，命令按钮才会启用。",
    squadCaseTitle: "跨页编队如何操作",
    dayCase: "上午 9 点到 11 点的讲座与 10 点到 11 点的实验课并排显示，11 点开始的研讨课恢复整行宽度。Dayline 按重叠时段分组，一列里的课程结束后就能复用该列。判断每周重复的课程是否冲突时，只需在共同有效期内检查最多 7 天。",
    dayCaseTitle: "重叠的课怎么排",
      "heroEyebrow": "hhj  /  香港中文大学（深圳）· 计算机科学与工程",
      "heroTitle": "Web 与桌面<br><em>应用开发</em>",
      "profileLabel": "个人概览",
      "profileSub": "计算机科学与工程本科 · 香港中文大学（深圳）",
      "rowGrad": "毕业时间",
      "rowGradValue": "2027 年 7 月（预计）",
      "rowFocus": "方向",
      "rowFocusValue": "前端 · 桌面应用 · 开发者工具",
      "rowStack": "技术栈",
      "stat1": "个 HiveLab 测试用例",
      "stat2": "重构后调度模块代码量",
      "stat3": "场基准实验模拟对局",
      "capProjects": "我设计、开发并持续维护的应用。",
      "capResearch": "一个关于匹配机制的课程项目，数据全部公开。",
      "capTools": "解决日常小事的工具。",
      "backTop": "回到顶部 ↑",
      "navContact": "联系",
      "heroContact": "联系我",
      "labelContact": "联系方式",
      "capContact": "欢迎聊实习、项目，或这页上的任何内容。",
      "contactEmail": "邮箱",
      "contactSchool": "学校邮箱",
      "contactPhone": "电话",
      "heroIntro": "我开发了两款日常使用的工具。Dayline 帮学生发现课表冲突，HiveLab 让开发者在一个窗口中审阅多个编程助手的改动。",
      "heroResearch": "试用 Dayline",
      "hiveBody": "HiveLab 将 Claude Code、Codex 和 DeepSeek Harness 接入同一款桌面应用。各助手独立登录，开发者可以集中审批任务、检查文件差异并验收结果。",
      "hivePoint1": "为三种编程助手提供统一的插件与 Skill 管理界面。",
      "hivePoint2": "增加运行时诊断、回复耗时和 Token 用量统计，辅助排查响应延迟。",
      "hivePoint3": "把 5,136 行的调度模块拆出 5 个模块、降到 2,747 行，并维护 330+ 个测试用例和 58 组界面冒烟测试。",
      "hiveNote": "基于开源项目 <a href=\"https://github.com/tonyAmadeus/offAice\">offAice</a> 二次开发。",
      "daylineBody": "在日计划与周课表间切换，安排重复课程、检查时间冲突，并导出 PDF、PNG 或日历文件。日程保存在本地浏览器中。",
      "skip": "跳到正文",
      "navProjects": "项目",
      "navResearch": "研究",
      "navTools": "小工具",
      "heroProjects": "查看项目",
      "labelProjects": "项目",
      "hiveEyebrow": "主要项目 · 开发中",
      "hiveTitle": "HiveLab 合屋",
      "viewSource": "查看源码",
      "flow1": "讨论",
      "flow2": "审批",
      "flow3": "差异",
      "flow4": "验收",
      "ashenEyebrow": "Minecraft 模组 · 非官方同人原型",
      "ashenTitle": "灰烬征召 Ashen Draft",
      "ashenBody": "Minecraft × 战锤 40,000 生存模组技术样机，目前是 v0.9。招募三种兵种，多选指挥、单兵配装；沿荒原土路走进程序化生成的分层巢都，贿赂或击败守卫，从底巢一路往上走。还没有剧情任务系统。",
      "fact1": "单位军队上限",
      "fact2": "持久化编队",
      "fact3": "项游戏服务器测试",
      "facadeCaption": "程序化外立面投影，非游戏截图",
      "labelResearch": "研究",
      "researchEyebrow": "ECE3280 四人小组课程项目",
      "researchTitle": "对手怎么配，比分数怎么算更重要",
      "researchBody": "我们搭建了一个可配置的基准框架，用 1 万名模拟玩家和 50 万场 1v1 对局，比较 Random、Elo、MMR 和我们提出的 MMRv2 四种机制。",
      "metricHealthy": "健康玩家占比",
      "metricSpearman": "排名准确度",
      "metricConverge": "收敛场次",
      "season1": "第一赛季",
      "season2": "第二赛季",
      "showData": "查看全部数据",
      "paperRepo": "小组公开仓库",
      "finding1Title": "匹配比算分更重要",
      "finding1Body": "赛后更新公式几乎相同，只改匹配方式，Elo 的健康玩家占比就比 Random 高 55.4 个百分点。",
      "finding2Title": "公平和速度要取舍",
      "finding2Body": "MMRv2 的健康玩家最多，达到 89.25%，但收敛也最慢，要 22.2 万场。",
      "finding3Title": "排名差距其实不大",
      "finding3Body": "四种机制最终的 Spearman 都在 0.93 到 0.96 之间，差别主要落在玩家体验上。",
      "labelTools": "小工具",
      "tryOnline": "在线试用",
      "source": "源码",
      "badmintonTitle": "羽毛球场地预订助手",
      "badmintonBody": "Tampermonkey 用户脚本。按场地优先顺序选场，核对时段后填写预订表单，不读取密码和 Cookie。",
      "footer": "hhj · 香港中文大学（深圳）CSE",
      "navLabel": "页面导航",
      "themeLabel": "切换深浅色",
      "facadeAlt": "程序化生成的巢都外立面：层层退台的塔楼和亮着灯的窗",
      "metricLabel": "选择指标",
      "seasonLabel": "选择赛季"
  };

  const PAGE = {
    zh: {
      title: 'hhj · Web 与桌面应用开发',
      description: '香港中文大学（深圳）计算机科学与工程本科生 hhj 的作品集，包含 HiveLab、Dayline 和匹配机制实验。',
      langCode: 'zh-CN',
      code: '中文',
      switchLabel: '语言：中文。切换到英文 / Switch to English',
    },
    en: {
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
      langCode: 'en',
      code: 'EN',
      switchLabel: 'Language: English. Switch to Chinese',
    },
  };

  const textNodes = [...document.querySelectorAll('[data-i18n]')].map((node) => ({
    node,
    en: node.innerHTML,
    zh: CHINESE[node.dataset.i18n],
  }));
  const attributeNodes = [...document.querySelectorAll('[data-i18n-attr]')].map((node) => {
    const [attribute, key] = node.dataset.i18nAttr.split(':');
    return { node, attribute, en: node.getAttribute(attribute), zh: CHINESE[key] };
  });

  const MODELS = ['Random', 'Elo', 'MMR', 'MMRv2'];
  const DATA = {
    s1: {
      label: { zh: '第一赛季', en: 'Season 1' },
      stomp: [12.32, 1.23, 1.30, 0.74],
      jail: [58.15, 13.82, 14.17, 10.01],
      healthy: [29.53, 84.95, 84.53, 89.25],
      spearman: [0.9405, 0.9544, 0.9449, 0.9348],
      converge: [105000, 111000, 136000, 222000],
    },
    s2: {
      label: { zh: '第二赛季', en: 'Season 2' },
      stomp: [12.16, 2.14, 2.08, 1.39],
      jail: [61.15, 13.90, 14.25, 10.84],
      healthy: [26.69, 83.96, 83.67, 87.77],
      spearman: [0.9423, 0.9583, 0.9502, 0.9399],
      converge: [96000, 86000, 122000, 134000],
    },
  };
  const METRICS = {
    healthy: {
      best: Math.max,
      max: () => 100,
      format: (value) => `${value.toFixed(2)}%`,
      zh: {
        title: '健康玩家占比',
        sub: '胜率在 40% 到 60% 之间的活跃玩家，统计于 50 万场对局后',
        s1: 'Random 的 58.15% 玩家胜率低于 40%；只改匹配方式，这个比例就降到 13.82%。',
        s2: '第二赛季软重置后加入 500 名极端玩家，MMRv2 仍保持 87.77%。',
      },
      en: {
        title: 'Healthy player share',
        sub: 'Active players with a win rate between 40% and 60%, after 500,000 matches',
        s1: 'Under Random, 58.15% of players win less than 40% of their matches. Changing only the matching brings that down to 13.82%.',
        s2: 'After the Season 2 soft reset added 500 extreme players, MMRv2 still held 87.77%.',
      },
    },
    spearman: {
      best: Math.max,
      max: () => 1,
      format: (value) => value.toFixed(4),
      zh: {
        title: '排名准确度（Spearman）',
        sub: '系统排名和真实实力的一致程度，越接近 1 越准，统计于 50 万场对局后',
        s1: '四种机制相差不到 0.02，光看排名几乎分不出好坏。',
        s2: '第二赛季的趋势一致，差距依然不到 0.02。',
      },
      en: {
        title: 'Rank accuracy (Spearman)',
        sub: 'How closely system rank matches true skill, where closer to 1 is better, after 500,000 matches',
        s1: 'The four mechanisms sit within 0.02 of each other, so rankings alone barely separate them.',
        s2: 'Season 2 follows the same pattern, with the gap still under 0.02.',
      },
    },
    converge: {
      best: Math.min,
      max: (values) => Math.max(...values),
      format: (value, lang) => (lang === 'en'
        ? `${(value / 1000).toFixed(0)}k matches`
        : `${(value / 10000).toFixed(1)} 万场`),
      zh: {
        title: '收敛场次',
        sub: '同时达到三项收敛标准所需的总对局数，越少越快',
        s1: 'MMRv2 用最慢的收敛换来了最好的玩家体验，这正是公平和速度的取舍。',
        s2: '赛季软重置保留了部分信息，四种机制的收敛都比第一赛季更快。',
      },
      en: {
        title: 'Matches to converge',
        sub: 'Total matches needed to meet all three convergence criteria, where fewer is faster',
        s1: 'MMRv2 pays for the best player experience with the slowest convergence: this is the fairness-speed trade-off.',
        s2: 'The soft reset carries some information forward, so all four mechanisms converge faster than in Season 1.',
      },
    },
  };
  const TABLE = {
    zh: {
      headers: ['赛季', '机制', '健康', '胜率 &lt; 40%', '胜率 &gt; 60%', 'Spearman', '收敛场次'],
      tip: (low, high) => `胜率低于 40%：${low}% · 高于 60%：${high}%`,
    },
    en: {
      headers: ['Season', 'Mechanism', 'Healthy', 'Win rate &lt; 40%', 'Win rate &gt; 60%', 'Spearman', 'Matches to converge'],
      tip: (low, high) => `Win rate under 40%: ${low}% · over 60%: ${high}%`,
    },
  };

  const state = { metric: 'healthy', season: 's1', lang: 'en' };

  function renderBars() {
    const metric = METRICS[state.metric];
    const copy = metric[state.lang];
    const season = DATA[state.season];
    const values = season[state.metric];
    const best = metric.best(...values);
    const max = metric.max(values);
    const bars = document.getElementById('bars');

    document.getElementById('chart-title').textContent = copy.title;
    document.getElementById('chart-sub').textContent = `${season.label[state.lang]} · ${copy.sub}`;
    document.getElementById('chart-foot').textContent = copy[state.season];

    bars.replaceChildren(...MODELS.map((model, index) => {
      const bar = document.createElement('div');
      bar.className = values[index] === best ? 'bar best' : 'bar';
      bar.tabIndex = 0;
      const value = metric.format(values[index], state.lang);
      const tip = TABLE[state.lang].tip(season.jail[index].toFixed(2), season.stomp[index].toFixed(2));
      bar.setAttribute('aria-label', `${model}: ${value}`);
      bar.innerHTML = `
        <span class="name">${model}</span>
        <span class="track">
          <span class="fill" style="width:calc((100% - 112px) * ${values[index] / max})"></span>
          <span class="value">${value}</span>
        </span>
        <span class="tip">${tip}</span>`;
      return bar;
    }));
  }

  function renderTable() {
    const rows = ['s1', 's2'].flatMap((key) => MODELS.map((model, index) => {
      const season = DATA[key];
      return `<tr><td>${season.label[state.lang]}</td><td>${model}</td>
        <td>${season.healthy[index].toFixed(2)}%</td>
        <td>${season.jail[index].toFixed(2)}%</td>
        <td>${season.stomp[index].toFixed(2)}%</td>
        <td>${season.spearman[index].toFixed(4)}</td>
        <td>${season.converge[index].toLocaleString('en-US')}</td></tr>`;
    })).join('');
    const headers = TABLE[state.lang].headers.map((name) => `<th>${name}</th>`).join('');
    document.getElementById('data-table').innerHTML = `
      <thead><tr>${headers}</tr></thead>
      <tbody>${rows}</tbody>`;
  }

  function applyLanguage(lang) {
    state.lang = lang;
    const page = PAGE[lang];
    root.lang = page.langCode;
    document.title = page.title;
    document.querySelector('meta[name="description"]').content = page.description;
    textNodes.forEach((item) => { item.node.innerHTML = item[lang]; });
    attributeNodes.forEach((item) => { item.node.setAttribute(item.attribute, item[lang]); });

    const button = document.querySelector('.lang');
    button.querySelector('.lang-code').textContent = page.code;
    button.setAttribute('aria-label', page.switchLabel);

    renderBars();
    renderTable();
  }

  function preferredLanguage() {
    const stored = loadSetting(LANG_KEY);
    if (stored === 'zh' || stored === 'en') return stored;
    return 'en';
  }

  document.querySelector('.lang').addEventListener('click', () => {
    const next = state.lang === 'zh' ? 'en' : 'zh';
    saveSetting(LANG_KEY, next);
    applyLanguage(next);
  });

  function bindSegmented(id, key) {
    const group = document.getElementById(id);
    group.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      state[key] = button.dataset.value;
      group.querySelectorAll('button').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      renderBars();
    });
  }

  drawScene(true);
  bindSegmented('metric', 'metric');
  bindSegmented('season', 'season');
  applyLanguage(preferredLanguage());
})();
