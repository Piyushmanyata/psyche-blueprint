import { useState } from 'react';
import { AnimatedSection, SectionHeader, StatBar, ProseBlock, QuoteBlock } from './UI';
import { SpectrumBar, EmotionalComparison, EnergyLine, RelationshipRadar, RebirthLine, FearDesireBar, StressGradientBar, AchievementLine } from './Charts';
import * as D from '../data/profileData';

export function SpectrumSection() {
  return (
    <div className="section" id="spectrum">
      <AnimatedSection>
        <SectionHeader label="The Duality" title="Light & Shadow Spectrum" subtitle="Every strength casts a shadow — the same trait that makes this individual extraordinary also harbors their greatest danger" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="chart-container" style={{marginBottom:'2rem'}}>
          <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Light vs Shadow — Comparative Analysis</h3>
          <SpectrumBar data={D.personalitySpectrum} />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <div className="spectrum-grid">
          {D.personalitySpectrum.map((s,i) => (
            <div className="card spectrum-card" key={i}>
              <div className="spectrum-dim">{s.dimension}</div>
              <div className="spectrum-row">
                <span className="spectrum-label light">{s.lightLabel}</span>
                <div className="spectrum-bar-dual"><div className="spectrum-fill-l" style={{width:`${s.light}%`}}/></div>
                <span style={{fontSize:'0.78rem',color:'var(--accent-1)',fontWeight:700}}>{s.light}</span>
              </div>
              <div className="spectrum-row">
                <span className="spectrum-label shadow">{s.shadowLabel}</span>
                <div className="spectrum-bar-dual"><div className="spectrum-fill-s" style={{width:`${s.shadow}%`}}/></div>
                <span style={{fontSize:'0.78rem',color:'var(--accent-3)',fontWeight:700}}>{s.shadow}</span>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}

export function EmotionalPipelineSection() {
  return (
    <div className="section-alt"><div className="section" id="emotional">
      <AnimatedSection>
        <SectionHeader label="Emotional Architecture" title="The Emotion Processing Pipeline" subtitle="How feelings are systematically intercepted, analyzed, and neutralized before they can be fully experienced" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',marginBottom:'1.5rem'}}>7-Stage Processing Pipeline</h3>
            <div className="pipeline">
              {D.emotionalProcessing.stages.map((s,i) => (
                <div className="pipeline-step" key={i}>
                  <div className="pipeline-connector">
                    <div className="pipeline-dot" style={{borderColor: s.intensity > 85 ? '#ff6b9d' : s.intensity > 70 ? '#ffd93d' : '#0cebeb'}}/>
                    {i < D.emotionalProcessing.stages.length-1 && <div className="pipeline-line"/>}
                  </div>
                  <div className="pipeline-content">
                    <div className="pipeline-stage">{s.stage}</div>
                    <div className="pipeline-desc">{s.description}</div>
                    <div className="pipeline-meta">
                      <span>Duration: <strong>{s.duration}</strong></span>
                      <span>Intensity: <strong>{s.intensity}%</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-container">
            <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Emotional Processing — vs Average Person</h3>
            <div className="chart-wrap"><EmotionalComparison data={D.emotionalProcessing.comparison} /></div>
          </div>
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function DefenseMechanismsSection() {
  return (
    <div className="section" id="defense">
      <AnimatedSection>
        <SectionHeader label="Psychological Armor" title="Defense Mechanisms" subtitle="The sophisticated psychological shields deployed to protect a deeply sensitive core from perceived threats" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          {D.defenseMechanisms.map((d,i) => (
            <div className="card" key={i} style={{padding:'1.5rem'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.75rem'}}>
                <span style={{fontFamily:"'Playfair Display',serif",fontSize:'1rem',color:'var(--text-primary)',fontWeight:600}}>{d.mechanism}</span>
                <span style={{fontSize:'0.7rem',padding:'3px 10px',borderRadius:'100px',border:'1px solid rgba(168,133,255,0.2)',color:'var(--accent-1)'}}>{d.frequency}</span>
              </div>
              <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',lineHeight:1.7,marginBottom:'0.75rem'}}>{d.description}</p>
              <StatBar label="Strength" value={d.strength} delay={i*0.05} />
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}

export function SelfSabotageSection() {
  return (
    <div className="section-alt"><div className="section" id="sabotage">
      <AnimatedSection>
        <SectionHeader label="Danger Patterns" title="Self-Sabotage Identification" subtitle="The recurring destructive loops that must be recognized and interrupted before they cause catastrophic damage" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          {D.selfSabotage.map((s,i) => (
            <div className="card sabotage-card" key={i} style={{'--sab-color': s.severity>88?'var(--accent-3)':'var(--accent-4)'}}>
              <div className="sabotage-severity" style={{color: s.severity>88?'var(--accent-3)':'var(--accent-4)'}}>{s.severity}%</div>
              <div className="sabotage-name">{s.pattern}</div>
              <div className="sabotage-detail"><strong>Trigger:</strong> {s.trigger}</div>
              <div className="sabotage-detail"><strong>Consequence:</strong> {s.consequence}</div>
              <div className="sabotage-antidote">💊 {s.antidote}</div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function FearDesireSection() {
  return (
    <div className="section" id="fears">
      <AnimatedSection>
        <SectionHeader label="Core Psychology" title="Deepest Fears vs. Deepest Desires" subtitle="The two opposing forces that drive every decision, relationship, and life trajectory" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',color:'var(--accent-3)',marginBottom:'1.5rem'}}>🔥 Core Fears</h3>
            <div className="fd-list">
              {D.coreFears.map((f,i) => (
                <div className="fd-item fear" key={i}>
                  <span className="fd-rank fear">{i+1}</span>
                  <span className="fd-text">{f.fear}</span>
                  <span className="fd-val">{f.intensity}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',color:'var(--accent-1)',marginBottom:'1.5rem'}}>✨ Core Desires</h3>
            <div className="fd-list">
              {D.coreDesires.map((d,i) => (
                <div className="fd-item desire" key={i}>
                  <span className="fd-rank desire">{i+1}</span>
                  <span className="fd-text">{d.desire}</span>
                  <span className="fd-val">{d.intensity}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <div className="chart-container" style={{marginTop:'2rem'}}>
          <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Fear ← → Desire Tension Map</h3>
          <FearDesireBar fears={D.coreFears} desires={D.coreDesires} />
        </div>
      </AnimatedSection>
    </div>
  );
}

export function StressResponseSection() {
  return (
    <div className="section-alt"><div className="section" id="stress">
      <AnimatedSection>
        <SectionHeader label="Stress Architecture" title="The Stress Response Cascade" subtitle="How increasing pressure transforms mental state, physical health, and behavioral output" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          <div className="chart-container">
            <h3 style={{textAlign:'center',color:'var(--accent-3)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Stress Level Escalation</h3>
            <StressGradientBar data={D.stressResponse} />
          </div>
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',marginBottom:'1.5rem'}}>Response Stages</h3>
            <div className="stress-grid">
              {D.stressResponse.map((s,i) => (
                <div className="stress-row" key={i}>
                  <div className="stress-level" style={{color:s.color}}>{s.stressLevel}%</div>
                  <div className="stress-mental">{s.mentalState}</div>
                  <div className="stress-physical">{s.physicalState}</div>
                  <div className="stress-response" style={{background:s.color+'22',color:s.color,border:`1px solid ${s.color}44`}}>{s.response}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function EnergySection() {
  return (
    <div className="section">
      <AnimatedSection>
        <SectionHeader label="Biological Rhythm" title="Daily Energy Cycle" subtitle="The natural rhythm of mental, physical, and emotional energy throughout a typical day" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="chart-container">
          <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Mental · Physical · Emotional — 24hr Cycle</h3>
          <EnergyLine data={D.dailyEnergy} />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <div className="grid-3" style={{marginTop:'2rem'}}>
          <div className="card" style={{textAlign:'center'}}>
            <div className="big-number" style={{fontSize:'2.5rem'}}>92%</div>
            <div className="big-number-label">Peak Mental (10PM)</div>
            <p style={{fontSize:'0.82rem',color:'var(--text-muted)',marginTop:'0.5rem'}}>Mind is sharpest late at night when the world quiets down</p>
          </div>
          <div className="card" style={{textAlign:'center'}}>
            <div className="big-number" style={{fontSize:'2.5rem',background:'linear-gradient(90deg,#0cebeb,#00d2ff)',WebkitBackgroundClip:'text'}}>80%</div>
            <div className="big-number-label">Peak Physical (12PM)</div>
            <p style={{fontSize:'0.82rem',color:'var(--text-muted)',marginTop:'0.5rem'}}>Body peaks at midday, then gradually depletes</p>
          </div>
          <div className="card" style={{textAlign:'center'}}>
            <div className="big-number" style={{fontSize:'2.5rem',background:'linear-gradient(90deg,#ff6b9d,#e17055)',WebkitBackgroundClip:'text'}}>85%</div>
            <div className="big-number-label">Peak Emotional (2AM)</div>
            <p style={{fontSize:'0.82rem',color:'var(--text-muted)',marginTop:'0.5rem'}}>Emotional depth surfaces in the deepest hours of night</p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

export function RelationshipSection() {
  const [activeRel, setActiveRel] = useState('withPartner');
  const relColors = {withPartner:'#ff6b9d',withFamily:'#ffd93d',withFriends:'#0cebeb',withColleagues:'#a885ff',withStrangers:'#6c5ce7'};
  const relLabels = {withPartner:'Partner',withFamily:'Family',withFriends:'Friends',withColleagues:'Colleagues',withStrangers:'Strangers'};
  return (
    <div className="section-alt"><div className="section" id="relationships">
      <AnimatedSection>
        <SectionHeader label="Interpersonal Dynamics" title="Relationship Behavior Matrix" subtitle="How trust, devotion, control, and vulnerability shift dramatically across different relationship types" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          <div className="chart-container">
            <div className="rel-tabs">
              {Object.keys(D.relationshipDynamics).map(k => (
                <button key={k} className={`rel-tab ${activeRel===k?'active':''}`} onClick={()=>setActiveRel(k)}>{relLabels[k]}</button>
              ))}
            </div>
            <div className="chart-wrap"><RelationshipRadar data={D.relationshipDynamics[activeRel]} label={relLabels[activeRel]} color={relColors[activeRel]} /></div>
          </div>
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',marginBottom:'1.5rem'}}>Romantic Requirements</h3>
            {D.romanticNeeds.map((n,i) => (
              <div className="romantic-need" key={i}>
                <span className="romantic-rank">{n.importance}</span>
                <div className="romantic-info"><h4>{n.need}</h4><p>{n.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function RebirthSection() {
  return (
    <div className="section" id="rebirth">
      <AnimatedSection>
        <SectionHeader label="Psychological Death & Rebirth" title="The Rebirth Cycles" subtitle="Periodic, unavoidable destruction and reconstruction of identity — the soul's forced evolution" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="chart-container" style={{marginBottom:'2rem'}}>
          <h3 style={{textAlign:'center',color:'var(--accent-3)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Crisis Severity Across Life</h3>
          <RebirthLine data={D.rebirthCycles} />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <div className="grid-3">
          {D.rebirthCycles.map((r,i) => (
            <div className="card" key={i} style={{borderLeft:`3px solid ${r.severity>80?'#ff6b9d':r.severity>60?'#ffd93d':'#a885ff'}`}}>
              <div style={{fontSize:'0.75rem',color:'var(--accent-1)',letterSpacing:'2px',marginBottom:'0.25rem'}}>AGE {r.age}</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:'1.05rem',marginBottom:'0.5rem'}}>{r.event}</div>
              <p style={{fontSize:'0.82rem',color:'var(--text-secondary)',lineHeight:1.7}}>{r.description}</p>
              <div style={{marginTop:'0.75rem'}}><StatBar label="Severity" value={r.severity} color={r.severity>80?'linear-gradient(90deg,#ff6b9d,#e17055)':'linear-gradient(90deg,#a885ff,#00d2ff)'} /></div>
            </div>
          ))}
        </div>
      </AnimatedSection>
      <AnimatedSection><QuoteBlock text="They will spend years meticulously building a life, a rigid belief system, or a deep relationship, only to have sudden, unavoidable circumstances force them to burn it all to the ground and completely rebuild from the smoking ashes." /></AnimatedSection>
    </div>
  );
}

export function ProtocolSection() {
  return (
    <div className="section-alt"><div className="section" id="protocol">
      <AnimatedSection>
        <SectionHeader label="Biological Maintenance" title="Required Physical Protocol" subtitle="The mandatory maintenance regime needed to keep this high-performance system from self-destructing" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          {D.maintenanceProtocol.map((p,i) => (
            <div className="card protocol-card" key={i}>
              <span className={`protocol-priority ${p.priority.toLowerCase()}`}>{p.priority}</span>
              <div className="protocol-info">
                <h4>{p.area}</h4>
                <p>{p.purpose}</p>
                <div className="protocol-meta"><strong>{p.frequency}</strong> · {p.type}</div>
                <div style={{marginTop:'0.75rem'}}><StatBar label="Impact" value={p.impact} delay={i*0.05} /></div>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function SocialMasksSection() {
  return (
    <div className="section" id="masks">
      <AnimatedSection>
        <SectionHeader label="The Layered Self" title="Social Mask Architecture" subtitle="Five concentric layers of personality — each revealed only to those who earn deeper access" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          {D.socialMasks.map((m,i) => (
            <div className="card" key={i} style={{padding:'1.5rem 2rem',borderLeft:`3px solid rgba(180,154,255,${0.2 + m.transparency/200})`}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.75rem'}}>
                <div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',fontWeight:600}}>{m.layer}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--text-muted)',letterSpacing:'1px',textTransform:'uppercase',marginTop:'2px'}}>Access: {m.access}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontSize:'1.8rem',fontWeight:900,fontFamily:"'Playfair Display',serif",background:'var(--gradient-accent)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{m.transparency}%</div>
                  <div style={{fontSize:'0.65rem',color:'var(--text-muted)',letterSpacing:'1px',textTransform:'uppercase'}}>Transparency</div>
                </div>
              </div>
              <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
                {m.traits.map((t,j) => (
                  <span key={j} style={{padding:'4px 14px',borderRadius:'100px',fontSize:'0.75rem',border:'1px solid var(--border)',color:'var(--text-secondary)',background:'rgba(180,154,255,0.03)'}}>{t}</span>
                ))}
              </div>
              <div style={{marginTop:'0.75rem'}}><StatBar label="" value={m.transparency} delay={i*0.08} color={m.transparency>70?'linear-gradient(90deg,#ff7bab,#b49aff)':'linear-gradient(90deg,#b49aff,#00d4ff)'} /></div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}

export function DecisionMakingSection() {
  return (
    <div className="section-alt"><div className="section" id="decisions">
      <AnimatedSection>
        <SectionHeader label="Cognitive Operations" title="The Decision-Making Engine" subtitle="How choices are made — an obsessive, data-driven process that prioritizes accuracy over speed" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid-2">
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',marginBottom:'1.5rem'}}>Decision Metrics</h3>
            <div className="stat-bar-group">
              {Object.entries(D.decisionMaking).filter(([k]) => k !== 'steps').map(([k,v],i) => (
                <StatBar key={k} label={k.replace(/([A-Z])/g,' $1').trim()} value={v} delay={i*0.08}
                  color={v<30?'linear-gradient(90deg,#ff7bab,#e17055)':v>90?'linear-gradient(90deg,#10f0f0,#00d4ff)':'linear-gradient(90deg,#b49aff,#7c6cf0)'} />
              ))}
            </div>
          </div>
          <div className="card">
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.1rem',marginBottom:'1.5rem'}}>5-Step Decision Pipeline</h3>
            <div className="pipeline">
              {D.decisionMaking.steps.map((s,i) => (
                <div className="pipeline-step" key={i}>
                  <div className="pipeline-connector">
                    <div className="pipeline-dot" style={{borderColor:'#00d4ff'}}/>
                    {i < D.decisionMaking.steps.length-1 && <div className="pipeline-line"/>}
                  </div>
                  <div className="pipeline-content">
                    <div className="pipeline-stage">{s.step}</div>
                    <div className="pipeline-desc">{s.desc}</div>
                    <div className="pipeline-meta"><span>Weight: <strong>{s.weight}%</strong></span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div></div>
  );
}

export function AchievementSection() {
  return (
    <div className="section" id="trajectory">
      <AnimatedSection>
        <SectionHeader label="Life Trajectory" title="Achievement Projection" subtitle="The four-dimensional trajectory of financial power, accumulated wisdom, societal influence, and inner peace across a lifetime" />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="chart-container">
          <h3 style={{textAlign:'center',color:'var(--accent-1)',fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'1.5rem'}}>Financial · Wisdom · Influence · Peace — Life Arc</h3>
          <AchievementLine data={D.achievementProjection} />
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <div className="grid-4" style={{marginTop:'2rem'}}>
          {[
            {label:'Financial Peak',value:'96%',age:'Age 65',color:'#b49aff',desc:'Near-absolute financial independence achieved'},
            {label:'Wisdom Peak',value:'98%',age:'Age 65',color:'#ffe066',desc:'Decades of hard-earned, battle-tested knowledge'},
            {label:'Influence Peak',value:'95%',age:'Age 65',color:'#00d4ff',desc:'Recognized authority in chosen domain'},
            {label:'Peace Peak',value:'95%',age:'Age 65',color:'#10f0f0',desc:'Hard-won serenity after lifelong inner war'},
          ].map((c,i) => (
            <div className="card" key={i} style={{textAlign:'center',borderTop:`2px solid ${c.color}`}}>
              <div className="big-number" style={{fontSize:'2.2rem',background:`linear-gradient(135deg,${c.color},${c.color}88)`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{c.value}</div>
              <div className="big-number-label">{c.label}</div>
              <p style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:'0.5rem'}}>{c.desc}</p>
              <p style={{fontSize:'0.68rem',color:c.color,marginTop:'0.25rem',fontWeight:600}}>{c.age}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <QuoteBlock text="The ultimate destination is not wealth, fame, or power — it is the rare, hard-won ability to sit in absolute stillness, fully at peace with every scar, every battle, and every victory that forged the unshakeable empire of the self." />
      </AnimatedSection>
    </div>
  );
}
