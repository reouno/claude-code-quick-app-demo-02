// Mock data for the sales automation prototype.
// All display copy is intentionally in Japanese per design spec.

export const stats = [
  { label: 'Leads Sourced', value: '1,284', delta: '+128 今週', trend: 'up' },
  { label: 'Emails Sent', value: '842', delta: '+64 today', trend: 'up' },
  { label: 'Reply Rate', value: '18.6%', delta: '+2.4 pt', trend: 'up' },
  { label: 'Meetings Booked', value: '27', delta: '+5 今週', trend: 'up' },
]

export const weeklyChart = [
  { day: 'Mon', sent: 120, replied: 18 },
  { day: 'Tue', sent: 156, replied: 24 },
  { day: 'Wed', sent: 98, replied: 16 },
  { day: 'Thu', sent: 172, replied: 32 },
  { day: 'Fri', sent: 140, replied: 28 },
  { day: 'Sat', sent: 42, replied: 6 },
  { day: 'Sun', sent: 28, replied: 4 },
]

export const funnel = [
  { label: 'Sourced', value: 1284, pct: 100 },
  { label: 'Contacted', value: 842, pct: 66 },
  { label: 'Opened', value: 512, pct: 40 },
  { label: 'Replied', value: 156, pct: 12 },
  { label: 'Meeting', value: 27, pct: 2 },
]

export const activity = [
  {
    time: '14:32',
    tag: 'REPLIED',
    body: '株式会社リンクテイル 佐藤 健一 様からポジティブな返信を受領しました。',
  },
  {
    time: '14:18',
    tag: 'SENT',
    body: 'キャンペーン「Q2-Outreach-JP」から 48件 のコールドメールを送信しました。',
  },
  {
    time: '13:54',
    tag: 'SOURCED',
    body: 'エージェントが SaaS 業界の新規リード 126件 を獲得しました。',
  },
  {
    time: '13:21',
    tag: 'MEETING',
    body: '4月18日(金) 15:00 に アローズ・テクノロジーズ 中村様との商談を登録しました。',
  },
  {
    time: '12:40',
    tag: 'DRAFTED',
    body: 'フォローアップ文面を 34件 生成しました。承認待ちです。',
  },
  {
    time: '11:02',
    tag: 'BOUNCED',
    body: 'バウンス率が 1.4% まで低下。送信ドメインの健全性は良好です。',
  },
]

export const leads = [
  {
    id: 'L-10482',
    name: '株式会社リンクテイル',
    contact: '佐藤 健一',
    title: 'マーケティング本部長',
    industry: 'SaaS / マーケティング',
    employees: '120名',
    location: '東京都 渋谷区',
    status: 'replied',
    stage: '返信あり',
    score: 92,
    lastTouch: '2026-04-12',
    sent: 3,
    opened: 5,
    sequence: 'Q2-Outreach-JP',
    website: 'linktail.co.jp',
  },
  {
    id: 'L-10481',
    name: 'アローズ・テクノロジーズ',
    contact: '中村 明美',
    title: 'CTO',
    industry: 'FinTech',
    employees: '48名',
    location: '東京都 港区',
    status: 'meeting',
    stage: '商談確定',
    score: 96,
    lastTouch: '2026-04-12',
    sent: 4,
    opened: 6,
    sequence: 'FinTech-Growth',
    website: 'arrows-tech.jp',
  },
  {
    id: 'L-10479',
    name: 'グローバルブリッジ株式会社',
    contact: '田中 良太',
    title: '事業開発マネージャー',
    industry: '人材 / HR Tech',
    employees: '340名',
    location: '大阪府 北区',
    status: 'opened',
    stage: '開封済み',
    score: 81,
    lastTouch: '2026-04-11',
    sent: 2,
    opened: 4,
    sequence: 'Q2-Outreach-JP',
    website: 'globalbridge.co.jp',
  },
  {
    id: 'L-10477',
    name: '株式会社ミストラル',
    contact: '山本 詩織',
    title: 'プロダクトマネージャー',
    industry: 'EC / リテール',
    employees: '80名',
    location: '福岡県 福岡市',
    status: 'sent',
    stage: '送信済み',
    score: 74,
    lastTouch: '2026-04-11',
    sent: 1,
    opened: 0,
    sequence: 'Retail-Intro',
    website: 'mistral-jp.com',
  },
  {
    id: 'L-10476',
    name: 'ノースポイント合同会社',
    contact: '鈴木 慎吾',
    title: '代表取締役',
    industry: '製造 / IoT',
    employees: '24名',
    location: '愛知県 名古屋市',
    status: 'queued',
    stage: '送信予定',
    score: 68,
    lastTouch: '2026-04-10',
    sent: 0,
    opened: 0,
    sequence: 'Manufacturing-IoT',
    website: 'northpoint.jp',
  },
  {
    id: 'L-10472',
    name: '株式会社セレスタ',
    contact: '伊藤 美緒',
    title: '営業部長',
    industry: 'B2B SaaS',
    employees: '210名',
    location: '東京都 千代田区',
    status: 'opened',
    stage: '開封済み',
    score: 79,
    lastTouch: '2026-04-10',
    sent: 2,
    opened: 3,
    sequence: 'Q2-Outreach-JP',
    website: 'celesta.co.jp',
  },
  {
    id: 'L-10469',
    name: '株式会社ウェイブリンク',
    contact: '木村 拓也',
    title: 'VP of Sales',
    industry: 'AdTech',
    employees: '60名',
    location: '東京都 新宿区',
    status: 'replied',
    stage: '返信あり',
    score: 88,
    lastTouch: '2026-04-09',
    sent: 3,
    opened: 4,
    sequence: 'AdTech-Growth',
    website: 'wavelink.co.jp',
  },
  {
    id: 'L-10465',
    name: 'ブルームワークス株式会社',
    contact: '高橋 理恵',
    title: '人事部長',
    industry: '人材 / HR Tech',
    employees: '150名',
    location: '京都府 京都市',
    status: 'bounced',
    stage: '配信エラー',
    score: 52,
    lastTouch: '2026-04-09',
    sent: 1,
    opened: 0,
    sequence: 'HR-Tech-Push',
    website: 'bloomworks.jp',
  },
  {
    id: 'L-10460',
    name: '株式会社アクロスフィア',
    contact: '松本 陽介',
    title: 'COO',
    industry: 'ヘルスケア',
    employees: '95名',
    location: '北海道 札幌市',
    status: 'sent',
    stage: '送信済み',
    score: 71,
    lastTouch: '2026-04-08',
    sent: 1,
    opened: 1,
    sequence: 'Healthcare-Intro',
    website: 'acrosphere.jp',
  },
  {
    id: 'L-10455',
    name: '株式会社ハイランド',
    contact: '渡辺 翔',
    title: 'マーケティングディレクター',
    industry: 'SaaS / マーケティング',
    employees: '180名',
    location: '東京都 品川区',
    status: 'queued',
    stage: '送信予定',
    score: 66,
    lastTouch: '2026-04-08',
    sent: 0,
    opened: 0,
    sequence: 'Q2-Outreach-JP',
    website: 'highland-jp.com',
  },
]

