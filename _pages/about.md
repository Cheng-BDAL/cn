---
permalink: /
title: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<link rel="stylesheet" href="./assets/css/home-intro.css?v=2">

<div class="home-intro" lang="zh-CN">
  <figure class="lab-picture">
    <a href="https://cheng-bdal.github.io/cn/photos/" aria-label="查看实验室照片墙">
      <picture>
        <source media="(max-width: 720px)" type="image/webp" srcset="https://cheng-bdal.github.io/images/home/team-768.webp 768w, https://cheng-bdal.github.io/images/home/team-1200.webp 1200w" sizes="94vw">
        <img fetchpriority="high" src="/files/实验室合照.jpg" width="2400" height="1585" alt="BDAL-RUC 实验室合影">
      </picture>
    </a>
    <figcaption>
      <b>BDAL–RUC</b>
      <span>Big Data Analytics Lab &nbsp; · &nbsp; Renmin University of China</span>
    </figcaption>
  </figure>
  <div class="prose" id="bdal-ruc简介">
    <p>大家好，我是孟澄，中国人民大学统计与大数据研究院长聘副教授、研究员、博士生导师。我本科毕业于清华大学数学系，在美国佐治亚大学师从<a href="https://bdalpingio.github.io/">马平教授</a>和<a href="https://zhonglabuga.github.io/">钟文瑄教授</a>，获得统计学博士学位。2023 年，我获得泛华统计学会（ICSA）Junior Researcher Award（全球五位）。我参与的项目获得了北京市高等教育教学成果奖二等奖。</p>
  </div>
  <div class="home-paths">
    <a class="path-row" href="https://cheng-bdal.github.io/cn/publications/" aria-label="研究方向与论文">
      <span class="path-label">研究方向与论文<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45"><path d="M3 13 13 3M4 3h9v9"/></svg></span>
      <span class="path-text">我主要研究<strong>分布数据分析与最优输运</strong>。两组数据的平均值一样，一组集中在中间，另一组却聚在两端。两个分布相距多远？只抽一小部分样本，能估准这个距离吗？我也研究统计子抽样与大规模计算、统计机器学习和工业统计。</span>
    </a>
    <a class="path-row" href="https://cheng-bdal.github.io/cn/students/" aria-label="认识团队">
      <span class="path-label">认识团队<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45"><path d="M3 13 13 3M4 3h9v9"/></svg></span>
      <span class="path-text">在人大，我和一群真诚、有冲劲的同学一起建起了 BDAL-RUC。组里有 1 位同学荣获人大授予学生的最高荣誉——<strong>吴玉章奖学金</strong>，全校每年获奖者不超过 10 人。组里共有 5 位同学获研究生综合类奖学金，其中 <b>3 位获国家奖学金</b>。2025、2026 两年，组里共有 17 人次获研究生学业奖学金一等奖（院内同年级前 30%）。同学们还曾在国际统计学盛会 JSM（联合统计会议）上蝉联学生论文奖，多次获中国工业与应用数学学会（CSIAM）优秀墙报奖。</span>
    </a>
    <a class="path-row" href="https://cheng-bdal.github.io/cn/fundings/" aria-label="科研项目">
      <span class="path-label">科研项目<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45"><path d="M3 13 13 3M4 3h9v9"/></svg></span>
      <span class="path-text">我们长期与华为合作，研究芯片版图聚类、时序数据分析与压缩、电池析锂检测等问题。团队在华为难题揭榜“火花奖”评选中获得 <strong>4 项价值奖、4 项鼓励奖</strong>。我还获得了 2025 年华为中央研究院优秀技术合作项目奖。</span>
    </a>
  </div>
</div>

## 代表性报道

