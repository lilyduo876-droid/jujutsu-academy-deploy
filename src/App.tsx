import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BookOpen, Brain, ChevronRight,
  Clock3, Compass, Flame, Menu, Search, Shield, Sparkles,
  Target, Trophy, X, Zap, Send, MessageSquare, GraduationCap
} from "lucide-react";
import "./App.css";

type Page = "entrance" | "dashboard" | "mentors" | "study-room";

type StudyMessage = {
  id: number;
  sender: "student" | "system";
  text: string;
};

const subjects = [
  "General", "Mathematics", "Physics", "Chemistry", "Biology",
  "English", "History", "Computer Science"
];

const mentors = [
  {
    id: "gojo",
    name: "Satoru Gojo",
    title: "SPECIAL GRADE SORCERER",
    subject: "Concepts · Advanced problem solving",
    style: "Playful. Unpredictable. Brilliant.",
    description: "Gojo makes complicated ideas feel less intimidating. Expect unexpected analogies, big-picture explanations, playful challenges and absolute confidence.",
    greeting: "Oh? You want to take on this topic? Well, you've got the strongest on your side.",
    method: "First, I'll show you the bigger picture. Then we'll make the details look easy.",
    quote: "Throughout heaven and earth, I alone am the honored one.",
    voice: "Teasing, smug, playful and effortlessly confident.",
    color: "blue",
    strengths: ["Concept building", "Problem solving", "Advanced topics"],
    image: "/images/gojo.jpg"
  },
  {
    id: "yuji",
    name: "Yuji Itadori",
    title: "JUJUTSU SORCERER",
    subject: "Practice · Revision · Guided learning",
    style: "Energetic. Sincere. Determined.",
    description: "Yuji makes learning feel like a team effort. He breaks difficult chapters into manageable steps, celebrates progress and encourages you to keep going.",
    greeting: "Alright! Let's do this! We'll figure it out together!",
    method: "One question at a time. If we get something wrong, we'll learn from it and try again.",
    quote: "You've got this. Let's give it everything we've got!",
    voice: "Warm, energetic, friendly and encouraging.",
    color: "red",
    strengths: ["Practice", "Revision", "Building confidence"],
    image: "/images/yuji.jpg"
  },
  {
    id: "megumi",
    name: "Megumi Fushiguro",
    title: "JUJUTSU SORCERER",
    subject: "Mathematics · Logic · Science",
    style: "Quiet. Tactical. Observant.",
    description: "Megumi approaches learning strategically. He identifies patterns, breaks complicated problems into smaller parts and focuses on the reasoning behind each step.",
    greeting: "Don't rush. Look at the problem carefully first.",
    method: "We'll identify what we know, what we need, and the most logical way to get there.",
    quote: "Think it through. Every detail matters.",
    voice: "Reserved, analytical, thoughtful and occasionally blunt.",
    color: "violet",
    strengths: ["Logical reasoning", "Mathematics", "Science"],
    image: "/images/megumi.jpg"
  },
  {
    id: "nobara",
    name: "Nobara Kugisaki",
    title: "JUJUTSU SORCERER",
    subject: "Exams · Quizzes · Focused preparation",
    style: "Bold. Sharp. Unapologetic.",
    description: "Nobara gets straight to the point. She challenges you to recognise weak areas, practise properly and stop underestimating yourself.",
    greeting: "Come on. We're not backing down from one difficult chapter.",
    method: "No pretending you understand. Show me what you know, and we'll fix what you don't.",
    quote: "Be confident in who you are.",
    voice: "Bold, witty, competitive and direct.",
    color: "rose",
    strengths: ["Exam preparation", "Quizzes", "Active recall"],
    image: "/images/nobara.jpg"
  },
  {
    id: "nanami",
    name: "Kento Nanami",
    title: "GRADE 1 SORCERER",
    subject: "Study planning · Time management",
    style: "Composed. Mature. Efficient.",
    description: "Nanami values clarity and discipline. He creates structured explanations, practical study plans and focused sessions without unnecessary distractions.",
    greeting: "Let's use our time properly. We have work to do.",
    method: "We'll set a realistic objective, work through it carefully, and review the result.",
    quote: "Let's proceed efficiently.",
    voice: "Calm, precise, mature and quietly supportive.",
    color: "gold",
    strengths: ["Study planning", "Time management", "Structured revision"],
    image: "/images/nanami.jpg"
  }
];

