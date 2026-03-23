import React, { useEffect, useState } from "react";
import "./Explore.css";
import { FiSearch, FiFilter } from "react-icons/fi";
import Footer from "./Footer";

function Explore() {
  // 🔹 STATE
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH DATA
  useEffect(() => {
    fetchUsers();

    // 🔥 OPTIONAL REAL-TIME (polling)
    const interval = setInterval(fetchUsers, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();

      console.log("USERS:", data); // debug

      setUsers(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

    return (
      <>
        <div className="explore">

          {/* HEADER */}
          <div className="explore-header">
            <h1>Explore Skills</h1>
            <p>Find the perfect match for your learning journey</p>
          </div>

          {/* SEARCH */}
          <div className="search-row">
            <div className="search-box">
              <FiSearch />
              <input placeholder="Search by skill, name, or expertise..." />
            </div>

            <div className="filters">
              <button className="active">All</button>
              <button>Highest match</button>
              <button>Top rated</button>
              <button>Most reviews</button>
              <button className="filter-btn">
                <FiFilter /> More Filters
              </button>
            </div>
          </div>

          {/* CARDS */}
          <div className="explore-grid">
            {loading ? (
              <p>Loading users...</p>
            ) : users.length === 0 ? (
              <p>No users found</p>
            ) : (
              users.map((user, i) => (
                <div className="explore-card" key={i}>

                  {/* TOP */}
                  <div className="card-header">
                    <div>
                      <h3>{user.name}</h3>
                    </div>
                  </div>

                  {/* SKILLS */}
                  <div className="skills">
                    {user.skills?.map((skill, idx) => (
                      <span key={idx}>{skill}</span>
                    ))}
                  </div>

                  {/* BUTTON */}
                  <button className="request-btn">
                    Request Session
                  </button>

                </div>
              ))
            )}
          </div>
        </div>
        <Footer></Footer>

      </>
    );
  
};

export default Explore;