<style>
  .page__content > h1,
  .page__content > h2 {
    margin: 1.45rem 0 0.65rem;
    padding-bottom: 0.35rem;
    border-bottom: 1px solid #eadfd8;
    font-size: 1.35rem;
    line-height: 1.25;
    letter-spacing: 0;
  }

  .highlight-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.8rem;
    margin: 0.2rem 0 1.1rem;
  }
  .highlight-grid a {
    display: block;
    padding: 0.65rem;
    border: 1px solid #e7e0da;
    border-left: 3px solid #8b1e2d;
    border-radius: 6px;
    background: #fbfaf8;
    color: inherit;
    text-decoration: none;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .highlight-grid a:hover {
    background: #f7f1ee;
    border-color: #d8c8bf;
  }
  .highlight-grid a:hover span {
    background: #f7e6e6;
    border-color: #cfa5a5;
    text-decoration: none;
  }
  .highlight-grid img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 5px;
  }
  .highlight-grid span {
    display: inline-block;
    max-width: 100%;
    margin-top: 0.45rem;
    padding: 0.12rem 0.48rem;
    border: 1px solid #d8c8bf;
    border-radius: 999px;
    background: #fff;
    color: #8b1e2d;
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.45;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .news-list {
    display: grid;
    gap: 0.72rem;
    margin: 0.2rem 0 1rem;
  }
  .news-card[id] { scroll-margin-top: 84px; }
  .news-card {
    padding: 0.75rem 0.85rem;
    border: 1px solid #e7e0da;
    border-left: 3px solid #8b1e2d;
    border-radius: 6px;
    background: #fbfaf8;
  }
  .news-card p {
    margin: 0.35rem 0 0;
    line-height: 1.65;
  }
  .news-card a {
    display: inline-block;
    float: right;
    margin: 0.06rem 0 0.15rem 0.55rem;
    padding: 0.12rem 0.48rem;
    border: 1px solid #d8c8bf;
    border-radius: 999px;
    background: #fff;
    color: #8b1e2d;
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.45;
    text-decoration: none;
    white-space: nowrap;
  }
  .news-card .news-reports {
    float: right;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.45rem;
    max-width: 100%;
  }
  .news-card .news-reports a {
    margin-left: 0;
  }
  .news-card p::after {
    content: "";
    display: block;
    clear: both;
  }
  .news-card a:hover {
    background: #f7e6e6;
    border-color: #cfa5a5;
    text-decoration: none;
  }
  .news-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    align-items: center;
    font-size: 0.75rem;
    letter-spacing: 0;
  }
  .news-date {
    color: #555;
    font-weight: 700;
  }
  .news-tag {
    padding: 0.1rem 0.42rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    line-height: 1.35;
  }
  .news-tag--papers {
    background: #f7e6e6;
    color: #9b1c24;
  }
  .news-tag--awards {
    background: #f6edcf;
    color: #7a5400;
  }
  .news-tag--projects {
    background: #e4f1e8;
    color: #1f6b3a;
  }
  .news-tag--team {
    background: #e4edf7;
    color: #24527a;
  }
  .news-tag--media {
    background: #e8ecef;
    color: #4a5964;
  }

  .news-more {
    margin-top: 0.8rem;
  }
  .news-more-toggle {
    display: inline-block;
    padding: 0.38rem 0.72rem;
    border: 1px solid #d8c8bf;
    border-radius: 999px;
    background: #fbfaf8;
    cursor: pointer;
    color: #8b1e2d;
    font: inherit;
    font-weight: 600;
  }
  .news-more-toggle:hover {
    background: #f7e6e6;
  }
  .news-year-heading {
    margin: 0.85rem 0 0.45rem;
    color: #555;
    font-size: 0.98rem;
  }
  @media (max-width: 720px) {
    .page__content > h1,
    .page__content > h2 {
      margin: 1.12rem 0 0.5rem;
      font-size: 1.18rem;
    }
    .highlight-grid {
      grid-template-columns: 1fr;
      gap: 0.55rem;
    }
    .highlight-grid a {
      display: grid;
      grid-template-columns: 5.6rem minmax(0, 1fr);
      gap: 0.65rem;
      align-items: center;
      padding: 0.55rem 0.62rem;
    }
    .highlight-grid img {
      aspect-ratio: 4 / 3;
      border-radius: 5px;
    }
    .highlight-grid span {
      margin-top: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: 0.82rem;
      line-height: 1.45;
    }
    .highlight-grid a:hover span {
      background: transparent;
      border-color: transparent;
    }
    .news-list {
      gap: 0.55rem;
      margin-bottom: 0.75rem;
    }
    .news-card {
      padding: 0.58rem 0.68rem;
      border-radius: 5px;
    }
    .news-card p {
      line-height: 1.52;
    }
    .news-card a {
      margin: 0.12rem 0 0.1rem 0.5rem;
    }
    .news-meta {
      gap: 0.32rem;
      font-size: 0.7rem;
    }
    .news-tag {
      padding: 0.08rem 0.34rem;
      font-size: 0.68rem;
    }
  }
  @media (max-width: 355px) {
    #site-nav .masthead__menu-item--lg { padding-right: 0; }
  }
