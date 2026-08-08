import { useEffect, useState } from "react";
import { dashboard } from "../services/ProfileService";
import "./Profile.css";
import Navbar from "../components/NavBar";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  
  const [totalAttempt, setTotalAttempt] = useState(0);
  const [easyAttempt, setEasyAttempt] = useState(0);
  const [mediumAttempt, setMediumAttempt] = useState(0);
  const [hardAttempt, setHardAttempt] = useState(0);

  const [attemptedQuestions, setAttemptedQuestions] = useState([]);

 
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState("all");

  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const itemsPerPage = 7;


  const fetchDashboard = async () => {
    const data = await dashboard(
      user.id,
      currentPage,
      itemsPerPage,
      selectedTopic
    );

    setTotalAttempt(data.totalAttempt);
    setEasyAttempt(data.easyAttempt);
    setMediumAttempt(data.mediumAttempt);
    setHardAttempt(data.hardAttempt);

    setAttemptedQuestions(data.attemptedQuestion);
    setTotalPages(data.totalAttemptedQuestionPages);


    const uniqueTopics = [
      ...new Set(data.attemptedQuestion.map(q => q.topic))
    ];
    setTopics(uniqueTopics);
  };

  useEffect(() => {
    fetchDashboard();
  }, [currentPage,selectedTopic]);

  
  const handleTopicWiseQuestion = (topic) => {
    setSelectedTopic(topic);
    setCurrentPage(0);

    if (topic === "all") {
      fetchDashboard();
    } else {
      setAttemptedQuestions(prev =>
        prev.filter(q => q.topic === topic)
      );
    }
  };

 
  return (
    <div className="profile">
      <Navbar />

      <div className="profile-page">
        {/* LEFT PANEL */}
        <div className="left-section">
          <div className="profile-card">
            <img
              className="avatar"
              src="https://t3.ftcdn.net/jpg/03/46/83/96/360_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"
              alt="profile"
            />

            <h2>{user.name}</h2>
            <hr />

            <h3>Topics Covered</h3>

            <div className="topic-buttons">
              <button
                className={`topic-btn ${selectedTopic === "all" ? "active" : ""}`}
                onClick={() => handleTopicWiseQuestion("all")}
              >
                All
              </button>

              {topics.map(topic => (
                <button
                  key={topic}
                  className={`topic-btn ${selectedTopic === topic ? "active" : ""}`}
                  onClick={() => handleTopicWiseQuestion(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-section">
          {/* STATS */}
          <div className="stats-wrapper">
            <div className="level-column">
              <div className="stats-card easy" >
                <p style={{color:"#0e7b7b"}}>Easy</p>
                <h3>{easyAttempt}</h3>
              </div>

              <div className="stats-card medium">
                <p style={{ color: "#e19500" }}>Medium</p>
                <h3>{mediumAttempt}</h3>
              </div>

              <div className="stats-card hard">
                <p style={{ color: "#ff6863" }}>Hard</p>
                <h3>{hardAttempt}</h3>
              </div>
            </div>

            <div className="stats-card total big-total">
              <p>Total</p>
              <h2>{totalAttempt}</h2>
            </div>
          </div>

          <hr />

          {/* QUESTIONS */}
          <div className="question-list">
            <h2>Questions Solved</h2>

            <div className="questions-scroll">
              {attemptedQuestions.length === 0 ? (
                <p>No questions found</p>
              ) : (
                attemptedQuestions.map((q, i) => (
                  <p key={i}>• {q.questionText}</p>
                ))
              )}
            </div>

            {/* PAGINATION */}
            <div className="pre-next-button">
              <button style={{marginTop: "5px"}}
                disabled={currentPage === 0}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                Previous
              </button>

              <span style={{ margin: "0 10px" }}>
                Page {currentPage + 1} of {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Next
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
