import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { FiTrendingUp, FiStar, FiZap } from "react-icons/fi";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import { FaReact, FaPalette, FaUserTie, FaLaptopCode } from "react-icons/fa";
import { SiPython } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";

const iconMap = {
  react: <FaReact />,
  design: <FaPalette />,
  python: <SiPython />,
  mentor: <FaUserTie />,
  dev: <FaLaptopCode />,
  ui: <MdDesignServices />,
};


export default function Dashboard() {

  const navigate = useNavigate();

  // 🔹 STATE
  const [stats, setStats] = useState({
    credits: 0,
    learned: 0,
    taught: 0,
    sessions: 0,
  });


  const [recommendations, setRecommendations] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH DATA
  useEffect(() => {
    fetchDashboard();

    // 🔥 OPTIONAL REAL-TIME (polling every 5 sec)
    const interval = setInterval(fetchDashboard, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    try {
      const statsRes = await fetch("/api/dashboard/stats");
      const statsData = await statsRes.json();

      const recRes = await fetch("/api/recommendations");
      const recData = await recRes.json();

      const matchRes = await fetch("/api/matches");
      const matchData = await matchRes.json();

      setStats(statsData);
      setRecommendations(recData);
      setMatches(matchData);

      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="dashboard">
        <div className="main">

          {/* TOPBAR */}
          <div className="topbar">
            <input
              className="search"
              placeholder="Search skills, people, or sessions..."
            />
            <div className="mail">✉</div>
          </div>

          <div className="content">
            <div className="header">
              <span>Welcome back 👋</span>
            </div>

            {/* 🔹 CREDIT CARD */}
            <div className="credit-card">
              <div>
                <p className="label">Available Credits</p>
                <h1>
                  {loading ? "..." : stats.credits} <span>credits</span>
                </h1>
                <p className="subtext">
                  Use credits to learn new skills from expert mentors
                </p>
              </div>

              <div className="icon-circle">✦</div>
            </div>

            {/* 🔹 STATS */}
            <div className="stats">

              <div className="stat-card">
                <div>
                  <p>Skills Learned</p>
                  <h2>{loading ? "..." : stats.learned}</h2>
                </div>
                <div className="icon purple">
                  <FiTrendingUp />
                </div>
              </div>

              <div className="stat-card">
                <div>
                  <p>Skills Taught</p>
                  <h2>{loading ? "..." : stats.taught}</h2>
                </div>
                <div className="icon pink">
                  <FiStar />
                </div>
              </div>

              <div className="stat-card">
                <div>
                  <p>Total Sessions</p>
                  <h2>{loading ? "..." : stats.sessions}</h2>
                </div>
                <div className="icon blue">
                  <FiZap />
                </div>
              </div>

            </div>

            {/* 🔹 RECOMMENDED */}
            <section className="recommended">
              <h2>Recommended for You</h2>

              <div className="rec-grid">
                {recommendations.length === 0 ? (
                  <p>No recommendations yet</p>
                ) : (
                  recommendations.map((item, i) => (
                    <div className="rec-card" key={i}>
                      <div className="rec-icon">
                        {iconMap[item.icon] || "⭐"}
                      </div>

                      <h3>{item.title}</h3>

                      <div className="progress">
                        <div
                          className="progress-fill"
                          style={{ width: `${item.match}%` }}
                        ></div>
                      </div>

                      <p className="match">{item.match}% match</p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* 🔹 TOP MATCHES */}
            <section className="top-matches">
              <div className="section-header">
                <h2>Top Matches</h2>
                <span className="view-all">View All →</span>
              </div>

              <div className="match-grid">
                {matches.length === 0 ? (
                  <p>No matches found</p>
                ) : (
                  matches.map((user, i) => (
                    <div className="match-card" key={i}>
                      <div className="match-badge">
                        {user.match}% match
                      </div>

                      <div className={`avatar ${user.color || "blue"}`}>
                        {iconMap[user.icon] || "👤"}
                      </div>

                      <h3>{user.name}</h3>

                      <div className="tags">
                        {user.skills?.map((skill, idx) => (
                          <span key={idx}>{skill}</span>
                        ))}
                      </div>

                      <button className="request-btn">
                        Request Session
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}