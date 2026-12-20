import { FiArrowDown, FiBookOpen, FiMapPin } from "react-icons/fi";

export default function About({ profile }) {
  const downloadResume = () => {
    const resumeText = [
      profile.name,
      profile.tagline,
      profile.location,
      "",
      "ABOUT",
      profile.about.replace(/\n/g, " "),
      "",
      "EDUCATION",
      `${profile.education.college} — ${profile.education.course} (${profile.education.year})`,
      "",
      "SKILLS",
      profile.skills.map((skill) => skill.name).join(" · "),
      "",
      "PROJECTS",
      ...profile.projects.map((project) => `${project.title}: ${project.description}`),
      "",
      "CONTACT",
      profile.contact.email,
      profile.contact.github,
      profile.contact.linkedin,
      profile.contact.instagram,
    ].join("\n");
    const file = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-resume.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  };

  return (
    <section className="section-wrap about-section reveal" id="about">
      <div className="section-kicker"><span>01</span><span className="kicker-rule" /><span>Get to know me</span></div>
      <div className="about-grid">
        <div className="section-title-block">
          <p className="eyebrow">A bit about me</p>
          <h2>Making room<br />for <em>good ideas.</em></h2>
        </div>
        <div className="about-details">
          <p className="about-bio">{profile.about}</p>
          <div className="education-card">
            <span className="education-icon"><FiBookOpen /></span>
            <div><span className="card-overline">Currently learning at</span><h3>{profile.education.college}</h3><p>{profile.education.course} <span>·</span> {profile.education.year}</p></div>
          </div>
          <div className="about-bottom">
            <span className="about-location"><FiMapPin /> {profile.location}</span>
            <button type="button" className="text-button" onClick={downloadResume}>Download resume <FiArrowDown /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
