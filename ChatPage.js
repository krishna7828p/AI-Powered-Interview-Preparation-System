import React, { useState } from "react";
import { getQuestion, analyzeAnswer } from "../services/AIService";
import "./ChatPage.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
const ChatPage = () => {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("");
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [review, setReview] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [displayAnalysis, setDisplayAnalysis] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState("");
const [selectedLevel, setSelectedLevel] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const handleGenerateQuestion = async () => {
    if (!topic || !level) {
      alert("Please select both topic and level!");
      return;
    }

    try {
      setLoading(true);
      const q = await getQuestion(topic, level,user.id);
      setQuestion(q);
      setAnswer("");
      setReview("");
      setShowPopup(false);
      setSelectedTopic(topic);
  setSelectedLevel(level);
    } catch (error) {
      console.error("Error generating question:", error);
      alert("Failed to fetch question.");
    } finally {
      setLoading(false);
    }
  };
 const handleNextQuestion = async () =>{
      const que = await getQuestion(selectedTopic, selectedLevel,user.id);
      setQuestion(que);
      setReview("");
      setAnswer("");

 }
  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      alert("Please write an answer first!");
      return;
    }

    try {
      setLoading(true);
      const result = await analyzeAnswer(
        question.questionId,
        user.id,
        question.questionText,
        answer
      );
      setReview(result.feedback || "AI feedback received successfully!");
      setShowPopup(true);
    } catch (error) {
      console.error("Error analyzing answer:", error);
      alert("Error analyzing answer.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="chat-container">
      {/* Left Panel — Question */}
      <div className="left-panel">
        <h2>QUESTION......</h2>

        <div className="dropdowns">
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">Select Topic</option>
            <option value="java">Java</option>
            <option value="springboot">Spring Boot</option>
            <option value="react">React</option>
            <option value="dbms">DBMS</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
          </select>

          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Select Level</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <button onClick={handleGenerateQuestion} disabled={loading}>
            {loading ? "Loading..." : "Generate Question"}
          </button>
        </div>

        {question && (
          <div className="question-box">
            <h4>Question:</h4>
            <p>{question.questionText}</p>
          </div>
        )}
      </div>

      {/* Right Panel — Answer Input */}
      <div className="right-panel">
        <h2>YOUR ANSWER</h2>
        <textarea
          placeholder="Write your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        ></textarea>
        <button
          onClick={handleSubmitAnswer}
          disabled={!question || loading}
          className="submit-btn"
        >
          {loading ? "Analyzing..." : "Submit for Review"}
        </button>
         <button onClick={handleNextQuestion} 
        //  { displayAnalysis ? {review.result.feedback} : null}
         className="submit-btn">Next Question</button>
        <h1>FEEDBACK</h1>
        <div className="AI-review">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {review}
  </ReactMarkdown>
</div>

      </div>

      
    </div>
  );
};

export default ChatPage;
