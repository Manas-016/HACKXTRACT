import "./Profile.css";
import Footer from "./Footer";


export default function Profile() {
  return (
     <>
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header">
        <div>
          <h1>Profile</h1>
          <p>Manage your skills and preferences</p>
        </div>

        <button className="edit-btn">✏️ Edit Profile</button>
      </div>

      <div className="profile-card-main">

      {/* LEFT GROUP */}
      <div className="profile-left">

        <div className="profile-avatar">👤</div>

        <div className="profile-info">
          <h2>John Doe</h2>
          <p>Full-Stack Developer & UI/UX Enthusiast</p>

          <div className="profile-meta">
            <span>5 Credits</span>
            <span>24 Sessions</span>
          </div>
        </div>

      </div>

    </div>

      {/* SKILLS SECTION */}
      <div className="skills-section">

        <div className="skills-box">
          <h3>Skills I Teach</h3>
          <div className="tags green">
            <span>React</span>
            <span>TypeScript</span>
            <span>Next.js</span>
            <span>UI/UX Design</span>
            <span>GraphQL</span>
          </div>
        </div>

        <div className="skills-box">
          <h3>Skills I Want to Learn</h3>
          <div className="tags blue">
            <span>Python</span>
            <span>Machine Learning</span>
            <span>Data Science</span>
            <span>AWS</span>
          </div>
        </div>

      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <h2>8</h2>
          <p>Skills Taught</p>
        </div>

        <div className="stat-card">
          <h2>12</h2>
          <p>Skills Learned</p>
        </div>

        <div className="stat-card">
          <h2>15</h2>
          <p>Credits Earned</p>
        </div>

        <div className="stat-card">
          <h2>10</h2>
          <p>Credits Spent</p>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="reviews-section">
        <h2>Reviews</h2>

        <div className="review-card">
          <div className="review-left">
            <div className="avatar">👩‍💻</div>
            <div>
              <h4>Emily Davis</h4>
              <p className="review-title">React Advanced Patterns</p>
              <p className="review-text">
                Excellent teacher! Really helped me understand React hooks and context.
              </p>
            </div>
          </div>

          <div className="review-right">
            ⭐⭐⭐⭐⭐
            <span>2 days ago</span>
          </div>
        </div>

        <div className="review-card">
          <div className="review-left">
            <div className="avatar">👨‍💻</div>
            <div>
              <h4>Michael Brown</h4>
              <p className="review-title">UI/UX Design Principles</p>
              <p className="review-text">
                Clear explanations and great examples. Highly recommend!
              </p>
            </div>
          </div>

          <div className="review-right">
            ⭐⭐⭐⭐⭐
            <span>1 week ago</span>
          </div>
        </div>

        <div className="review-card">
          <div className="review-left">
            <div className="avatar">👩‍🎨</div>
            <div>
              <h4>Sophie Turner</h4>
              <p className="review-title">TypeScript Best Practices</p>
              <p className="review-text">
                Very knowledgeable about TypeScript. Would love to learn more!
              </p>
            </div>
          </div>

          <div className="review-right">
            ⭐⭐⭐⭐☆
            <span>2 weeks ago</span>
          </div>
        </div>

      </div>

    </div>
    <Footer></Footer>

   </>

  );
}