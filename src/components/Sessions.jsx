import "./Sessions.css";
import { Calendar, Clock, Video, CheckCircle, ExternalLink } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import Footer from "./Footer";
import { useEffect, useState } from "react";

export default function Sessions() {
    const [activeSessions, setActiveSessions] = useState([]);
    const [completedSessions, setCompletedSessions] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        week: 0,
        upcoming: 0,
        rating: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSessions();

        const interval = setInterval(fetchSessions, 5000); // realtime
        return () => clearInterval(interval);
    }, []);

    const fetchSessions = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/sessions");
            const data = await res.json();

            console.log("SESSIONS:", data);

            setActiveSessions(data.active || []);
            setCompletedSessions(data.completed || []);
            setStats(data.stats || {});
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <>
            <div className="sessions-page">


                <div className="sessions-container">

                    {/* HEADER */}
                    <h1>Sessions</h1>
                    <p className="subtitle">
                        Manage your learning and teaching sessions
                    </p>
                    <div className="topbar">
                        <div className="search">
                            <FiSearch />
                            <input placeholder="Search skills, people, or sessions..." />
                        </div>
                    </div>

                    {/* ================= ACTIVE SESSIONS ================= */}
                    <h2 className="section-title">Active Sessions</h2>

                    <div className="active-grid">
                        {loading ? (
                            <p>Loading...</p>
                        ) : activeSessions.length === 0 ? (
                            <p>No active sessions</p>
                        ) : (
                            activeSessions.map((session, i) => (
                                <div className="session-card" key={i}>

                                    <div className="session-top">
                                        <div className="session-user">
                                            <div className="avatar">{session.avatar || "👤"}</div>

                                            <div className="user-info">
                                                <h3>{session.name}</h3>
                                                <p>{session.skill}</p>
                                            </div>
                                        </div>

                                        <div className={`badge ${session.type}`}>
                                            {session.type === "teaching" ? "Teaching" : "Learning"}
                                        </div>
                                    </div>

                                    <div className="session-details">
                                        <div className="detail-item">
                                            <Calendar size={16} />
                                            <span>{session.time}</span>
                                        </div>

                                        <div className="detail-item">
                                            <Clock size={16} />
                                            <span>{session.duration}</span>
                                        </div>
                                    </div>

                                    <button className="meeting-btn">
                                        <Video size={18} />
                                        {session.buttonText || "Join Meeting"}
                                    </button>

                                    {session.link && (
                                        <div className="meeting-link">
                                            <ExternalLink size={14} />
                                            <span>Meeting Link</span>
                                        </div>
                                    )}

                                </div>
                            ))
                        )}
                    </div>

                    {/* ================= COMPLETED ================= */}
                    <h2 className="section-title">Completed Sessions</h2>

                    <div className="completed-list">
                        {loading ? (
                            <p>Loading...</p>
                        ) : completedSessions.length === 0 ? (
                            <p>No completed sessions</p>
                        ) : (
                            completedSessions.map((item, i) => (
                                <div key={i} className="completed-card">
                                    <div className="left">
                                        <div className="avatar small">{item.avatar || "👤"}</div>

                                        <div>
                                            <div className="title-row">
                                                <h3>{item.title}</h3>
                                                <CheckCircle size={16} className="check" />
                                            </div>

                                            <p>
                                                with {item.name} • {item.time} • {item.duration}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="right">
                                        <span className={`status ${item.status?.toLowerCase()}`}>
                                            {item.status}
                                        </span>

                                        <div className="stars">
                                            {[...Array(5)].map((_, index) => (
                                                <span key={index}>
                                                    {index < item.stars ? "★" : "☆"}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* ================= STATS ================= */}
                    <div className="stats">
                        <div className="stat-card">
                            <p>Total Sessions</p>
                            <h3>{loading ? "..." : stats.total}</h3>
                            <span>All time</span>
                        </div>

                        <div className="stat-card">
                            <p>This Week</p>
                            <h3>{loading ? "..." : stats.week}</h3>
                            <span>{stats.upcoming || 0} upcoming</span>
                        </div>

                        <div className="stat-card">
                            <p>Average Rating</p>
                            <h3>{loading ? "..." : stats.rating}</h3>
                            <span>From students</span>
                        </div>
                    </div>
                </div>

            </div>
            <Footer></Footer>
        </>
    );
}