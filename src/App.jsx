import { useState, useEffect } from 'react';
import { AnimatedSection, SectionHeader, StatBar, ProseBlock, QuoteBlock, AnimatedCounter, Particles, FloatingOrbs } from './components/UI';
import { IdentityRadar, DualRadar, CognitiveDoughnut, WealthLineChart, VocationalBar, HealthPolar, CrisisPolar, CommRadar, TimelineBar } from './components/Charts';
import { SpectrumSection, EmotionalPipelineSection, DefenseMechanismsSection, SelfSabotageSection, FearDesireSection, StressResponseSection, EnergySection, RelationshipSection, RebirthSection, ProtocolSection, SocialMasksSection, DecisionMakingSection, AchievementSection } from './components/Sections';
import * as D from './data/profileData';

const NAV = [
  ['identity','Identity'],['spectrum','Spectrum'],['cognitive','Cognition'],['emotional','Emotions'],
  ['financial','Finance'],['communication','Speech'],['home','Sanctuary'],['relationships','Relations'],
  ['crisis','Crisis'],['health','Health'],['vocation','Vocation'],['timeline','Timeline'],['directives','Directives'],
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <FloatingOrbs />
      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">Psyche Blueprint</div>
        <ul className="nav-links">{NAV.map(([id,l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <Particles count={35} />
        <div className="hero-content">
          <span className="hero-badge">Comprehensive Behavioral Profile</span>
          <h1>The Architecture of the Self</h1>
          <p>An exhaustive psychological, behavioral, and life trajectory profile — translating complex astronomical data into deeply human, actionable insights.</p>
          <div className="hero-scroll" onClick={() => document.getElementById('identity')?.scrollIntoView({behavior:'smooth'})}>
            Explore the blueprint <span className="arrow">↓</span>
          </div>
        </div>
      </section>

      {/* ═══ IDENTITY ═══ */}
      <div className="section-alt"><div className="section" id="identity">
        <AnimatedSection>
          <SectionHeader label="Chapter I" title={D.sectionContent.identity.title} subtitle={D.sectionContent.identity.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.identity.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'#00d2ff',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Outer Persona</h3>
              <div className="chart-wrap"><IdentityRadar data={D.identityTraits.outer} title="Outer" /></div>
            </div>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'#ff6b9d',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Inner Reality</h3>
              <div className="chart-wrap"><IdentityRadar data={D.identityTraits.inner} title="Inner" /></div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="chart-container" style={{marginTop:'3rem'}}>
            <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'2rem'}}>The Psychological Paradox — Overlay</h3>
            <div className="chart-wrap"><DualRadar outer={D.identityTraits.outer} inner={D.identityTraits.inner} /></div>
          </div>
        </AnimatedSection>

        {/* Paradox Table */}
        <AnimatedSection delay={0.25}>
          <div className="card" style={{marginTop:'3rem'}}>
            <h3 style={{color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'1.5rem',textAlign:'center'}}>Behavioral Paradox Matrix</h3>
            {D.behavioralParadox.map((row, i) => (
              <div className="paradox-row" key={i}>
                <div className="paradox-facet">{row.facet}</div>
                <div className="paradox-side paradox-outer"><span className="paradox-label outer">Outer</span>{row.outer}</div>
                <div className="paradox-side paradox-inner"><span className="paradox-label inner">Inner</span>{row.inner}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div></div>

      {/* Late Bloomer */}
      <div className="section">
        <AnimatedSection>
          <SectionHeader label="The Late Bloomer" title={D.sectionContent.lateBloomer.title} subtitle={D.sectionContent.lateBloomer.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.lateBloomer.paragraphs} />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="grid-4" style={{marginTop:'3rem'}}>
            <AnimatedCounter target={95} label="Resilience" /><AnimatedCounter target={88} label="Patience" />
            <AnimatedCounter target={92} label="Stability" /><AnimatedCounter target={87} label="Authority" />
          </div>
        </AnimatedSection>
      </div>

      {/* Physical Presence */}
      <div className="section-alt"><div className="section">
        <AnimatedSection>
          <SectionHeader label="Physical Presence" title={D.sectionContent.physical.title} subtitle={D.sectionContent.physical.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.physical.paragraphs} />
        </AnimatedSection>
      </div></div>

      {/* ═══ SPECTRUM ═══ */}
      <SpectrumSection />

      {/* ═══ SOCIAL MASKS ═══ */}
      <SocialMasksSection />

      {/* ═══ COGNITIVE ═══ */}
      <div className="section" id="cognitive">
        <AnimatedSection>
          <SectionHeader label="Chapter II" title={D.sectionContent.cognitive.title} subtitle={D.sectionContent.cognitive.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.cognitive.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Cognitive Architecture</h3>
              <div className="chart-wrap"><CognitiveDoughnut data={D.cognitiveEngine} /></div>
            </div>
            <div className="card" style={{display:'flex',flexDirection:'column',justifyContent:'center'}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'1.5rem'}}>Cognitive Metrics</h3>
              <div className="stat-bar-group">
                {Object.entries(D.cognitiveEngine).map(([k,v],i) => (
                  <StatBar key={k} label={k.replace(/([A-Z])/g,' $1').trim()} value={v} delay={i*0.08} />
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Intellectualization */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Emotion Processing" title={D.sectionContent.intellectualization.title} subtitle={D.sectionContent.intellectualization.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.intellectualization.paragraphs} />
          </div>
        </AnimatedSection>

        {/* Perfectionism */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Core Drive" title={D.sectionContent.perfectionism.title} subtitle={D.sectionContent.perfectionism.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.perfectionism.paragraphs} />
          </div>
        </AnimatedSection>

        <AnimatedSection><QuoteBlock text="Learning to accept that 'done' is fundamentally better than 'perfect' is one of the primary, most difficult psychological hurdles of their entire lifetime." /></AnimatedSection>

        {/* Healing Hand */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'2rem'}}>
            <SectionHeader label="Natural Talents" title={D.sectionContent.healingHand.title} subtitle={D.sectionContent.healingHand.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.healingHand.paragraphs} />
          </div>
        </AnimatedSection>
      </div>

      {/* ═══ EMOTIONAL PIPELINE ═══ */}
      <EmotionalPipelineSection />

      {/* ═══ DEFENSE MECHANISMS ═══ */}
      <DefenseMechanismsSection />

      {/* ═══ DECISION MAKING ═══ */}
      <DecisionMakingSection />

      {/* ═══ FINANCIAL ═══ */}
      <div className="section-alt"><div className="section" id="financial">
        <AnimatedSection>
          <SectionHeader label="Chapter III" title={D.sectionContent.financial.title} subtitle={D.sectionContent.financial.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.financial.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="chart-container" style={{marginTop:'3rem'}}>
            <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Wealth & Stability Trajectory</h3>
            <WealthLineChart data={D.financialBlueprint.wealthPattern} />
          </div>
        </AnimatedSection>

        {/* Financial Risk Table */}
        <AnimatedSection delay={0.15}>
          <div className="card" style={{marginTop:'3rem',overflow:'auto'}}>
            <table className="fin-table">
              <thead><tr><th>Category</th><th>Inherent Risk</th><th>Mitigation Strategy</th><th>Risk</th></tr></thead>
              <tbody>
                {D.financialBlueprint.traits.map((t,i) => (
                  <tr key={i}>
                    <td style={{fontWeight:600,color:'var(--text-primary)'}}>{t.category}</td>
                    <td>{t.risk}</td><td>{t.mitigation}</td>
                    <td><span className={`risk-badge ${t.riskLevel>=80?'risk-high':'risk-med'}`}>{t.riskLevel}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* Wealth Illusion */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="The Void" title={D.sectionContent.wealthIllusion.title} subtitle={D.sectionContent.wealthIllusion.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.wealthIllusion.paragraphs} />
          </div>
        </AnimatedSection>
        <AnimatedSection><QuoteBlock text="True, lasting financial peace will only be achieved when they successfully decouple their net worth from their self-worth." /></AnimatedSection>
      </div></div>

      {/* ═══ COMMUNICATION ═══ */}
      <div className="section" id="communication">
        <AnimatedSection>
          <SectionHeader label="Chapter IV" title={D.sectionContent.communication.title} subtitle={D.sectionContent.communication.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.communication.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'var(--accent-3)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Communication Profile</h3>
              <div className="chart-wrap"><CommRadar data={D.communicationProfile} /></div>
            </div>
            <div className="card">
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'1.5rem'}}>Verbal Power Index</h3>
              <div className="meter-group">
                {Object.entries(D.communicationProfile).map(([k,v]) => {
                  const colors = {persuasion:'#a885ff',diplomacy:'#00d2ff',bluntness:'#ff6b9d',verbalPrecision:'#ffd93d',angerIntensity:'#e17055',charmFactor:'#0cebeb',darkHumor:'#6c5ce7'};
                  return (
                    <div className="meter" key={k}>
                      <span className="meter-label">{k.replace(/([A-Z])/g,' $1').trim()}</span>
                      <div className="meter-track"><div className="meter-fill" style={{width:`${v}%`,background:colors[k]||'#a885ff',color:colors[k]||'#a885ff'}} /></div>
                      <span className="meter-val">{v}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Anger Edge */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Dark Side" title={D.sectionContent.angerEdge.title} subtitle={D.sectionContent.angerEdge.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.angerEdge.paragraphs} />
          </div>
        </AnimatedSection>
      </div>

      {/* ═══ HOME & LOVE ═══ */}
      <div className="section-alt"><div className="section" id="home">
        <AnimatedSection>
          <SectionHeader label="Chapter V" title={D.sectionContent.home.title} subtitle={D.sectionContent.home.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.home.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="card">
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'1.5rem'}}>Private Life Metrics</h3>
              <div className="stat-bar-group">
                {Object.entries(D.privateLife).map(([k,v],i) => (
                  <StatBar key={k} label={k.replace(/([A-Z])/g,' $1').trim()} value={v} delay={i*0.08}
                    color={v>90?'linear-gradient(90deg,#ff6b9d,#a885ff)':v<30?'linear-gradient(90deg,#e17055,#ff6b9d)':'linear-gradient(90deg,#a885ff,#00d2ff)'} />
                ))}
              </div>
            </div>
            <div>
              <div className="card" style={{marginBottom:'2rem'}}>
                <SectionHeader title="Family of Origin" subtitle="The Feeling of Alienation" />
                <ProseBlock paragraphs={D.sectionContent.family.paragraphs} />
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Romance */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Love & Devotion" title={D.sectionContent.romance.title} subtitle={D.sectionContent.romance.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.romance.paragraphs} />
          </div>
        </AnimatedSection>
        <AnimatedSection><QuoteBlock text="A breach of trust is rarely, if ever, truly forgiven; it is viewed not just as a mistake, but as high treason." /></AnimatedSection>
      </div></div>

      {/* ═══ RELATIONSHIPS ═══ */}
      <RelationshipSection />

      {/* ═══ CRISIS ═══ */}
      <div className="section" id="crisis">
        <AnimatedSection>
          <SectionHeader label="Chapter VI" title={D.sectionContent.crisis.title} subtitle={D.sectionContent.crisis.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.crisis.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'var(--accent-3)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Crisis Response Profile</h3>
              <div className="chart-wrap"><CrisisPolar data={D.crisisProfile} /></div>
            </div>
            <div className="card" style={{display:'flex',flexDirection:'column',justifyContent:'center'}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'1.5rem'}}>Crisis Metrics</h3>
              <div className="stat-bar-group">
                {Object.entries(D.crisisProfile).map(([k,v],i) => (
                  <StatBar key={k} label={k.replace(/([A-Z])/g,' $1').trim()} value={v} delay={i*0.06}
                    color={k==='suppressedAnger'?'linear-gradient(90deg,#e17055,#ff6b9d)':'linear-gradient(90deg,#a885ff,#00d2ff)'} />
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Detachment" title={D.sectionContent.detachment.title} subtitle={D.sectionContent.detachment.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.detachment.paragraphs} />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Danger Zone" title={D.sectionContent.rage.title} subtitle={D.sectionContent.rage.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.rage.paragraphs} />
          </div>
        </AnimatedSection>
        <AnimatedSection><QuoteBlock text="Learning to recognize, process, and safely release this hidden anger in real-time is absolutely critical for their long-term physical and mental survival." /></AnimatedSection>
      </div>

      {/* ═══ REBIRTH CYCLES ═══ */}
      <RebirthSection />

      {/* ═══ STRESS RESPONSE ═══ */}
      <StressResponseSection />

      {/* ═══ HEALTH ═══ */}
      <div className="section-alt"><div className="section" id="health">
        <AnimatedSection>
          <SectionHeader label="Chapter VII" title={D.sectionContent.health.title} subtitle={D.sectionContent.health.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.health.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'var(--accent-4)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Health Vulnerability Map</h3>
              <div className="chart-wrap"><HealthPolar data={D.healthProfile} /></div>
            </div>
            <div className="card">
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'1.5rem'}}>Somatic Risk Indicators</h3>
              {Object.entries(D.healthProfile).map(([k,v]) => (
                <div className="health-indicator" key={k}>
                  <div className={`health-dot ${v>=80?'high':v>=60?'medium':'low'}`} />
                  <span className="health-name">{k.replace(/([A-Z])/g,' $1').trim()}</span>
                  <span className="health-value">{v}%</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div></div>

      {/* ═══ ENERGY CYCLE ═══ */}
      <EnergySection />

      {/* ═══ PROTOCOL ═══ */}
      <ProtocolSection />

      {/* ═══ VOCATION ═══ */}
      <div className="section" id="vocation">
        <AnimatedSection>
          <SectionHeader label="Chapter VIII" title={D.sectionContent.vocation.title} subtitle={D.sectionContent.vocation.subtitle} />
          <ProseBlock paragraphs={D.sectionContent.vocation.paragraphs} />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid-2" style={{marginTop:'3rem'}}>
            <div className="chart-container">
              <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Vocational Aptitude</h3>
              <VocationalBar data={D.vocationalFit} />
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
              {D.vocationalFit.map((v,i) => (
                <div className="card vocation-card" key={i}>
                  <div className="vocation-score">{v.fit}</div>
                  <div className="vocation-info"><h3>{v.domain}</h3><p>{v.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Leadership */}
        <AnimatedSection delay={0.15}>
          <div style={{marginTop:'4rem'}}>
            <SectionHeader label="Leadership" title={D.sectionContent.leadership.title} subtitle={D.sectionContent.leadership.subtitle} />
            <ProseBlock paragraphs={D.sectionContent.leadership.paragraphs} />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="card" style={{marginTop:'3rem'}}>
            <h3 style={{textAlign:'center',fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',marginBottom:'2rem'}}>Leadership Gauge</h3>
            <div className="gauge-grid">
              {Object.entries(D.leadershipStyle).map(([k,v]) => {
                const pct = v/100;
                const colors = v>=80?'#a885ff':v<=30?'#ff6b9d':'#ffd93d';
                return (
                  <div className="gauge-item" key={k}>
                    <div className="gauge-circle" style={{background:`conic-gradient(${colors} ${pct*360}deg, rgba(255,255,255,0.04) 0deg)`}}>
                      <div className="gauge-value">{v}</div>
                    </div>
                    <div className="gauge-label">{k.replace(/([A-Z])/g,' $1').trim()}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* ═══ TIMELINE ═══ */}
      <div className="section-alt"><div className="section" id="timeline">
        <AnimatedSection>
          <SectionHeader label="Chapter IX" title="Chronological Evolution" subtitle="The Timeline of Maturation" />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="chart-container" style={{marginBottom:'3rem'}}>
            <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Life Phase Intensity Map</h3>
            <TimelineBar data={D.lifeTimeline} />
          </div>
        </AnimatedSection>

        <div className="timeline">
          {D.lifeTimeline.map((item, i) => (
            <AnimatedSection key={i} delay={i*0.1}>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-age">{item.ageRange}</div>
                <div className="timeline-phase">{item.phase}</div>
                <div className="timeline-theme">{item.theme}</div>
                <div className="timeline-desc">{item.description}</div>
                <div className="timeline-bars">
                  <div className="timeline-mini-bar"><div className="timeline-mini-label">Intensity</div><div className="timeline-mini-track"><div className="timeline-mini-fill intensity" style={{width:`${item.intensity}%`}} /></div></div>
                  <div className="timeline-mini-bar"><div className="timeline-mini-label">Growth</div><div className="timeline-mini-track"><div className="timeline-mini-fill growth" style={{width:`${item.growth}%`}} /></div></div>
                  <div className="timeline-mini-bar"><div className="timeline-mini-label">Pain</div><div className="timeline-mini-track"><div className="timeline-mini-fill pain" style={{width:`${item.pain}%`}} /></div></div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div></div>

      {/* ═══ SELF-SABOTAGE ═══ */}
      <SelfSabotageSection />

      {/* ═══ FEARS & DESIRES ═══ */}
      <FearDesireSection />

      {/* ═══ ACHIEVEMENT PROJECTION ═══ */}
      <AchievementSection />

      {/* ═══ DIRECTIVES ═══ */}
      <div className="section" id="directives">
        <AnimatedSection>
          <SectionHeader label="Chapter X" title="Strategic Directives" subtitle="For Ultimate Fulfillment" />
        </AnimatedSection>
        <div className="grid-2">
          {D.strategicDirectives.map((d,i) => (
            <AnimatedSection key={d.id} delay={i*0.1}>
              <div className="card directive-card">
                <div className="directive-number">0{d.id}</div>
                <div className="directive-icon">{d.icon}</div>
                <div className="directive-title">{d.title}</div>
                <div className="directive-text">{d.description}</div>
                <div className="urgency-bar">
                  <div className="urgency-label">Urgency</div>
                  <StatBar label="" value={d.urgency} color="linear-gradient(90deg,#ff6b9d,#ffd93d)" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection><QuoteBlock text="This individual is absolutely not destined for a simple, quiet, or highly conventional life. Their trajectory is one of intense friction, profound psychological transformation, and the eventual, triumphant establishment of a massive, unshakeable personal and professional empire." /></AnimatedSection>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">Psyche Blueprint</div>
        <p>Comprehensive Psychological, Behavioral & Life Trajectory Profile</p>
        <p style={{marginTop:'0.5rem',fontSize:'0.68rem',letterSpacing:'2px',textTransform:'uppercase'}}>23 Sections · 150+ Data Points · Complete Analysis</p>
        <p style={{marginTop:'1.5rem',fontSize:'0.65rem',opacity:0.5}}>Based on detailed astronomical and chronological analysis</p>
      </footer>
    </>
  );
}
