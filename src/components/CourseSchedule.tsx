import React, { useState } from 'react';
import './CourseSchedule.css';
import wechatQrImage from '../assets/images/wechat.jpg';

type PricingPlan = {
  id: number;
  name: string;
  /** 套餐类别：咨询 / 录播 / 小班 / 1V1 */
  category: string;
  price: number | null;
  currency: 'USDT' | '人民币';
  priceSuffix?: string;
  priceCaption?: string;
  description: React.ReactNode;
  badge?: string;
  /** 主推套餐高亮显示 */
  featured?: boolean;
  /** 与 PILLAR_COPY 五项对应，true 表示本套餐含该项 */
  pillars: [boolean, boolean, boolean, boolean, boolean];
  features: Array<string | React.ReactNode>;
};

const PILLAR_COPY: readonly [string, string, string, string, string] = [
  'DEX 聚合器录播课程',
  'Pumpfun合约从零到一实现',
  'Router 路由聚合器实战项目',
  '预测市场全栈实战',
  '智能合约审计',
];

const accelerationBenefits = [
  <a
    key="trading-acceleration"
    className="price-highlight-text price-feature-link"
    href="?course=tx-acceleration#course-detail"
    aria-label="查看交易加速课程课表"
  >
    交易加速课程
  </a>,
  <span key="future-courses" className="price-highlight-text">后续所有新课程免费学习</span>,
];

