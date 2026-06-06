/**
 * ResumePreview.jsx — Final
 * ─────────────────────────
 * The white A4 resume sheet rendered on the right panel.
 * Captures all sections including custom ones.
 * This is the exact DOM node captured by exportPDF.
 *
 * Props:
 *   data     — full resumeData object from useResumeStore
 *   template — 'minimal' | 'developer' | 'corporate' | 'modern'
 */

// ── Template accent + link colours ────────────────────────────────────────
const TEMPLATE_STYLES = {
  minimal:   { accent: '#1a1a1a', linkColor: '#1a0dab', divider: '#333333' },
  developer: { accent: '#0369a1', linkColor: '#0369a1', divider: '#0369a1' },
  corporate: { accent: '#7c2d12', linkColor: '#7c2d12', divider: '#7c2d12' },
  modern:    { accent: '#065f46', linkColor: '#065f46', divider: '#065f46' },
}

// ── Safe URL normaliser ────────────────────────────────────────────────────
function safeHref(url) {
  if (!url) return '#'
  return url.startsWith('http') ? url : `https://${url}`
}

// ── Shared inline styles (avoid Tailwind — this renders as a white doc) ───
const styles = {
  page: {
    width:           '794px',
    minHeight:       '1122px',
    background:      '#ffffff',
    padding:         '40px 48px 32px',
    fontFamily:      "'Times New Roman', Georgia, serif",
    fontSize:        '10.5pt',
    lineHeight:      '1.45',
    color:           '#111111',
    boxSizing:       'border-box',
  },
  name: {
    fontFamily:      'Georgia, "Times New Roman", serif',
    fontSize:        '22pt',
    fontWeight:      '700',
    textAlign:       'center',
    marginBottom:    '5px',
    letterSpacing:   '-0.02em',
    color:           '#111111',
  },
  contactRow: {
    textAlign:       'center',
    fontSize:        '9pt',
    color:           '#444444',
    marginBottom:    '18px',
    lineHeight:      '1.9',
  },
  sectionTitle: (accent, divider) => ({
    fontFamily:      'Georgia, "Times New Roman", serif',
    fontSize:        '11pt',
    fontWeight:      '700',
    color:           accent,
    borderBottom:    `1px solid ${divider}`,
    paddingBottom:   '2px',
    marginBottom:    '7px',
    marginTop:       '14px',
    letterSpacing:   '0.01em',
  }),
  boldMed: {
    fontWeight:      '700',
    fontSize:        '10.5pt',
  },
  datePill: {
    fontSize:        '9.5pt',
    color:           '#555555',
    whiteSpace:      'nowrap',
    paddingLeft:     '12px',
    textAlign:       'right',
  },
  bodyText: {
    fontSize:        '9.5pt',
    color:           '#333333',
    marginTop:       '2px',
  },
  techText: {
    fontSize:        '9pt',
    marginTop:       '2px',
  },
  watermark: {
    marginTop:       '24px',
    paddingTop:      '8px',
    borderTop:       '1px solid #eeeeee',
    textAlign:       'center',
    fontSize:        '7.5pt',
    color:           '#bbbbbb',
    fontFamily:      'Arial, sans-serif',
    letterSpacing:   '0.02em',
  },
}

