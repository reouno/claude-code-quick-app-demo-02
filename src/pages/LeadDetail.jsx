import { Link, useParams } from 'react-router-dom'
import { leads, leadDetails, defaultDetail } from '../data/mockData'

export default function LeadDetail() {
  const { id } = useParams()
  const lead = leads.find((l) => l.id === id)
  const detail = leadDetails[id] || defaultDetail

  if (!lead) {
    return (
      <>
        <Link to="/leads" className="back-link">
          ← Back to Leads
        </Link>
        <h1 className="page-title">Lead not found</h1>
      </>
    )
  }

  return (
    <>
      <Link to="/leads" className="back-link">
        ← Back to Leads
      </Link>

      <div className="detail-header">
        <div>
          <h1 className="detail-title">{lead.name}</h1>
          <div className="detail-meta">
            <span>{lead.id}</span>
            <span>{lead.website}</span>
            <span className={`badge ${lead.status}`}>
              <span className="dot" /> {lead.stage}
            </span>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-ghost">Pause Sequence</button>
          <button className="btn btn-accent">Send Follow-up</button>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <div className="section-title">Agent Summary</div>
          <div className="section-meta">AI-generated</div>
        </div>
        <div
          style={{
            fontSize: 13,
            lineHeight: 1.8,
            color: 'var(--color-ink)',
            maxWidth: 780,
          }}
        >
          {detail.summary}
        </div>
        <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {detail.tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10,
                padding: '4px 10px',
                background: 'var(--color-cream)',
                color: 'var(--color-ink)',
                borderRadius: 999,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <div className="section">
            <div className="section-header">
              <div className="section-title">Engagement Timeline</div>
              <div className="section-meta">Most recent first</div>
            </div>
            <div className="timeline">
              {detail.timeline.map((t, i) => (
                <div
                  key={i}
                  className={`timeline-item ${t.type ? t.type : ''}`}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-time">{t.time}</div>
                    <div className="timeline-action">{t.action}</div>
                    <div className="timeline-detail">{t.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section">
            <div className="section-header">
              <div className="section-title">Latest Email</div>
              <div className="section-meta">Sent by agent</div>
            </div>
            <div className="email-card">
              <div className="email-meta">
                <span>
                  From: {detail.latestEmail.from} → {detail.latestEmail.to}
                </span>
                <span>{detail.latestEmail.date}</span>
              </div>
              <div className="email-subject">{detail.latestEmail.subject}</div>
              <div className="email-body">{detail.latestEmail.body}</div>
            </div>
          </div>
        </div>

        <div>
          <div className="section">
            <div className="section-header">
              <div className="section-title">Company Info</div>
            </div>
            <div className="info-list">
              <div className="info-item">
                <div className="label">Contact</div>
                <div className="value">{lead.contact}</div>
              </div>
              <div className="info-item">
                <div className="label">Title</div>
                <div className="value">{lead.title}</div>
              </div>
              <div className="info-item">
                <div className="label">Industry</div>
                <div className="value">{lead.industry}</div>
              </div>
              <div className="info-item">
                <div className="label">Employees</div>
                <div className="value">{lead.employees}</div>
              </div>
              <div className="info-item">
                <div className="label">Location</div>
                <div className="value">{lead.location}</div>
              </div>
              <div className="info-item">
                <div className="label">Website</div>
                <div className="value">{lead.website}</div>
              </div>
            </div>
          </div>

          <div className="section">
            <div className="section-header">
              <div className="section-title">Outreach Stats</div>
            </div>
            <div className="info-list">
              <div className="info-item">
                <div className="label">Lead Score</div>
                <div className="value">{lead.score} / 100</div>
              </div>
              <div className="info-item">
                <div className="label">Sequence</div>
                <div className="value">{lead.sequence}</div>
              </div>
              <div className="info-item">
                <div className="label">Emails Sent</div>
                <div className="value">{lead.sent}</div>
              </div>
              <div className="info-item">
                <div className="label">Opens</div>
                <div className="value">{lead.opened}</div>
              </div>
              <div className="info-item">
                <div className="label">Last Touch</div>
                <div className="value">{lead.lastTouch}</div>
              </div>
              <div className="info-item">
                <div className="label">Status</div>
                <div className="value">{lead.stage}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
