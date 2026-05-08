const COST_LABEL = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH' }

export default function AISummaryPanel({ activeRoom, cats, mats, clabels, sel, summary, loading, error, onGenerate }) {
  const roomCats = cats[activeRoom] || []

  return (
    <>
      <div className="sum-panel">
        <div className="sum-hdr">Specification Summary</div>
        <div className="specs-grid">
          {roomCats.map(cat => {
            const m = sel[cat] ? (mats[cat] || []).find(x => x.id === sel[cat]) : null
            return (
              <div key={cat} className={`spec${m ? ' filled' : ''}`}>
                <div className="spec-cat">{clabels[cat] || cat}</div>
                <div className={`spec-val${m ? '' : ' spec-empty'}`}>
                  {m ? m.label : 'Not selected'}
                </div>
                {m && <div className="spec-code">{m.code}</div>}
              </div>
            )
          })}
        </div>
      </div>

      <div className="rule" />

      <button className="gen-btn" onClick={onGenerate} disabled={loading}>
        <span>{loading ? 'Analysing…' : 'Generate AI Analysis'}</span>
        <div className="gen-btn-icon">{loading ? '◌' : '→'}</div>
      </button>

      {error && (
        <div className="ai-error">
          <span>⚠</span>
          <span>{error}</span>
        </div>
      )}

      {summary && (
        <>
          <div className="rule" />
          <div className="ai-panel">
            <div className="ai-hdr">AI Analysis</div>

            {/* Cost estimate */}
            <div className="ai-section">
              <div className="ai-section-ttl">Cost Estimate</div>
              <div className={`ai-overall-cost cost-${summary.overallCost}`}>
                Overall: {COST_LABEL[summary.overallCost]}
              </div>
              <div className="ai-cost-rows">
                {summary.materials.map(({ cat, mat, cost }) => (
                  <div key={cat} className="ai-cost-row">
                    <span className="ai-cost-cat">{clabels[cat] || cat}</span>
                    <span className="ai-cost-dots" />
                    <span className={`ai-cost-val cost-${cost}`}>{COST_LABEL[cost]}</span>
                  </div>
                ))}
                {summary.missing.map(cat => (
                  <div key={cat} className="ai-cost-row ai-cost-missing">
                    <span className="ai-cost-cat">{clabels[cat] || cat}</span>
                    <span className="ai-cost-dots" />
                    <span className="ai-cost-val cost-low">—</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compatibility */}
            {(summary.issues.length > 0 || summary.notes.length > 0) && (
              <div className="ai-section">
                <div className="ai-section-ttl">Compatibility</div>
                <div className="ai-items">
                  {summary.issues.map((issue, i) => (
                    <div key={i} className="ai-item ai-issue">
                      <span className="ai-bullet">!</span>
                      <span>{issue}</span>
                    </div>
                  ))}
                  {summary.notes.map((note, i) => (
                    <div key={i} className="ai-item ai-note">
                      <span className="ai-bullet">✓</span>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Missing */}
            {summary.missing.length > 0 && (
              <div className="ai-section">
                <div className="ai-section-ttl">Missing Selections</div>
                <div className="ai-items">
                  {summary.missing.map(cat => (
                    <div key={cat} className="ai-item ai-missing">
                      <span className="ai-bullet">·</span>
                      <span><strong>{clabels[cat] || cat}</strong> has not been selected yet</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {summary.recommendations.length > 0 && (
              <div className="ai-section">
                <div className="ai-section-ttl">Recommended Actions</div>
                <div className="ai-items">
                  {summary.recommendations.map((rec, i) => (
                    <div key={i} className="ai-item">
                      <span className="ai-bullet">→</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  )
}