// ── Root component ─────────────────────────────────────────────────────────
export default function ResumePreview({ data, template = 'minimal' }) {
  const {
    personal,
    education,
    skills,
    projects,
    internship,
    certifications,
    codingProfiles,
    customSections,
  } = data

  const { accent, linkColor, divider } =
    TEMPLATE_STYLES[template] ?? TEMPLATE_STYLES.minimal

  const sectionTitleStyle = styles.sectionTitle(accent, divider)

  // ── Contact parts ──────────────────────────────────────────────────────
  const contactParts = []
  if (personal.phone)
    contactParts.push(
      <a key="phone" href={`tel:${personal.phone}`}
         style={{ color: linkColor }}>{personal.phone}</a>
    )
  if (personal.email)
    contactParts.push(
      <a key="email" href={`mailto:${personal.email}`}
         style={{ color: linkColor }}>{personal.email}</a>
    )
  if (personal.github)
    contactParts.push(
      <a key="gh" href={safeHref(personal.github)}
         target="_blank" rel="noreferrer"
         style={{ color: linkColor }}>GitHub</a>
    )
  if (personal.linkedin)
    contactParts.push(
      <a key="li" href={safeHref(personal.linkedin)}
         target="_blank" rel="noreferrer"
         style={{ color: linkColor }}>LinkedIn</a>
    )
  if (personal.portfolio)
    contactParts.push(
      <a key="port" href={safeHref(personal.portfolio)}
         target="_blank" rel="noreferrer"
         style={{ color: linkColor }}>Portfolio</a>
    )

  // ── Helpers ────────────────────────────────────────────────────────────
  const Separator = () => (
    <span style={{ color: '#999999', margin: '0 6px' }}>|</span>
  )

  const Row = ({ children }) => (
    <div style={{
      display:        'flex',
      justifyContent: 'space-between',
      alignItems:     'flex-start',
      marginBottom:   '2px',
    }}>
      {children}
    </div>
  )

  return (
    <div id="resume-preview-sheet" style={styles.page}>

      {/* ════ NAME ══════════════════════════════════════════════════════ */}
      <h1 style={styles.name}>
        {personal.name || 'Your Name'}
      </h1>

      {/* ════ CONTACT ROW ════════════════════════════════════════════════ */}
      {contactParts.length > 0 && (
        <p style={styles.contactRow}>
          {contactParts.map((part, i) => (
            <span key={i}>
              {i > 0 && <Separator />}
              {part}
            </span>
          ))}
        </p>
      )}

      {/* ════ EDUCATION ═════════════════════════════════════════════════ */}
      {education.length > 0 && (
        <section>
          <h2 style={sectionTitleStyle}>Education</h2>
          {education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '8px' }}>
              <Row>
                <div>
                  <span style={styles.boldMed}>{edu.inst}</span>
                  {edu.score && (
                    <span style={{ fontWeight: '400', fontSize: '10.5pt' }}>
                      {' '}| {edu.score}
                    </span>
                  )}
                </div>
                <span style={styles.datePill}>
                  {[edu.start, edu.end].filter(Boolean).join(' – ')}
                </span>
              </Row>
              <p style={{ fontSize: '9.5pt', color: '#444444' }}>
                {[edu.degree, edu.spec, edu.board].filter(Boolean).join(' | ')}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* ════ SKILLS ════════════════════════════════════════════════════ */}
      {skills.some(s => s.items.length > 0) && (
        <section>
          <h2 style={sectionTitleStyle}>Skills</h2>
          {skills.map(cat =>
            cat.items.length > 0 ? (
              <p key={cat.id} style={{ fontSize: '9.5pt', marginBottom: '3px' }}>
                <strong>{cat.cat}:</strong>{' '}{cat.items.join(', ')}
              </p>
            ) : null
          )}
        </section>
      )}

      {/* ════ PROJECTS ══════════════════════════════════════════════════ */}
      {projects.length > 0 && (
        <section>
          <h2 style={sectionTitleStyle}>Projects</h2>
          {projects.map(proj => (
            <div key={proj.id} style={{ marginBottom: '9px' }}>
              <Row>
                <p style={{ fontWeight: '700', fontSize: '10pt' }}>
                  {proj.link
                    ? <a href={safeHref(proj.link)} target="_blank" rel="noreferrer"
                         style={{ color: linkColor, textDecoration: 'underline' }}>
                        {proj.title}
                      </a>
                    : proj.title
                  }
                </p>
                {proj.date && <span style={styles.datePill}>{proj.date}</span>}
              </Row>
              {proj.desc && <p style={styles.bodyText}>{proj.desc}</p>}
              {proj.tech && (
                <p style={styles.techText}>
                  <strong>Technologies:</strong> {proj.tech}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ════ INTERNSHIP ════════════════════════════════════════════════ */}
      {internship.length > 0 && (
        <section>
          <h2 style={sectionTitleStyle}>Internship</h2>
          {internship.map(exp => (
            <div key={exp.id} style={{ marginBottom: '9px' }}>
              <Row>
                <p style={{ fontWeight: '700', fontSize: '10pt' }}>
                  {exp.link
                    ? <a href={safeHref(exp.link)} target="_blank" rel="noreferrer"
                         style={{ color: linkColor, textDecoration: 'underline' }}>
                        {exp.role}
                      </a>
                    : exp.role
                  }
                </p>
                <span style={styles.datePill}>
                  {[exp.start, exp.end].filter(Boolean).join(' – ')}
                </span>
              </Row>
              {(exp.desc || exp.company) && (
                <p style={styles.bodyText}>
                  {exp.desc}
                  {exp.company && (
                    <span style={{ color: '#555555' }}> at {exp.company}.</span>
                  )}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ════ CERTIFICATIONS ════════════════════════════════════════════ */}
      {certifications.length > 0 && (
        <section>
          <h2 style={sectionTitleStyle}>Certifications</h2>
          {certifications.map(cert => (
            <Row key={cert.id}>
              <p style={{ fontSize: '9.5pt' }}>
                {cert.link
                  ? <a href={safeHref(cert.link)} target="_blank" rel="noreferrer"
                       style={{ color: linkColor, textDecoration: 'underline' }}>
                      {cert.name}
                    </a>
                  : cert.name
                }
              </p>
              <span style={styles.datePill}>
                {[cert.start, cert.end].filter(Boolean).join(' – ')}
              </span>
            </Row>
          ))}
        </section>
      )}

      {/* ════ CODING PROFILES ═══════════════════════════════════════════ */}
      {codingProfiles.length > 0 && (
        <section>
          <h2 style={sectionTitleStyle}>Coding Profiles</h2>
          <p style={{ fontSize: '9.5pt' }}>
            {codingProfiles.map((cp, i) => (
              <span key={cp.id}>
                {i > 0 && <Separator />}
                {cp.url
                  ? <a href={safeHref(cp.url)} target="_blank" rel="noreferrer"
                       style={{ color: linkColor, textDecoration: 'underline' }}>
                      {cp.platform}
                    </a>
                  : <span>{cp.platform}</span>
                }
              </span>
            ))}
          </p>
        </section>
      )}

      {/* ════ CUSTOM SECTIONS ═══════════════════════════════════════════ */}
      {customSections.map(section =>
        section.entries.length > 0 ? (
          <section key={section.id}>
            <h2 style={sectionTitleStyle}>{section.title}</h2>
            {section.entries.map(entry => (
              <div key={entry.id} style={{ marginBottom: '8px' }}>
                {(entry.title || entry.date) && (
                  <Row>
                    <p style={{ fontWeight: '700', fontSize: '10pt' }}>
                      {entry.link
                        ? <a href={safeHref(entry.link)} target="_blank" rel="noreferrer"
                             style={{ color: linkColor, textDecoration: 'underline' }}>
                            {entry.title}
                          </a>
                        : entry.title
                      }
                    </p>
                    {entry.date && (
                      <span style={styles.datePill}>{entry.date}</span>
                    )}
                  </Row>
                )}
                {entry.desc && (
                  <p style={styles.bodyText}>{entry.desc}</p>
                )}
              </div>
            ))}
          </section>
        ) : null
      )}

      {/* ════ WATERMARK ═════════════════════════════════════════════════ */}
      <div style={styles.watermark}>
        Built using Abuzzz Resume Builder · abuzzzresume.vercel.app
      </div>

    </div>
  )
}