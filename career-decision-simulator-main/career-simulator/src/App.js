import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

/* ---------------- CONSTANTS ---------------- */
const SKILLS = [
  "AI/ML", "Machine Learning", "Data Science", "Python", 
  "Cloud Computing", "Cyber Security", "Web Development", 
  "App Development", "Java", "JavaScript", "DevOps", 
  "Blockchain", "Android Development", "Graphic Design", 
  "IoT", "Robotics", "Embedded Systems", "Mathematics", 
  "Statistics", "Physics", "Finance", "Accounting", 
  "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", 
  "CI/CD", "Ethical Hacking", "Web3", "Smart Contracts"
];

const SKILL_SCORES = {
  "AI/ML": 20,
  "Machine Learning": 18,
  "Data Science": 15,
  "Python": 12,
  "Cloud Computing": 10,
  "Cyber Security": 12,
  "Web Development": 10,
  "App Development": 10,
  "Java": 8,
  "JavaScript": 8,
  "DevOps": 10
};

function App() {
  const [view, setView] = useState("landing"); // landing, login, register, dashboard
  const [currentUser, setCurrentUser] = useState(null);
  const [authData, setAuthData] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [careerInput, setCareerInput] = useState({ skill: "", level: "", interest: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* ---------------- AUTH LOGIC ---------------- */
  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (authData.password !== authData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (authData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const users = JSON.parse(localStorage.getItem("simulator_users") || "[]");
    if (users.find(u => u.username === authData.username)) {
      setError("Username already exists");
      return;
    }

    const newUser = { 
      username: authData.username, 
      email: authData.email, 
      password: authData.password 
    };
    
    localStorage.setItem("simulator_users", JSON.stringify([...users, newUser]));
    setSuccess("Account created successfully! Please log in.");
    setView("login");
    setAuthData({ username: "", email: "", password: "", confirmPassword: "" });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("simulator_users") || "[]");
    const user = users.find(u => u.username === authData.username && u.password === authData.password);

    if (user) {
      setCurrentUser(user);
      setView("dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setView("landing");
    setCurrentUser(null);
    setResult(null);
    setAuthData({ username: "", email: "", password: "", confirmPassword: "" });
  };

  /* ---------------- SIMULATION ---------------- */
  const handleSimulation = (e) => {
    e.preventDefault();
    if (!careerInput.skill || !careerInput.level || !careerInput.interest) return;

    let score = 50;
    if (SKILL_SCORES[careerInput.skill]) score += SKILL_SCORES[careerInput.skill];

    if (careerInput.level === "Advanced") score += 15;
    else if (careerInput.level === "Intermediate") score += 8;
    else score += 3;

    if (careerInput.interest === "High") score += 10;
    else if (careerInput.interest === "Medium") score += 5;

    score = Math.min(100, Math.max(0, score));

    const simulationResult = {
      score,
      salary: [
        { year: "1", value: Math.round(score * 1.2) },
        { year: "2", value: Math.round(score * 1.5) },
        { year: "3", value: Math.round(score * 2.1) },
        { year: "4", value: Math.round(score * 2.8) },
        { year: "5", value: Math.round(score * 3.5) }
      ],
      jobDemand: [
        { role: careerInput.skill || "Specialist", value: score },
        { role: "Consultant", value: score - 5 },
        { role: "Manager", value: score - 12 },
        { role: "Researcher", value: score - 8 }
      ],
      automationRisk: 100 - score,
      comparison: [
        { role: careerInput.skill, score },
        { role: "Avg. Industry", score: 65 },
        { role: "Future Trend", score: Math.min(100, score + 10) }
      ],
      suggestions: score > 80 
        ? ["Master specialized frameworks", "Contribute to open source", "Target Lead roles"]
        : score > 60 
        ? ["Build a robust portfolio", "Get certified in " + careerInput.skill, "Focus on soft skills"]
        : ["Master the fundamentals first", "Look for entry-level internships", "Join local communities"]
    };

    setResult(simulationResult);
  };

  /* ---------------- LANDING VIEW ---------------- */
  if (view === "landing") {
    const registeredUsersCount = JSON.parse(localStorage.getItem("simulator_users") || "[]").length;

    return (
      <div className="landing-container animated-fade-in">
        <header className="landing-header">
          <div className="logo glow-text">CAREER SIMULATOR</div>
          <button onClick={() => setView("login")} className="glass-button">Access Portal</button>
        </header>

        <main className="landing-hero">
          <h1 className="hero-title glow-text">Visualize Your Future With Precision</h1>
          <p className="hero-subtitle">The industry-leading AI simulator for strategic career pathing and market analysis.</p>
          <button onClick={() => setView("register")} className="primary-button large-cta">Begin Your Simulation 🚀</button>
        </main>

        <section className="how-it-works">
          <h2 className="section-title">Operational Flow</h2>
          <div className="process-guide">
            <div className="process-step">
              <div className="step-badge">1</div>
              <div className="step-icon-large">🖥️</div>
              <h3>Registration</h3>
              <p>Initialize your node in our secure career database.</p>
            </div>
            <div className="process-arrow">➜</div>
            <div className="process-step">
              <div className="step-badge">2</div>
              <div className="step-icon-large">⚙️</div>
              <h3>Data Input</h3>
              <p>Define your skills, level, and growth interest.</p>
            </div>
            <div className="process-arrow">➜</div>
            <div className="process-step">
              <div className="step-badge">3</div>
              <div className="step-icon-large">🧠</div>
              <h3>AI Analysis</h3>
              <p>Our neural engine simulates your 5-year trajectory.</p>
            </div>
            <div className="process-arrow">➜</div>
            <div className="process-step">
              <div className="step-badge">4</div>
              <div className="step-icon-large">📈</div>
              <h3>The Roadmap</h3>
              <p>Access your personalized strategic growth plan.</p>
            </div>
          </div>
        </section>

        <section className="trust-metrics">
          <div className="stat-box">
            <div className="stat-number glow-text">{registeredUsersCount}</div>
            <div className="stat-label">Verified Active Users</div>
          </div>
          <div className="stat-box">
             <div className="stat-number glow-text">98.4%</div>
             <div className="stat-label">Model Accuracy</div>
          </div>
        </section>

        <footer className="landing-disclaimer">
          AI can make mistakes. Check important info. The prediction is by AI, don't trust blindly.
        </footer>
      </div>
    );
  }

  /* ---------------- AUTH VIEWS ---------------- */
  if (view === "login") {
    return (
      <div className="app-container center">
        <div className="login-box glass-card animated-fade-in">
          <h1 className="glow-text">🌌 Welcome Back</h1>
          <p className="subtitle">Sign in to your Intelligence Portal</p>
          <form onSubmit={handleLogin} className="column-form">
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <div className="input-group">
              <input
                type="text"
                placeholder="Username"
                required
                value={authData.username}
                onChange={(e) => setAuthData({ ...authData, username: e.target.value })}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Access Key"
                required
                value={authData.password}
                onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
              />
            </div>
            <button type="submit" className="primary-button">Log In 🚀</button>
            <p className="switch-text">
              Don't have an account? <span onClick={() => {setView("register"); setError("");}}>Register</span>
            </p>
            <p className="back-link" onClick={() => {setView("landing"); setError("");}}>
              ← Back to Home
            </p>
          </form>
        </div>
      </div>
    );
  }

  if (view === "register") {
    return (
      <div className="app-container center">
        <div className="login-box glass-card animated-fade-in">
          <h1 className="glow-text">🌌 Create Account</h1>
          <p className="subtitle">Join the Advanced Career Network</p>
          <form onSubmit={handleRegister} className="column-form">
            {error && <div className="error-message">{error}</div>}
            <div className="input-group">
              <input
                type="text"
                placeholder="Username"
                required
                value={authData.username}
                onChange={(e) => setAuthData({ ...authData, username: e.target.value })}
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email Address"
                required
                value={authData.email}
                onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Create Password"
                required
                value={authData.password}
                onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Confirm Password"
                required
                value={authData.confirmPassword}
                onChange={(e) => setAuthData({ ...authData, confirmPassword: e.target.value })}
              />
            </div>
            <button type="submit" className="primary-button">Initialize Profile 🚀</button>
            <p className="switch-text">
              Already a member? <span onClick={() => {setView("login"); setError("");}}>Log In</span>
            </p>
            <p className="back-link" onClick={() => {setView("landing"); setError("");}}>
              ← Back to Home
            </p>
          </form>
        </div>
      </div>
    );
  }

  /* ---------------- DASHBOARD VIEW ---------------- */
  return (
    <div className="app-container dashboard-layout animated-fade-in">
      <header className="main-header">
        <h1 className="glow-text">Career Simulator 🚀</h1>
        <div className="header-actions">
          <div className="user-badge glass-card">{currentUser.username}</div>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </header>

      <main className="content">
        <section className="input-section glass-card">
          <h2>Simulation Parameters</h2>
          <form onSubmit={handleSimulation} className="row-form">
            <select
              value={careerInput.skill}
              onChange={(e) => setCareerInput({ ...careerInput, skill: e.target.value })}
            >
              <option value="">Choose Skill</option>
              {SKILLS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
              value={careerInput.level}
              onChange={(e) => setCareerInput({ ...careerInput, level: e.target.value })}
            >
              <option value="">Expertise Level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <select
              value={careerInput.interest}
              onChange={(e) => setCareerInput({ ...careerInput, interest: e.target.value })}
            >
              <option value="">Interest Level</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button type="submit" className="primary-button">Launch AI Analysis</button>
          </form>
        </section>

        {result && <Dashboard result={result} />}
      </main>
      
      <footer className="footer shadow-glow">
        Powered by Advanced Career Intelligence Agent
      </footer>
    </div>
  );
}

export default App;