export const leadDetails = {
  'L-10482': {
    summary:
      'マーケティングオートメーションの導入を検討中。昨年以降、リード獲得施策を内製化する方針。BtoB SaaS 向けのコールドメール最適化に強い関心を示している。',
    tags: ['Hot Lead', 'SaaS', 'Decision Maker', 'Tokyo'],
    timeline: [
      {
        time: '2026-04-12 14:32',
        action: '返信受領',
        detail:
          '「具体的な機能を詳しく聞きたい。来週どこかで 30 分ほど時間を取れますか？」',
        type: 'accent',
      },
      {
        time: '2026-04-12 09:12',
        action: 'メール開封 (3回目)',
        detail: 'リンク内の製品ページを約 2分40秒閲覧しました。',
        type: 'success',
      },
      {
        time: '2026-04-11 08:00',
        action: 'フォローアップメール送信',
        detail:
          'シーケンス「Q2-Outreach-JP / Step 2」を AI エージェントが自動送信。',
      },
      {
        time: '2026-04-09 10:45',
        action: '初回コールドメール送信',
        detail:
          'パーソナライズ文面を生成 · 業界レポートのリンク付き · 送信者スコア 94/100',
      },
      {
        time: '2026-04-09 09:50',
        action: 'エージェントがリードを獲得',
        detail:
          '検索条件: 「SaaS / マーケティング責任者 / 従業員100-300名」で発見。',
      },
    ],
    latestEmail: {
      from: 'agent@hermes.ai',
      to: 'sato.k@linktail.co.jp',
      date: '2026-04-11 08:00',
      subject: '佐藤様へ: リード獲得の内製化を実現した 3 つのヒント',
      body: `佐藤様

お世話になっております。Hermes の AI エージェントです。
先日お送りした資料の続報として、リード獲得の内製化に成功した
SaaS 企業 3 社の事例を簡単にまとめました。

・事例1: 月間 500 件のパイプライン自動生成
・事例2: 返信率を 6% から 21% へ改善
・事例3: 営業1名あたりの商談数が 3.2 倍に

もしご興味があれば、15 分ほどオンラインで
具体的な仕組みをお話しできればと思います。
来週、火・水・木のいずれかでご都合いかがでしょうか。

—
Hermes · Sales Automation`,
    },
  },
}

export const defaultDetail = {
  summary:
    'エージェントが獲得したリード。現在のシーケンスに従ってコールドメールを自動配信しています。',
  tags: ['Prospect', 'Outbound'],
  timeline: [
    {
      time: '2026-04-11 08:00',
      action: '初回コールドメール送信',
      detail: 'AI エージェントがパーソナライズ文面を生成し自動送信しました。',
    },
    {
      time: '2026-04-10 18:12',
      action: 'エージェントがリードを獲得',
      detail: '業界・規模・役職の条件に合致したため、シーケンスに追加しました。',
    },
  ],
  latestEmail: {
    from: 'agent@hermes.ai',
    to: 'contact@example.co.jp',
    date: '2026-04-11 08:00',
    subject: 'ご担当者様へ: 営業リード獲得の自動化についてのご提案',
    body: `ご担当者様

Hermes の AI エージェントよりご連絡差し上げました。
貴社の事業領域において、リード獲得の工数を
約 70% 削減した事例がございます。

・ターゲットリスト自動生成
・コールドメール自動作成・配信
・返信内容の要約と商談調整

もしご興味がございましたら、15 分ほどで
概要をご案内できればと存じます。

—
Hermes · Sales Automation`,
  },
}
