import React from 'react';

const materialsUrl = 'https://web-production-b7326e11.up.railway.app/projects/tx-acceleration/docs/';

// Keep the module order and lesson numbers aligned with tx-acceleration/docs/00-project-home.md.
const modules = [
  {
    title: '从一笔交易开始',
    description: '用模拟兑换区分报价、提交和到账，在本地核对第一笔付款。',
    firstLesson: 1,
    lessons: [
      'Solana 交易加速大纲',
      '从一笔交易理解交易加速',
      '亲手提交第一笔加速交易',
    ],
    topics: [
      { id: 'delivery-clock', title: '哪一笔转账先成功' },
      { id: 'trace-identifiers', title: '用三个编号串起一笔请求' },
    ],
  },
  {
    title: '构造与接入',
    description: '从代理到网关，看系统如何限流、去重和选择投递通道。',
    firstLesson: 4,
    lessons: [
      '一笔加速交易是如何构造的',
      '系统如何接收一笔交易',
      '系统如何决定交易走哪条路',
    ],
    topics: [
      { id: 'expiry-retry', title: '超时以后该等、重发还是重新签名' },
      { id: 'proxy-admission', title: '谁决定请求能不能进入网关' },
      { id: 'gateway-queue', title: '网关怎样去重并处理队列已满' },
      { id: 'dispatch-ack', title: '一条消息由谁接、丢了怎么办' },
    ],
  },
  {
    title: 'RPC、TPU 与 Jito',
    description: '比较多节点转发、直送出块节点和交易包竞价的回执。',
    firstLesson: 7,
    lessons: [
      'RPC 多节点并发加速是如何实现的',
      '如何找到即将出块的 Leader',
      '如何通过 QUIC 直连 TPU',
      'Jito 如何让交易获得优先执行机会',
      '项目如何实现 Jito 交易加速',
    ],
    topics: [
      { id: 'rpc-fanout', title: '同一笔转账为什么能发给两个入口' },
      { id: 'rpc-endpoint-pool', title: '怎样选择发送入口并处理故障' },
      { id: 'leader-schedule', title: '怎样把交易送到当班出块者' },
      { id: 'quic-connection-reuse', title: '出块者轮换时怎样复用连接' },
      { id: 'stake-fee-tip', title: '质押权重、优先费与小费各管哪一步' },
      { id: 'pack-service-tip', title: '怎样把小费装进交易包' },
      { id: 'bundle-notification-retry', title: '交易包已受理但结果没送到怎么办' },
    ],
  },
  {
    title: '记账、确认与测量',
    description: '用签名和余额核实到账，再比较按时成功率、延迟和成本。',
    firstLesson: 12,
    lessons: [
      '如何保证交易记录不丢不重复',
      '如何判断一笔交易最终是否成功',
      '如何证明交易加速真的有效',
    ],
    topics: [
      { id: 'idempotent-ledger', title: '同一个事件到两次怎样只记一笔账' },
      { id: 'bundle-id', title: '拿到交易包编号以后查什么' },
      { id: 'reconcile-payment', title: '交易包状态和用户转账怎样对账' },
      { id: 'measure-delivery', title: '怎样证明加速真的有效' },
    ],
  },
  {
    title: '工程进阶',
    description: '在订阅断线后补齐记录，比较不同平台的投递表现。',
    firstLesson: 15,
    lessons: [
      '如何动态发现和筛选优质 RPC 节点',
      '如何实现实时链上监控与断线补偿',
      '如何比较不同交易加速平台的性能',
      '从零部署与排查一套交易加速系统',
    ],
    topics: [
      { id: 'validator-discovery', title: '怎样发现公开可用的验证者节点' },
      { id: 'subscription-backfill', title: '订阅断线后怎样把漏掉的记录补回来' },
      { id: 'slot-ranking', title: '同槽并列时怎样读平台测速榜' },
      { id: 'payment-incident', title: '全链路实战，查清这笔钱是否到账' },
    ],
  },
];

const extensions = [
  '常见的 MEV 套利方式',
  '验证者发现、交易双发与跨区提速',
  '同一笔签名交易能重发多久？',
  'SWQoS 如何分配交易接收容量？',
];

export const AccelerationOverview: React.FC = () => (
  <p className="course-detail-value-prop">
    <span>{modules.length} 个模块 · {modules.flatMap(section => section.lessons).length} 讲主课</span>
    <span>{modules.flatMap(section => section.topics).length} 个专题 · {extensions.length} 期拓展</span>
    <a className="course-materials-link" href={`${materialsUrl}project-home/`}>
      学员入口 · 专题讲义与 15 个 Go 实验
    </a>
  </p>
);

const AccelerationSchedule: React.FC = () => (
  <div className="course-detail-grid tx-acceleration-course-grid">
    {modules.map((section, index) => (
      <section className="course-chapter-card" key={section.title}>
        <div className="chapter-header">
          <span>模块 {index + 1}</span>
          <span className="duration">{section.lessons.length} 讲</span>
        </div>
        <h3>{section.title}</h3>
        <p className="chapter-description">{section.description}</p>
        <ol start={section.firstLesson}>
          {section.lessons.map(lesson => <li key={lesson}>{lesson}</li>)}
        </ol>
        <details>
          <summary>配套专题（{section.topics.length}）</summary>
          <ul>
            {section.topics.map(topic => (
              <li key={topic.id}>
                <a href={`${materialsUrl}${topic.id}/`}>{topic.title}</a>
              </li>
            ))}
          </ul>
        </details>
      </section>
    ))}
    <section className="course-chapter-card">
      <div className="chapter-header">
        <span>拓展学习</span>
        <span className="duration">{extensions.length} 期拓展 · 1 份指南</span>
      </div>
      <h3>拓展与开发网实践</h3>
      <p className="chapter-description">从跨区投递到交易重发，再用 Solana 开发网的测试币做一次自转，核对实际费用。</p>
      <ol>
        {extensions.map(lesson => <li key={lesson}>{lesson}</li>)}
      </ol>
      <p className="devnet-guide">上手指南 · 第一次用 Solana 开发网实验台</p>
    </section>
  </div>
);

export default AccelerationSchedule;