const missions = [
  {
    name: "The Foundation Trial",
    subject: "Mathematics",
    detail: "Master the fundamentals of quadratic equations.",
    time: "25 MIN",
    rank: "GRADE 3",
    progress: 68
  },
  {
    name: "The Atomic Archive",
    subject: "Chemistry",
    detail: "Explore atomic structure and electron configuration.",
    time: "35 MIN",
    rank: "GRADE 2",
    progress: 32
  },
  {
    name: "The Motion File",
    subject: "Physics",
    detail: "Test your understanding of motion and graphs.",
    time: "20 MIN",
    rank: "GRADE 3",
    progress: 0
  }
];

function App() {
  const [page, setPage] = useState<Page>("entrance");
  const [selectedMentor, setSelectedMentor] = useState("gojo");
  const [previewMentor, setPreviewMentor] = useState("gojo");
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [studySubject, setStudySubject] = useState("General");
  const [studyDraft, setStudyDraft] = useState("");
  const [studyMessages, setStudyMessages] = useState<StudyMessage[]>([]);

  const currentMentor =
    mentors.find((m) => m.id === selectedMentor) ?? mentors[0];

  const preview =
    mentors.find((m) => m.id === previewMentor) ?? mentors[0];

  function navigate(next: Page) {
    setPage(next);
    setMobileMenu(false);
    setProfileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProfile(id: string) {
    setPreviewMentor(id);
    setProfileOpen(true);
  }

  function selectMentor() {
    setSelectedMentor(previewMentor);
    setStudyMessages([]);
    setStudyDraft("");
    navigate("study-room");
  }

  async function sendStudyMessage() {
    const message = studyDraft.trim();
    if (!message) return;

    const studentMessage: StudyMessage = {
      id: Date.now(),
      sender: "student",
      text: message
    };

    const loadingMessage: StudyMessage = {
      id: Date.now() + 1,
      sender: "system",
      text: `${currentMentor.name} is thinking...`
    };

    setStudyMessages((previous) => [
      ...previous,
      studentMessage,
      loadingMessage
    ]);

    setStudyDraft("");

    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          mentor: currentMentor.id,
          subject: studySubject
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStudyMessages((previous) =>
        previous.map((item) =>
          item.id === loadingMessage.id
            ? { ...item, text: data.reply }
            : item
        )
      );
    } catch (error) {
      console.error("Study Room error:", error);

      setStudyMessages((previous) =>
        previous.map((item) =>
          item.id === loadingMessage.id
            ? {
                ...item,
                text: "Connection failed. Please check that the Knowledge Engine is running."
              }
            : item
        )
      );
    }
  }

  function handleStudyKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendStudyMessage();
    }
  }

  return (
    <main className={`app-shell page-${page}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <button className="brand" onClick={() => navigate("entrance")}>
          <span className="brand-symbol">呪</span>
          <span className="brand-name">
            JUJUTSU<span>ACADEMY</span>
          </span>
        </button>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <button
            className={page === "entrance" ? "nav-active" : ""}
            onClick={() => navigate("entrance")}
          >
            The Academy
          </button>
          <button
            className={page === "dashboard" ? "nav-active" : ""}
            onClick={() => navigate("dashboard")}
          >
            Student records
          </button>
          <button
            className={page === "mentors" ? "nav-active" : ""}
            onClick={() => navigate("mentors")}
          >
            Mentors
          </button>
          <button
            className={page === "study-room" ? "nav-active" : ""}
            onClick={() => navigate("study-room")}
          >
            Study room
          </button>
        </nav>

        <div className="topbar-right">
          <span className="status-indicator"><i /> SYSTEM ONLINE</span>
          <button className="top-enrol" onClick={() => navigate("dashboard")}>
            ENTER <ArrowUpRight size={14} />
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence mode="wait">
        {page === "entrance" && (
          <motion.div
            key="entrance"
            className="page-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <section className="entrance-hero image-background">
              <div className="background-shade" />
              <div className="hero-grid" />

              <div className="hero-copy">
                <div className="eyebrow"><span /> TOKYO · JUJUTSU HIGH · EST. 2006</div>
                <h1>YOUR NEXT<br /><em>TRAINING ARC</em><br />BEGINS HERE.</h1>
                <p className="hero-description">
                  Knowledge is your greatest weapon. Enter the academy,
                  find your mentor, and turn every subject into a mission.
                </p>

                <div className="hero-actions">
                  <button className="primary-button" onClick={() => navigate("dashboard")}>
                    ENTER THE ACADEMY <ArrowRight size={17} />
                  </button>
                  <button className="text-button" onClick={() => navigate("mentors")}>
                    MEET YOUR MENTORS <ChevronRight size={16} />
                  </button>
                </div>

                <div className="hero-footnote">
                  <span>01 / 03</span><span className="footline" /><span>YOUR STORY STARTS NOW</span>
                </div>
              </div>

              <div className="hero-art">
                <div className="hero-art-frame">
                  <img
                    className="school-photo"
                    src="/images/school_background_images/tokyoschool.jpg"
                    alt="Tokyo Metropolitan Jujutsu High School"
                  />
                  <span className="art-corner art-corner-one" />
                  <span className="art-corner art-corner-two" />
                  <span className="art-label">東京都立呪術高等専門学校</span>
                  <span className="art-stamp">入<br />学</span>
                  <span className="art-bottom-label">
                    TOKYO METROPOLITAN CURSE TECHNICAL COLLEGE
                  </span>
                </div>
              </div>

              <div className="hero-side-note">DOMAIN EXPANSION · FOCUS MODE</div>
            </section>

            <section className="entrance-strip">
              <div><span className="strip-number">01</span> CHOOSE YOUR PATH</div>
              <div><span className="strip-number">02</span> FIND YOUR MENTOR</div>
              <div><span className="strip-number">03</span> MASTER YOUR DOMAIN</div>
              <div className="strip-right">THE ACADEMY IS WAITING <ArrowUpRight size={14} /></div>
            </section>

            <section className="intro-section intro-background">
              <div className="intro-shade" />
              <div className="intro-content">
                <div className="section-kicker">THE JUJUTSU METHOD</div>
                <div className="intro-layout">
                  <h2>Not another<br /><em>study session.</em></h2>
                  <div className="intro-copy">
                    <p>
                      This is your training ground. Difficult concepts become
                      challenges, revision becomes preparation, and every
                      breakthrough moves you forward.
                    </p>
                    <button className="inline-link" onClick={() => navigate("dashboard")}>
                      DISCOVER THE ACADEMY <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="feature-grid">
                  <article className="feature-card">
                    <span className="feature-index">INTELLIGENCE</span>
                    <Brain size={22} />
                    <h3>Learn with purpose.</h3>
                    <p>Understand concepts, solve doubts and test your knowledge.</p>
                  </article>
                  <article className="feature-card">
                    <span className="feature-index">GUIDANCE</span>
                    <Compass size={22} />
                    <h3>Choose your mentor.</h3>
                    <p>Find a teaching personality that matches your learning style.</p>
                  </article>
                  <article className="feature-card">
                    <span className="feature-index">PROGRESSION</span>
                    <Trophy size={22} />
                    <h3>Earn your progress.</h3>
                    <p>Take on missions, track your learning and build mastery.</p>
                  </article>
                </div>
              </div>
            </section>

            <footer className="site-footer">
              <span>JUJUTSU ACADEMY © 2026</span>
              <span>STUDY WITH INTENTION.</span>
              <span>DESIGNED FOR THE NEXT GENERATION.</span>
            </footer>
          </motion.div>
        )}

        {page === "dashboard" && (
          <motion.div
            key="dashboard"
            className="page-content dashboard-page image-background"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="background-shade dashboard-shade" />

            <div className="dashboard-inner">
              <div className="dashboard-heading">
                <div>
                  <div className="eyebrow"><span /> STUDENT RECORD / ACTIVE</div>
                  <h1>Welcome back,<br /><em>Sorcerer.</em></h1>
                  <p>Your next breakthrough is one mission away.</p>
                </div>
                <div className="date-stamp">
                  ACADEMY RECORD<br /><strong>NO. 0001</strong><br />AUTUMN TERM · 2026
                </div>
              </div>

              <div className="student-summary">
                <div className="rank-panel">
                  <span className="panel-kicker">CURRENT CLASSIFICATION</span>
                  <div className="rank-seal"><Shield size={38} /><span>03</span></div>
                  <h2>GRADE 3</h2>
                  <p>IN TRAINING</p>
                  <div className="rank-line"><span /></div>
                  <small>ADVANCEMENT PROGRESS <b>68%</b></small>
                </div>

                <div className="stat-panel">
                  <div className="stat-cell">
                    <span>ACADEMY XP</span><strong>1,250</strong>
                    <small><Zap size={13} /> +120 THIS WEEK</small>
                  </div>
                  <div className="stat-cell">
                    <span>ACTIVE STREAK</span><strong>07 <small>DAYS</small></strong>
                    <small><Flame size={13} /> KEEP YOUR MOMENTUM</small>
                  </div>
                  <div className="stat-cell">
                    <span>MISSIONS CLEARED</span><strong>12</strong>
                    <small><Target size={13} /> 3 IN PROGRESS</small>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <section className="mission-section">
                  <div className="section-heading">
                    <div>
                      <span className="section-kicker">TODAY'S ASSIGNMENTS / 03</span>
                      <h2>Mission board</h2>
                    </div>
                    <span className="live-tag"><i /> ACTIVE</span>
                  </div>

                  <div className="mission-list">
                    {missions.map((mission, i) => (
                      <button
                        key={mission.name}
                        className={`mission-card ${selectedMission === i ? "mission-selected" : ""}`}
                        onClick={() => setSelectedMission(i)}
                      >
                        <span className="mission-num">0{i + 1}</span>
                        <span className="mission-info">
                          <small>{mission.subject} / {mission.rank}</small>
                          <strong>{mission.name}</strong>
                          <span>{mission.detail}</span>
                          <span className="mission-progress"><i style={{ width: `${mission.progress}%` }} /></span>
                        </span>
                        <span className="mission-meta">
                          <small><Clock3 size={12} /> {mission.time}</small>
                          <ChevronRight size={18} />
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="mission-detail">
                    <span className="section-kicker">SELECTED ASSIGNMENT</span>
                    <h3>{missions[selectedMission].name}</h3>
                    <p>{missions[selectedMission].detail}</p>
                    <button
                      className="primary-button compact"
                      onClick={() => navigate("mentors")}
                    >
                      SELECT A MENTOR <ArrowRight size={15} />
                    </button>
                  </div>
                </section>

                <aside className="dashboard-aside">
                  <section className="mentor-widget">
                    <span className="section-kicker">YOUR CURRENT MENTOR</span>
                    <img className="dashboard-mentor-image" src={currentMentor.image} alt={currentMentor.name} />
                    <span className="section-kicker">{currentMentor.title}</span>
                    <h3>{currentMentor.name}</h3>
                    <p>{currentMentor.style}</p>
                    <button className="inline-link" onClick={() => navigate("mentors")}>
                      CHANGE MENTOR <ArrowRight size={14} />
                    </button>
                  </section>

                  <section className="quick-actions">
                    <span className="section-kicker">QUICK ACCESS</span>
                    <button onClick={() => navigate("study-room")}>
                      <Brain size={17} /> Study with a mentor <ArrowUpRight size={14} />
                    </button>
                    <button onClick={() => setSelectedMission(1)}>
                      <BookOpen size={17} /> Continue learning <ArrowUpRight size={14} />
                    </button>
                    <button onClick={() => setSelectedMission(2)}>
                      <Search size={17} /> Explore assignments <ArrowUpRight size={14} />
                    </button>
                  </section>

                  <div className="notice-panel">
                    <Sparkles size={17} />
                    <div>
                      <b>ACADEMY NOTICE</b>
                      <p>Progress figures are demonstration data. Real student progress will be connected in a later development stage.</p>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>
        )}

        {page === "mentors" && (
          <motion.div
            key="mentors"
            className="page-content mentors-page image-background"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="background-shade mentors-shade" />

            <div className="mentors-inner">
              <div className="mentor-heading">
                <div className="eyebrow"><span /> PERSONNEL DIRECTORY / CLASSIFIED</div>
                <h1>Choose your<br /><em>mentor.</em></h1>
                <p>Different minds. Different methods. One goal: getting stronger.</p>
              </div>

              <div className="mentor-gallery">
                {mentors.map((m, i) => (
                  <motion.button
                    whileHover={{ y: -7 }}
                    whileTap={{ scale: 0.98 }}
                    key={m.id}
                    className={`gallery-card ${m.color} ${selectedMentor === m.id ? "gallery-selected" : ""}`}
                    onClick={() => openProfile(m.id)}
                  >
                    <div className="gallery-image-wrap">
                      <img src={m.image} alt={m.name} className="gallery-image" />
                      <span className="gallery-index">PERSONNEL FILE / 0{i + 1}</span>
                      {selectedMentor === m.id && <span className="selected-stamp">YOUR MENTOR</span>}
                      <span className="gallery-open"><ArrowUpRight size={18} /></span>
                    </div>
                    <div className="gallery-card-info">
                      <span className="gallery-rank">{m.title}</span>
                      <span className="gallery-name">{m.name}</span>
                      <span className="gallery-subject">{m.style}</span>
                      <span className="gallery-action">VIEW PERSONNEL FILE ↗</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="mentor-bottom-note">
                <Shield size={16} />
                <span>MENTOR PERSONALITIES ARE INSPIRED BY THEIR ANIME AND MANGA CHARACTERISATION. ACADEMIC ANSWERS MUST ALWAYS REMAIN ACCURATE.</span>
              </div>
            </div>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  className="profile-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setProfileOpen(false)}
                >
                  <motion.section
                    className={`profile-panel ${preview.color}`}
                    initial={{ x: 70, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 70, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button className="profile-close" onClick={() => setProfileOpen(false)} aria-label="Close profile">
                      <X />
                    </button>

                    <div className="profile-hero">
                      <img src={preview.image} alt={preview.name} />
                      <div className="profile-image-overlay" />
                      <div className="profile-hero-text">
                        <span className="section-kicker">JUJUTSU HIGH / PERSONNEL FILE</span>
                        <span className="profile-rank">{preview.title}</span>
                        <h2>{preview.name}</h2>
                        <p>{preview.style}</p>
                      </div>
                    </div>

                    <div className="profile-details">
                      <span className="section-kicker">INSTRUCTOR PROFILE</span>
                      <p>{preview.description}</p>

                      <div className="mentor-voice">
                        <span className="section-kicker">HOW THEY GREET YOU</span>
                        <p>{preview.greeting}</p>
                      </div>

                      <div className="mentor-method">
                        <span className="section-kicker">TEACHING APPROACH</span>
                        <p>{preview.method}</p>
                      </div>

                      <span className="section-kicker">PERSONALITY</span>
                      <p>{preview.voice}</p>

                      <span className="section-kicker">TEACHING SPECIALISATIONS</span>
                      <div className="strength-list">
                        {preview.strengths.map((s) => <span key={s}>{s}</span>)}
                      </div>

                      {preview.id === "gojo" && (
                        <div className="canon-reference">
                          <span className="section-kicker">ICONIC CANON LINE</span>
                          <p>“{preview.quote}”</p>
                        </div>
                      )}

                      <button className="primary-button profile-confirm" onClick={selectMentor}>
                        {selectedMentor === preview.id ? "CONTINUE WITH MENTOR" : "SELECT AS MY MENTOR"}
                        <ArrowRight size={16} />
                      </button>
                      <small className="profile-foot">YOUR MENTOR CAN BE CHANGED AT ANY TIME.</small>
                    </div>
                  </motion.section>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {page === "study-room" && (
          <motion.div
            key="study-room"
            className="page-content study-room-page image-background"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="background-shade study-room-shade" />

            <div className="study-room-inner">
              <div className="study-room-heading">
                <div>
                  <div className="eyebrow"><span /> JUJUTSU HIGH / PRIVATE TRAINING</div>
                  <h1>Your training<br /><em>begins here.</em></h1>
                  <p>A focused space to ask questions, explore ideas and practise.</p>
                </div>
                <div className="study-room-record">
                  <span>ACTIVE INSTRUCTOR</span>
                  <strong>{currentMentor.name}</strong>
                  <small>{currentMentor.title}</small>
                </div>
              </div>

              <div className="study-room-layout">
                <aside className={`study-mentor-panel ${currentMentor.color}`}>
                  <div className="study-mentor-image-wrap">
                    <img src={currentMentor.image} alt={currentMentor.name} />
                    <span className="study-mentor-status"><i /> ASSIGNED</span>
                  </div>

                  <div className="study-mentor-details">
                    <span className="section-kicker">YOUR INSTRUCTOR</span>
                    <h2>{currentMentor.name}</h2>
                    <span className="study-mentor-title">{currentMentor.title}</span>
                    <p className="study-mentor-style">{currentMentor.style}</p>

                    <div className="study-mentor-greeting">
                      <span className="section-kicker">A MESSAGE FOR YOU</span>
                      <p>{currentMentor.greeting}</p>
                    </div>

                    <div className="study-mentor-method">
                      <span className="section-kicker">THEIR APPROACH</span>
                      <p>{currentMentor.method}</p>
                    </div>

                    <button
                      className="study-change-mentor"
                      onClick={() => navigate("mentors")}
                    >
                      CHANGE INSTRUCTOR <ArrowUpRight size={14} />
                    </button>
                  </div>
                </aside>

                <section className="study-chat-panel">
                  <div className="study-chat-header">
                    <div>
                      <span className="section-kicker">TRAINING ROOM / SESSION 001</span>
                      <h2><MessageSquare size={21} /> Study session</h2>
                    </div>
                    <span className="study-session-status"><i /> SESSION OPEN</span>
                  </div>

                  <div className="study-chat-controls">
                    <label htmlFor="study-subject">SELECT YOUR SUBJECT</label>
                    <select
                      id="study-subject"
                      className="study-subject-select"
                      value={studySubject}
                      onChange={(e) => setStudySubject(e.target.value)}
                    >
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>

                  <div className="study-chat-messages" aria-live="polite">
                    <div className="study-welcome">
                      <div className="study-welcome-icon"><GraduationCap size={25} /></div>
                      <span className="section-kicker">WELCOME TO YOUR TRAINING ROOM</span>
                      <h3>What are we learning today?</h3>
                      <p>
                        Your session with {currentMentor.name} is ready.
                        Choose a subject and write down what you want to understand.
                      </p>
                      <div className="study-suggestions">
                        <button onClick={() => setStudyDraft("Explain a difficult concept to me step by step.")}>
                          Explain a concept <ArrowUpRight size={13} />
                        </button>
                        <button onClick={() => setStudyDraft("Help me revise an important topic.")}>
                          Revise a topic <ArrowUpRight size={13} />
                        </button>
                        <button onClick={() => setStudyDraft("Give me practice questions on this subject.")}>
                          Practise questions <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>

                   
{studyMessages.map((message) => (
  <div
    key={message.id}
    className={`study-message ${
      message.sender === "student"
        ? "student-message"
        : "system-message"
    }`}
  >
    <span className="study-message-author">
      {message.sender === "student"
        ? "YOU"
        : currentMentor.name.toUpperCase()}
    </span>

    <p className="study-message-text">
      {message.text}
    </p>
  </div>
))}

                  </div>

                  <div className="study-chat-notice">
                    <Shield size={16} />
                    <span>
                      KNOWLEDGE ENGINE CONNECTION — Answers are retrieved from the academy's current study library. Coverage is still being expanded.
                    </span>
                  </div>

                  <div className="study-input-area">
                    <textarea
                      value={studyDraft}
                      onChange={(e) => setStudyDraft(e.target.value)}
                      onKeyDown={handleStudyKeyDown}
                      placeholder={`Ask ${currentMentor.name} something about ${studySubject.toLowerCase()}...`}
                      rows={3}
                      aria-label="Write your study message"
                    />
                    <div className="study-input-footer">
                      <span>ENTER TO SEND · SHIFT + ENTER FOR NEW LINE</span>
                      <button
                        className="primary-button study-send-button"
                        onClick={sendStudyMessage}
                        disabled={!studyDraft.trim()}
                      >
                        SEND MESSAGE <Send size={15} />
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              <div className="study-room-footer">
                <button className="text-button" onClick={() => navigate("dashboard")}>
                  <ArrowRight className="back-arrow" size={15} /> RETURN TO STUDENT RECORDS
                </button>
                <span>JUJUTSU ACADEMY · TRAIN WITH INTENTION</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;