</style>

<div class="highlight-grid">
  <a href="https://mp.weixin.qq.com/s/jtmVn6od7OL0Z7EPplROpQ">
    <picture>
      <source media="(max-width: 720px)" type="image/webp" srcset="https://cheng-bdal.github.io/images/home/huawei-320.webp">
      <img loading="lazy" decoding="async" fetchpriority="low" src="https://cheng-bdal.github.io//images/赛道.jpg" alt="华为报道孟澄三获火花奖">
    </picture>
    <span>华为报道孟澄三获“火花奖” →</span>
  </a>
  <a href="https://mp.weixin.qq.com/s/bSx9Vl2pe-LEdYZdeyDGRQ">
    <picture>
      <source media="(max-width: 720px)" type="image/webp" srcset="https://cheng-bdal.github.io/images/home/opening-320.webp">
      <img loading="lazy" decoding="async" fetchpriority="low" src="https://cheng-bdal.github.io//images/新生讲话.jpg" alt="人大报道开学典礼教师代表发言">
    </picture>
    <span>人大报道开学典礼教师代表发言 →</span>
  </a>
  <a href="https://mp.weixin.qq.com/s/OQwr1EvCYTcqG4Tm2Yl84Q">
    <picture>
      <source media="(max-width: 720px)" type="image/webp" srcset="https://cheng-bdal.github.io/images/home/alumni-400.webp">
      <img loading="lazy" decoding="async" fetchpriority="low" src="https://cheng-bdal.github.io//images/清华校友.jpg" alt="清华校友总会报道校友成长故事">
    </picture>
    <span>清华校友总会报道校友故事 →</span>
  </a>
</div>

## 最新动态

<div class="news-list">
  <article class="news-card" id="huawei-signing-2026">
    <div class="news-meta"><span class="news-date">2026年12月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>黄君烈、胡婧璇签约华为！</strong> 祝贺君烈和婧璇签约华为2012实验室建模仿真与数学应用院！继康欣来之后，组里又有两位同学即将加入华为。从一起揭榜华为难题，到如今签约华为，以后回茶思屋交流又能多见到两张熟面孔了！🎉🎉 <a href="https://cheng-bdal.github.io/cn/news/huawei-signing-2026/">签约现场 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年12月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>欧阳夏雪的大规模特征筛选论文被 Statistics and Computing 接收！</strong> 祝贺夏雪！这项工作借鉴多臂老虎机的思想，先用少量样本淘汰不太可能重要的变量，再把更多计算资源留给有潜力的变量，在捕捉非线性关系的同时大幅降低计算成本。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年12月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>三篇论文被 ICLR 2027 接收！</strong> 祝贺向智鹏、王涛、林俊一、薛敦耀等同学及合作作者！三项工作从不同角度探索最优输运与几何结构，分别研究如何高效比较高斯混合分布、如何让流匹配的生成路径互不交叉，以及如何在压缩图的同时保留其几何结构。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年12月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>三篇论文被 AAAI 2027 接收，大模型解码论文获选 Oral！</strong> 祝贺杜承朔、薛敦耀、欧阳夏雪、蒋璇、吕佳迪等同学及合作作者！三项工作分别聚焦大模型解码、指令微调数据选择和半松弛最优输运加速。其中，SCOT 和 SparSROT 均获“机器之心”专题报道！ <span class="news-reports"><a href="https://mp.weixin.qq.com/s/BL-7qrceE0rRrTmaWT48sw">SCOT 报道 →</a> <a href="https://mp.weixin.qq.com/s/IY1I4nhIZ2PGZy8vsbgQNQ">SparSROT 报道 →</a></span></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年11月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>李梦雨的序贯蒙特卡洛重采样论文被 JASA 接收！</strong> 祝贺梦雨！这项与孟澄、刘军合作的研究，用最优输运在重采样时生成新粒子，让粒子数量有限时也能保留更多样的样本。论文已于 12 月 4 日在线发表，人大统计与大数据研究院也做了专题报道。 <a href="https://mp.weixin.qq.com/s/i6o90r27Pi5Zv-byxiFr7w">阅读全文 →</a></p>
  </article>