const CourseSchedule: React.FC = () => {
  const [showWechatModal, setShowWechatModal] = useState(false);

  const openWechatModal = () => setShowWechatModal(true);
  const closeWechatModal = () => setShowWechatModal(false);

  const pricingPlans: PricingPlan[] = [
    {
      id: 0,
      name: '咨询服务',
      category: '咨询',
      price: null,
      currency: '人民币',
      description: '职业规划 · 模拟面试 · 简历优化',
      pillars: [false, false, false, false, false],
      features: [
        <span key="career-planning" className="price-highlight-text">职业生涯规划及建议：500 元/次</span>,
        <span key="career-credit" className="price-highlight-text">职业规划咨询费可抵扣课程费用</span>,
        <span key="mock-interview" className="price-highlight-text">模拟面试：300 元/次</span>,
        <span key="resume-review" className="price-highlight-text">简历优化：200 元/次</span>,
      ],
    },
    {
      id: 1,
      name: '录播专项课',
      category: '录播',
      price: 1999,
      currency: '人民币',
      priceSuffix: '起',
      priceCaption: '按项目选购，以下为各专项价格',
      description: '只学当前需要的项目 · 按自己的节奏学习',
      pillars: [false, false, false, false, false],
      features: [
        'DEX 聚合器：3,999 元',
        'Pumpfun 合约：1,999 元',
        'Router 路由聚合器：2,999 元',
        '预测市场：1,999 元',
        '交付所选专项的录播、配套代码、练习与答案解析',
        '具体链版本与章节以对应课程目录为准',
      ],
    },
    {
      id: 2,
      name: '单方向录播套餐',
      category: '录播',
      price: 6800,
      currency: '人民币',
      description: 'Solana 或 EVM，选择一个方向系统学习',
      pillars: [true, true, true, true, false],
      features: [
        '以上四个项目对应所选方向的录播内容',
        '配套代码、课后练习与答案解析',
        '按课程目录自主安排学习进度，录播可反复观看',
      ],
    },
    {
      id: 3,
      name: '双方向录播套餐',
      category: '录播',
      price: 10800,
      currency: '人民币',
      description: 'Solana + EVM，覆盖两个方向的项目课程',
      pillars: [true, true, true, true, false],
      features: [
        '以上四个项目的 Solana 与 EVM 对应录播内容',
        '配套代码、课后练习与答案解析',
        '按课程目录自主安排学习进度，录播可反复观看',
      ],
    },
    {
      id: 4,
      name: '录播 + 直播小班',
      category: '小班',
      price: 15000,
      currency: '人民币',
      description: '录播自主学习 · 周末直播答疑与行业分享',
      badge: '主推',
      featured: true,
      pillars: [true, true, true, true, false],
      features: [
        '包含双方向录播套餐的全部课程、代码与练习',
        ...accelerationBenefits,
        '随时购买；购买后 1 年内每周末答疑',
        '直播提供回放；具体时段提前在班级群公布',
        '助教负责日常基础问题；复杂问题汇总后进入直播答疑',
        '简历修改 1 次、模拟面试 1 次，并提供求职方向建议',
        '付费社群、周末直播与答疑权益自购买日起持续 1 年',
        <a
          key="small-class-english-membership"
          className="price-highlight-text price-feature-link"
          href="https://biguo.me/"
          target="_blank"
          rel="noopener noreferrer"
        >
          英语学习路径规划+英语产品年度会员：https://biguo.me/
        </a>,
      ],
    },
    {
      id: 5,
      name: '1v1 vip班',
      category: '1V1',
      price: 30000,
      currency: '人民币',
      description: '1V1 专属辅导 · 作业批改 · 就业指导',
      pillars: [true, true, true, true, true],
      features: [
        <span key="one-to-one-wallet" className="price-highlight-text">Wallet 钱包完整课程</span>,
        ...accelerationBenefits,
        '1V1 直播带练 + 作业批改',
        '简历修改 + 求职指导',
        '模拟面试 + 面经复盘',
        '专属答疑（高频交流）',
        <a
          key="one-to-one-english-membership"
          className="price-highlight-text price-feature-link"
          href="https://biguo.me/"
          target="_blank"
          rel="noopener noreferrer"
        >
          英语学习路径规划+英语产品年度会员：https://biguo.me/
        </a>,
      ],
    },
  ];

  return (
    <div>
      <section id="fee" className="course-fee">
        <div className="section-transition-top"></div>
        <div className="section-header">
          <h2>课程与咨询服务</h2>
          <p>录播专项 · 单方向录播 · 双方向录播 · 录播 + 直播小班，<strong className="fee-note-highlight">按需选择学习与服务</strong></p>
        </div>
        <aside className="fee-authenticity-notice" role="note">
          <p>
            现在市面上看到卖聚合器相关课程的，基本都是盗版我资料流出去的。
            <a
              className="fee-authenticity-notice__link fee-authenticity-notice__link--highlight"
              href="https://www.bilibili.com/video/BV1NqDJB4Eh2/"
              target="_blank"
              rel="noopener noreferrer"
            >
              查看具体情况（被盗版维权进展 · B 站）
            </a>
            很多没有后续维护等，注意辨别。
            DEX 聚合、Pumpfun、路由等都是公司实际项目，并结合阅读大量源码、与行业内朋友交流之后独立研发出来，内容质量和售后都有保障。
          </p>
        </aside>

        <div className="fee-container">
          {pricingPlans.map((plan) => (
            <div key={plan.id} className={`price-card ${plan.featured ? 'featured' : ''}`}>
              {plan.badge && <div className="price-badge">{plan.badge}</div>}
              <span className={`price-category price-category--${plan.category === '1V1' || plan.category === '小班' ? 'class' : 'self'}`}>
                {plan.category}
              </span>
              <h3>{plan.name}</h3>
              <div className="price">
                {plan.priceCaption && <div className="price-rmb">{plan.priceCaption}</div>}
                {plan.price === null ? (
                  <div className="price-row price-row--sale">
                    <span className="amount price-per-session">按次收费</span>
                    <span className="currency">{plan.currency}</span>
                  </div>
                ) : (
                  <div className="price-row price-row--sale">
                    <span className="amount">{plan.price.toLocaleString('en-US')}</span>
                    <span className="currency">{plan.currency}</span>
                    {plan.priceSuffix && <span className="price-suffix">{plan.priceSuffix}</span>}
                  </div>
                )}
              </div>
              <p className="price-description">{plan.description}</p>
              <ul className="price-features">
                {PILLAR_COPY.map((pillarText, i) =>
                  plan.pillars[i] ? (
                    <li key={`pillar-${plan.id}-${i}`}>
                      <span className="price-highlight-text">{pillarText}</span>
                    </li>
                  ) : null,
                )}
                {plan.features.map((feature, index) => (
                  <li key={`feat-${plan.id}-${index}`}>{feature}</li>
                ))}
              </ul>
              <button type="button" className="btn primary" onClick={openWechatModal}>
                咨询详情
              </button>
            </div>
          ))}
        </div>

        <div className="section-transition-bottom"></div>
      </section>

      {showWechatModal && (
        <div className="wechat-modal-overlay" onClick={closeWechatModal}>
          <div className="wechat-modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close-modal-btn" onClick={closeWechatModal}>
              ×
            </button>
            <h3>扫描二维码联系我们</h3>
            <div className="wechat-qr-container">
              <img src={wechatQrImage} alt="微信二维码" className="wechat-qr-image" />
            </div>
            <p>请扫描上方二维码添加up微信</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseSchedule;
