import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { leads } from '../data/mockData'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'replied', label: 'Replied' },
  { key: 'meeting', label: 'Meeting' },
  { key: 'opened', label: 'Opened' },
  { key: 'sent', label: 'Sent' },
  { key: 'queued', label: 'Queued' },
  { key: 'bounced', label: 'Bounced' },
]

export default function Leads() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const byStatus = filter === 'all' || l.status === filter
      const q = query.trim().toLowerCase()
      const byQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.contact.toLowerCase().includes(q) ||
        l.industry.toLowerCase().includes(q)
      return byStatus && byQuery
    })
  }, [filter, query])

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-subtitle">
            {filtered.length} of {leads.length} leads · auto-sourced by agent
          </div>
          <h1 className="page-title">Leads</h1>
        </div>
        <div className="page-actions">
          <button className="btn btn-ghost">Import CSV</button>
          <button className="btn btn-primary">+ Add Lead</button>
        </div>
      </div>

      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-chip ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
        <div className="search">
          <span>⌕</span>
          <input
            placeholder="Search company, contact, industry…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Industry</th>
            <th>Status</th>
            <th>Score</th>
            <th className="num">Sent</th>
            <th className="num">Opens</th>
            <th>Last Touch</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((l) => (
            <tr key={l.id} onClick={() => navigate(`/leads/${l.id}`)}>
              <td>
                <div className="lead-name">{l.name}</div>
                <div className="lead-sub">
                  {l.contact} · {l.title}
                </div>
              </td>
              <td>
                {l.industry}
                <div className="lead-sub">
                  {l.employees} · {l.location}
                </div>
              </td>
              <td>
                <span className={`badge ${l.status}`}>
                  <span className="dot" />
                  {l.stage}
                </span>
              </td>
              <td>
                <div className="score-bar">
                  <div className="bar">
                    <div
                      className={`fill ${l.score >= 85 ? 'high' : ''}`}
                      style={{ width: `${l.score}%` }}
                    />
                  </div>
                  <span className="num">{l.score}</span>
                </div>
              </td>
              <td className="num">{l.sent}</td>
              <td className="num">{l.opened}</td>
              <td>{l.lastTouch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