</div>

<div class="news-more">
  <button type="button" class="news-more-toggle" onclick="var target=document.getElementById('more-news-list'); target.hidden=!target.hidden; this.textContent=target.hidden?'展开更多动态':'收起更多动态';">展开更多动态</button>
  <div id="more-news-list" hidden>

<h3 class="news-year-heading">2026</h3>

<div class="news-list">
  <article class="news-card" id="wenhao-jiang-scholarship-2026">
    <div class="news-meta"><span class="news-date">2026年11月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>蒋文浩获得硕士研究生综合类奖学金。</strong> 祝贺蒋文浩在 2026 年学生奖励评审中获得硕士研究生综合类奖学金！</p>
  </article>
  <article class="news-card" id="academic-scholarships-2026">
    <div class="news-meta"><span class="news-date">2026年10月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>十位同学获得研究生学业奖学金一等奖。</strong> 祝贺朱珺、王涛、杜承朔、欧阳夏雪、林俊一、薛敦耀、董雨铮、向智鹏、蒋文浩、黄玙凡，10位同学获得统计与大数据研究院研究生学业奖学金一等奖（年级前30%）！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年10月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>欧阳夏雪、王培泽获 CSIAM 学生论坛优秀墙报奖。</strong> 祝贺两位同学在中国工业与应用数学学会第十届学生论坛获奖！本届论坛共有135名学生参与展示，最终评出13份优秀墙报。白静言也入选论坛并参加展示。 <a href="https://mp.weixin.qq.com/s/PhRMWpL_K2bFUqnZGjzbgA">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年9月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>虚拟细胞研究获青C资助。</strong> 祝贺李梦雨的项目《面向虚拟细胞的最优传输序贯采样与条件生成研究》获国家自然科学基金青年科学基金项目（C类）资助！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年8月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>大模型解码的集成剪枝工作被 EMNLP 2026 主会接受。</strong> 祝贺薛敦耀、杜承朔、王政博等的论文《Beyond Truncation: Rethinking LLM Decoding as Ensemble Pruning》被自然语言处理顶会 EMNLP 2026 主会接收！本届共收到 17,669 篇投稿，其中 2,719 篇进入主会，主会录用率为 15.4%。该工作也被知名 AI 公众号“机器之心”宣传报道！ <a href="https://mp.weixin.qq.com/s/ChcBYE_i2YdKuBIwpFphtA">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年7月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>紫禁之巅再开场：朱珺、王培泽分享两项统计方法工作。</strong> 朱珺和王培泽受邀参加【紫禁之巅】青年学者论文分享会，分别围绕“精准投影”和“数据质量上限评估”展开报告交流；两场报告录屏已上线。 <a href="https://cheng-bdal.github.io/cn/news/zijin-summit-2026-07-31/">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年7月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>贵阳会场：李梦雨参与的合作工作亮相大会 keynote。</strong> 李梦雨赴贵阳参加第四届统计与数据科学联合会议，并参与刘军教授大会报告相关合作工作；会场上，她也与 BDAL 毕业生、波士顿大学助理教授成慧敏老师相聚交流。 <a href="https://cheng-bdal.github.io/cn/news/jcsds-guiyang-2026/">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年7月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>紫禁之巅现场：三位同学在华为茶思屋分享论文。</strong> 康欣来、薛敦耀、林俊一受邀于华为黄大年茶思屋参加【紫禁之巅】青年学者论文分享会，并围绕近期研究工作进行报告与交流；两场报告视频已上线。 <a href="https://cheng-bdal.github.io/cn/news/huawei-zijinzhi-dian-2026/">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年7月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>MP-MoE 工作亮相 ICML 2026 首尔现场。</strong> 康欣来和薛敦耀赴韩国首尔参加 ICML 2026，并在 poster 环节展示交流团队关于 MP-MoE 的最新工作。 <a href="https://cheng-bdal.github.io/cn/news/icml-2026-mp-moe/">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年6月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>两篇论文被首届 STAI-X 接收！</strong> 祝贺朱珺、王培泽、蒋文浩等同学及合作作者！两项工作分别研究如何用子空间投影改进多分类，以及如何用最优输运做非线性充分降维。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年6月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>明理书院“求索育研”项目再添新题。</strong> 祝贺黄君烈主持的《基于统计学的高精度故障预警算法研究》项目获批中国人民大学明理书院“求索育研”项目立项！ <a href="https://mp.weixin.qq.com/s/RctY4tEAfXxE1zw6Io4I-g">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年6月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>四项学生科研项目获得研究院支持。</strong> 祝贺王涛、黄君烈、薛敦耀、杜承朔申请的项目立项为 2026 年度统计与大数据研究院研究生科学研究基金项目（全院 8 位）！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年5月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>统计子抽样论文被 JCGS 接收！</strong> 祝贺林俊一、李梦雨及合作作者！这项工作用稀疏化子抽样加速大规模偏最小二乘回归。这是组里第 11 篇研究院 1B 类期刊论文。 <a href="https://mp.weixin.qq.com/s?__biz=MzI0NTE1MDk4Mg==&mid=2247493940&idx=1&sn=3f41517b696d31773e31a21693ad8c35&chksm=e8f6112b10b60af59a6e06b2b853b016819e8df11bd3e59f74027f2f0f3b6a7008093539b5aa&mpshare=1&scene=1&srcid=0612HIgIPk4SNGTgunx3oLYC&sharer_shareinfo=9485eab15d920ade4b142f3ec70593ac&sharer_shareinfo_first=9485eab15d920ade4b142f3ec70593ac#rd">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年5月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>关于MoE的改进工作被 ICML 2026 接受。</strong> 恭喜康欣来、薛敦耀、王政博、杜承朔等的论文《Breaking the Echo Chamber: A Dynamic Ensemble Pruning Perspective on MoE》被 ICML 接受，并被知名机器学习公众号“机器之心”宣传报道！ <a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&mid=2651034543&idx=2&sn=8c0a91d51644de87618d0cdd9585429d">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年5月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>人才培养项目获得北京市级认可。</strong> 《构建全员新型书院体系，打造“三跨三交三学”未来人才培养新生态》项目团队获北京市高等教育教学成果奖二等奖，孟澄是项目组成员之一。 <a href="https://mp.weixin.qq.com/s/tblNY71IJZHax3ybNhkG0A">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年4月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>四位同学在博士生论坛中获奖。</strong> 祝贺王涛、杜承朔、欧阳夏雪、林俊一荣获全国工业统计学教学研究会青年统计学家协会暨首届“茆诗松统计教育博士生论坛”Travel Award！ <a href="https://mp.weixin.qq.com/s?__biz=MzI0NTE1MDk4Mg==&mid=2247493720&idx=1&sn=33806c9917daa341d2b28715e7154461">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年3月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>Core-elements subsampling 工作被 JCGS 接受。</strong> 恭喜薛敦耀等的论文《Core-elements Subsampling for Alternating Least Squares》被 JCGS 接受！这是组里第 10 篇研究院 1B 类期刊！ <a href="https://mp.weixin.qq.com/s?__biz=MzI0NTE1MDk4Mg==&mid=2247493684&idx=1&sn=2890bbd35e47576683e9019d532ff71d&chksm=e8c4425f7136d1bed9b4acf814b19ef8179428e79e09fa51e30af3cdfa9842fd2b54290b4c16&mpshare=1&scene=1&srcid=0414OajaNWC2FQBekHecF670&sharer_shareinfo=bcb12df34a4a3d6bd935ea3dc2d09229&sharer_shareinfo_first=bcb12df34a4a3d6bd935ea3dc2d09229#rd">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年3月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>薛敦耀入选学校拔尖创新人才培育资助计划。</strong> 祝贺薛敦耀入选 2025-2026 学年中国人民大学“拔尖创新人才培育资助计划”（全院2位），这是继李梦雨之后团队成员第二次获此殊荣！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年3月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>团队再次获得华为难题揭榜“火花奖”。</strong> 祝贺朱珺和孟澄参与的“析锂在线检测”难题荣获华为难题揭榜第 131 期“火花奖”！ <a href="https://mp.weixin.qq.com/s/aECgm4y8pQs_ImBtHJ-7Pw">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年1月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>最优输运稀疏化工作获得期刊认可。</strong> 恭喜欧阳夏雪等的论文《Sparsification Techniques for Large-scale Optimal Transport Problems》被 WIREs Computational Statistics 接受，并被知名统计公众号“统计之都”宣传报道！ <a href="https://mp.weixin.qq.com/s/f_F0dMu3QbU_GCBHDJIv4A">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年1月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>刚体不变性度量工作被 ICLR 接受。</strong> 恭喜林俊一、薛敦耀等的论文《An Efficient SE(p)-Invariant Transport Metric Driven by Polar Transport Discrepancy-Based Representation》被 ICLR 接受，并被知名 AI 公众号“机器之心”宣传报道！ <a href="https://mp.weixin.qq.com/s/JMUyM_UScUCKwxmcGBlTAQ">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年1月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>华为合作项目获得年度认可。</strong> 孟澄荣获2025年华为公司中央研究院优秀技术合作项目奖！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2026年1月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>五位同学入选 RUC 统计学子成长图鉴。</strong> 祝贺李梦雨、黄君烈、杜承朔、王涛、薛敦耀，五位同学荣登2025年RUC统计学子成长图鉴！ <a href="https://mp.weixin.qq.com/s/ZAW9in5xx4kh3uWEm1sinA">阅读全文 →</a></p>
