const features = [
  {
    icon: "fa-headphones",
    title: "اسمع",
    text: "أحلى الأغاني والبرامج اللي تظبط مزاجك في أي وقت — صبح، ضهر، بالليل.",
  },
  {
    icon: "fa-eye",
    title: "شوف",
    text: "محتوى مرئي وفيديوهات تخليك دايماً متابع كل جديد ومبسوط بالتفاصيل.",
  },
  {
    icon: "fa-comment-dots",
    title: "فضفض",
    text: "مساحة آمنة تقول فيها اللي جواك، وتلاقي حد يسمعك ويفهمك من غير حكم.",
  },
];

const stats = [
  { count: 120, plus: "+", label: "برنامج" },
  { count: 50, plus: "K+", label: "مستمع" },
  { count: 6, plus: "", label: "منصات" },
  { count: 24, plus: "/7", label: "على الهوا" },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">إيه هو مظبوط؟</span>
          <h2 className="section-title">
            مش مجرد راديو.. <span className="grad-text">ده مود حياة</span>
          </h2>
          <p className="section-desc">
            راديو مظبوط معمول مخصوص علشان يساعدك تعيش الحياة مظبوط بكل اللي فيها.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card reveal" data-tilt>
              <div className="feature-ico">
                <i className={`fa-solid ${f.icon}`} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>

        <div className="stats-row reveal">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat-num" data-count={s.count}>
                0
              </span>
              <span className="stat-plus">{s.plus}</span>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
