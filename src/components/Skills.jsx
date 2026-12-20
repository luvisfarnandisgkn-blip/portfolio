import { FiArrowUpRight } from "react-icons/fi";

export default function Skills({ skills }) {
  return (
    <section className="skills-section reveal" id="skills">
      <div className="section-wrap skills-inner">
        <div className="section-kicker"><span>02</span><span className="kicker-rule" /><span>Things I work with</span></div>
        <div className="skills-heading">
          <div><p className="eyebrow">Tools of the trade</p><h2>A few things<br />in my <em>toolkit.</em></h2></div>
          <p className="skills-note">Always learning, always adding something new. These are a few of the tools I reach for most.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.name} style={{ "--skill-delay": `${index * 70}ms` }}>
              <div className="skill-card-head"><span className="skill-number">0{index + 1}</span><FiArrowUpRight /></div>
              <h3>{skill.name}</h3>
              <p className="skill-group">{skill.group}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