</article>
</div>

<h3 class="news-year-heading">2025</h3>

<div class="news-list">
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>博士后研究继续获得支持。</strong> 祝贺李梦雨获得中国博士后科学基金面上资助！ <a href="https://mp.weixin.qq.com/s/Ziaz-dZziQIdrkS6bBu6uQ">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>NeurIPS 线下交流再添团队身影。</strong> 祝贺王涛受邀参加 NeurIPS 2025 北京线下分享会，并做墙报展示。 <a href="https://mp.weixin.qq.com/s/DaLrbOeDIacQ-XAorbPVGA">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>清华体育人的成长故事被记录。</strong> 孟澄作为25位清华体育人代表之一讲述体育代表队的成长与故事。 <a href="https://mp.weixin.qq.com/s/vy3i4iGzefxdtZy2zuq0dQ">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>多模态图像配准工作被 Pattern Recognition 接受。</strong> 恭喜李梦雨等的论文《Iterative Optimal Transport for Multimodal Image Registration》被 Pattern Recognition 接受！这是组里的第 13 篇人大 A- 类期刊！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>CSIAM 学生论坛墙报奖表现亮眼。</strong> 祝贺黄君烈、杜承朔、王涛、薛敦耀，4位同学荣获中国工业与应用数学学会（CSIAM）第九届学生论坛优秀墙报奖，<strong>获奖数量位列参赛单位首位</strong>，并获人大新闻网报道！ <a href="https://mp.weixin.qq.com/s/krRC5HjTbBXFPWO6ZEP19Q">微信报道 →</a> <a href="https://news.ruc.edu.cn/1984663406100312065.html">人大新闻 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年11月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>朱珺获得博士研究生综合类奖学金。</strong> 祝贺朱珺获得博士研究生综合类奖学金（全院4位）！</p>
  </article>
  <article class="news-card" id="academic-scholarships-2025">
    <div class="news-meta"><span class="news-date">2025年10月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>七位同学获得研究生学业奖学金一等奖。</strong> 祝贺黄君烈，朱珺，王涛，欧阳夏雪，林俊一，薛敦耀，向智鹏，7位同学获得统计与大数据研究院研究生学业奖学金一等奖（年级前30%）！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年10月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>Stat2Spark 团队亮相明理书院学术年会。</strong> 黄君烈代表 Stat2Spark 团队参加明理书院2025年学术年会，获林尚立校长颁发 “明理书院优秀科研团队奖”，并在明理创新实验室分论坛上分享展示了团队最新科研成果。 <a href="https://mp.weixin.qq.com/s/LEnJWeN-nbosP2ZigYn-pQ?scene=1&click_id=1">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年10月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>本科教学成果获得人大特等奖。</strong> 《构建全员新型书院体系，打造“三跨三交三学”未来人才培养新生态》项目团队获中国人民大学教学成果奖（本科）特等奖，孟澄是项目组成员之一。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年10月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>研究生教学成果获得人大一等奖。</strong> 《“大数据统计学+”新质交叉国际性人才培养体系构建与实践》项目团队获中国人民大学教学成果奖（研究生）一等奖，孟澄是项目组成员之一。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年9月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>区间值随机对象相关性工作被 Statistics and Computing 接受。</strong> 恭喜康欣来，欧阳夏雪等的论文《Hausdorff Correlation for Interval-valued Random Objects》被 Statistics and Computing 接受！这是组里的第 12 篇人大 A- 类期刊！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年9月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>3DGS 高斯压缩工作获 NeurIPS Spotlight。</strong> 恭喜王涛、李梦雨、曾舸舵等的论文《Gaussian Herding across Pens: An Optimal Transport Perspective on Global Gaussian Reduction for 3DGS》被 NeurIPS（Spotlight）接受，并被知名机器学习公众号“机器之心”宣传报道！ <a href="https://mp.weixin.qq.com/s/N34W_LK0jYPrmWWtGxVp4w">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年8月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>欧阳夏雪主持的研究生科研基金项目获批。</strong> 祝贺欧阳夏雪主持的《自适应子采样驱动的高效特征筛选与生物启发编码拓展和稀疏化表示方法》立项为2025年度统计与大数据研究院研究生科学研究基金项目！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年8月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>主动学习训练算法 SPOT 被 BDMA 接受。</strong> 恭喜孟澄等的论文《SPOT: An Active Learning Algorithm for Efficient Deep Neural Network Training》被 Big Data Mining and Analytics（IF: 13.6）接受！</p>
  </article>
  <article class="news-card" id="shuimu-scholar-2025">
    <div class="news-meta"><span class="news-date">2025年7月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>李梦雨入选清华大学“水木学者”计划。</strong> 祝贺李梦雨入选清华大学“水木学者”计划！“水木学者”计划是清华大学重点打造的高层次青年人才培养计划，目标是培养一批潜心学术、勇于创新、具有强烈社会责任感和国际视野的优秀青年学者。每年支持人数不超过100人。</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年6月</span><span class="news-tag news-tag--media">媒体报道</span></div>
    <p><strong>统计学专业介绍登上多平台。</strong> 孟澄受邀在多平台介绍统计学专业并分享成长中的小故事。 <a href="https://www.bilibili.com/video/BV1gZM1zSEKs/?spm_id_from=333.337.search-card.all.click&vd_source=e6527d198967f47b463a38a48f92d812">观看视频 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年6月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><span class="news-emphasis--red"><strong>李梦雨获得中国人民大学学生最高荣誉。</strong> 祝贺李梦雨获得“吴玉章奖学金”！“吴玉章奖学金”是我校学生最高荣誉，颁发给德智体美劳全面发展、最能体现学校人才培养目标的毕业年级学生，每年博士生仅四个名额！ <a href="https://mp.weixin.qq.com/s/zID17NSsC8q4sK_bimLOJQ">阅读全文 →</a></span></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年6月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>双重最优输运基因调控网络工作被 Bioinformatics 接受。</strong> 恭喜李梦雨等的论文《Double Optimal Transport for Differential Gene Regulatory Network Inference with Unpaired Samples》被 Bioinformatics 接受！这是组里的第 11 篇人大 A- 类期刊！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年5月</span><span class="news-tag news-tag--team">团队动态</span></div>
    <p><strong>李梦雨和黄倩楠顺利通过毕业答辩。</strong> 祝贺李梦雨（博士）和黄倩楠（硕士）顺利通过论文毕业答辩！借用悟空学筋斗云时菩提祖师的一句话，“世上无难事，只怕有心人”；愿信心和恒心助你如虎添翼；愿你的理想主义不灭，继续做“顶天立地”的研究；愿你面对未来更大的挑战时也能充满力量，无惧，无忧。Cheers！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年5月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>二维自回归杠杆分数近似工作被 JCGS 接受。</strong> 恭喜黄君烈、康欣来、黄倩楠等的论文《Efficient Approximation of Leverage Scores in Two-dimensional Autoregressive Models with Application to Image Anomaly Detection》被 JCGS 接受！这是组里第 9 篇研究院 1B 类期刊！ <a href="https://mp.weixin.qq.com/s/68Qa5Yv9DNXlm035fzIhjQ">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年5月</span><span class="news-tag news-tag--media">媒体报道</span></div>
    <p><span class="news-emphasis--red"><strong>孟澄作为清华毕业十年校友代表发言。</strong> 孟澄作为毕业十年校友代表受邀出席清华大学校党委书记邱勇主持的主题座谈会并发言，并被清华大学统计与数据科学系报道！ <a href="https://mp.weixin.qq.com/s/d8KrSRIqVNIQVdvBO0yjFw">活动报道 →</a> <a href="https://mp.weixin.qq.com/s/utOxnb63ZurO7jPo6NpkAg">院系报道 →</a></span></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年4月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>三位同学获得博士生论坛 Travel Award。</strong> 祝贺林俊一、黄君烈、薛敦耀获得 Travel Award，入选全国工业统计学教学研究会青年统计学家协会年会暨第三届统计理论及其应用国际研讨会博士生论坛，并被知名学术平台狗熊会转发报道！ <a href="https://mp.weixin.qq.com/s/ko2HoiA6hpjWPdyo8Q8E-g">论坛报道 →</a> <a href="https://mp.weixin.qq.com/s/secOUhCJQb0NYumfMlM5qQ">平台报道 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年3月</span><span class="news-tag news-tag--projects">项目与合作</span></div>
    <p><strong>团队第三次获得华为难题揭榜“火花奖”。</strong> 祝贺孟澄带领学生郑皓、王涛、梁浩贤、李梦雨荣获华为难题揭榜第 114 期“火花奖”，这是团队第三次获此殊荣；梁浩贤也接受明理书院采访。 <a href="https://mp.weixin.qq.com/s/NXFraboslDTdyHaGAFEjFA">华为报道 →</a> <a href="https://mp.weixin.qq.com/s/0SyJYpWQNhOvDi2sjYaxOg">我的火花时光 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2025年3月</span><span class="news-tag news-tag--papers">论文成果</span></div>
    <p><strong>双曲空间 Wasserstein 距离工作被 IEEE TNNLS 接受。</strong> 恭喜李涛、朱珺等的论文《Efficient Variants of Wasserstein Distance in Hyperbolic Space via Space-filling Curve Projection》被 IEEE TNNLS（IF: 10.2）接受！这是组里第三篇研究院 1A 类期刊！ <a href="https://mp.weixin.qq.com/s/1LUVaZowmOd9oIREQAScgA">阅读全文 →</a></p>
