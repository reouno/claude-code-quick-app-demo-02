import { stats, weeklyChart, funnel, activity } from '../data/mockData'

export default function Dashboard() {
  const maxSent = Math.max(...weeklyChart.map((d) => d.sent))

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-subtitle">Overview · Q2 2026</div>
          <h1 className="page-title">Good afternoon, Kenji.</h1>
        </div>
        <div className="page-actions">
          <button className="btn btn-ghost">Export</button>
          <button className="btn btn-primary">+ New Sequence</button>
        </div>
      </div>

      {/* Agent status */}
      <div className="section">
        <div className="agent-card">
          <div className="agent-status">
            <span className="pulse" />
            Agent Running · Q2-Outreach-JP
          </div>
          <div className="agent-task">
            現在、<strong>48件</strong> のコールドメールを順次配信中。
            <span className="muted">
              {' '}
              次のバッチは 16:00 JST 予定 · パーソナライズ文面生成中 (34/48)
            </span>
          </div>
          <div className="agent-meta">
            <div>
              Today's Target
              <strong>120 leads</strong>
            </div>
            <div>
              Processed
              <strong>86</strong>
            </div>
            <div>
              In Queue
              <strong>34</strong>
            </div>
            <div>
              Drafts Pending
              <strong>12</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="section">
        <div className="section-header">
          <div className="section-title">Key Metrics</div>
          <div className="section-meta">Last 7 days</div>
        </div>
        <div className="stat-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-delta ${s.trend}`}>↗ {s.delta}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="cols">
        {/* Chart */}
        <div className="section">
          <div className="section-header">
            <div className="section-title">Outbound Volume</div>
            <div className="section-meta">This week</div>
          </div>
          <div className="chart">
            {weeklyChart.map((d) => {
              const sentHeight = (d.sent / maxSent) * 100
              const repliedHeight = (d.replied / maxSent) * 100
              return (
                <div key={d.day} className="chart-bar-wrap">
                  <div className="chart-bar-stack">
                    <div
                      className="chart-bar"
                      style={{ height: `${sentHeight - repliedHeight}%` }}
                    />
                    <div
                      className="chart-bar replied"
                      style={{ height: `${repliedHeight}%` }}
                    />
                  </div>
                  <div className="chart-label">{d.day}</div>
                </div>
              )
            })}
          </div>
          <div className="chart-legend">
            <span>
              <span className="dot" style={{ background: '#333' }} /> Sent
            </span>
            <span>
              <span className="dot" style={{ background: '#D06A57' }} />{' '}
              Replied
            </span>
          </div>
        </div>

        {/* Funnel */}
        <div className="section">
          <div className="section-header">
            <div className="section-title">Pipeline Funnel</div>
            <div className="section-meta">Conversion</div>
          </div>
          <div className="funnel">
            {funnel.map((f) => (
              <div key={f.label} className="funnel-row">
                <div className="funnel-label">{f.label}</div>
                <div className="funnel-bar">
                  <div
                    className="funnel-bar-fill"
                    style={{ width: `${f.pct}%` }}
                  />
                </div>
                <div className="funnel-value">{f.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="section">
        <div className="section-header">
          <div className="section-title">Agent Activity</div>
          <div className="section-meta">Live feed</div>
        </div>
        <div className="feed">
          {activity.map((a, i) => (
            <div key={i} className="feed-item">
              <div className="feed-time">{a.time}</div>
              <div className="feed-body">
                <span className="tag">{a.tag}</span>
                {a.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