</article>
</div>

<h3 class="news-year-heading">2024</h3>

<div class="news-list">
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2024年12月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>李梦雨入选中国科协青年人才托举工程。</strong> 祝贺李梦雨入选2024年度中国科协青年人才托举工程博士生专项计划！托举学会为中国现场统计研究会。这是该计划的首届实施，全国约3000人入选。 <a href="https://mp.weixin.qq.com/s/rRtjWDszTF0U0GonVTHsRA">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2024年11月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>黄倩楠获得京东奖学金提名。</strong> 祝贺黄倩楠获得2024年京东奖学金提名！ <a href="https://mp.weixin.qq.com/s/yr_M4j9BJM41Ku5_H25O0Q">阅读全文 →</a></p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2024年11月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>黄倩楠获得国家奖学金。</strong> 祝贺黄倩楠荣获2024年国家奖学金！继李梦雨的2023年博士国家奖学金和林殿钧的2021年硕士国家奖学金之后，这是BDAL实验室第三个国奖！</p>
  </article>
  <article class="news-card">
    <div class="news-meta"><span class="news-date">2024年10月</span><span class="news-tag news-tag--awards">学生荣誉</span></div>
    <p><strong>李梦雨获得 CSIAM 年会优秀墙报奖。</strong> 祝贺李梦雨荣获中国工业与应用数学学会第22届年会优秀墙报奖! <a href="https://mp.weixin.qq.com/s/ffKNLItqx5vv-P0r3Yd2QQ">阅读全文 →</a></p>
</article>
</div>
</div>
</div>

<script>
(() => {
  function revealLinkedNews() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card || !card.matches(".news-card")) return;
    if (card.closest("#more-news-list[hidden]")) {
      document.querySelector(".news-more-toggle").click();
    }
    card.scrollIntoView({ block: "start" });
  }
  window.addEventListener("load", revealLinkedNews);
  window.addEventListener("hashchange", revealLinkedNews);
})();
</script>
