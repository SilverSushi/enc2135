import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const symptoms = [
    'Hard time waking up for school',
    'Falling asleep in class',
    'Mood swings or irritability',
    'Trouble focusing on assignments',
    'Needing caffeine to stay alert',
    'Frequent headaches',
  ]

  const questions = [
    {
      id: 'q1',
      prompt: 'How often do you sleep less than 8 hours on school nights?',
    },
    {
      id: 'q2',
      prompt: 'How often do you feel too tired to focus in class?',
    },
    {
      id: 'q3',
      prompt: 'How often do screens keep you awake later than planned?',
    },
  ]

  const scoring = {
    Rarely: 0,
    Sometimes: 1,
    Often: 2,
  }

  const stockImages = {
    studentDesk:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80',
    studentClass:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    eveningStudy:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
    sleepRoutine:
      'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&w=1200&q=80',
  }

  const [checkedSymptoms, setCheckedSymptoms] = useState([])
  const [answers, setAnswers] = useState({})

  const checklistMessage = useMemo(() => {
    if (checkedSymptoms.length === 0) {
      return 'No symptoms selected yet. Check anything that sounds familiar.'
    }

    if (checkedSymptoms.length <= 2) {
      return 'A few signs are showing up. Small sleep habit changes can help quickly.'
    }

    return 'Several signs point to sleep debt. Consider a reset plan this week.'
  }, [checkedSymptoms.length])

  const assessmentMessage = useMemo(() => {
    const values = Object.values(answers)
    if (values.length === 0) {
      return 'Answer the quick questions to see your current sleep risk level.'
    }

    const total = values.reduce((sum, value) => sum + scoring[value], 0)
    if (total <= 1) {
      return 'Low risk right now. Keep protecting your sleep routine.'
    }
    if (total <= 3) {
      return 'Moderate risk. Try one small change tonight and track your energy tomorrow.'
    }

    return 'High risk for sleep deprivation. Start with earlier wind-down and reduced screen time.'
  }, [answers, scoring])

  const toggleSymptom = (symptom) => {
    setCheckedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom],
    )
  }

  const setAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <p className="brand">Sleep Awareness Campaign</p>
        <nav className="top-nav" aria-label="Page sections">
          <a className="top-link" href="#problem">
            The Problem
          </a>
          <a className="top-link" href="#why">
            Why Sleep Matters
          </a>
          <a className="top-link" href="#action">
            What You Can Do
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="hero-kicker">For Students, Parents, and Teachers</p>
          <h1>Sleep is not optional. It is part of student success.</h1>
          <p className="hero-copy">
            This website is built for students first, while staying accessible
            to families and educators. It combines quick visuals, concise
            explanations, and interactive reflection tools.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#check">
              Take Quick Self-Check
            </a>
            <a className="btn btn-ghost" href="#share">
              Share the Campaign
            </a>
          </div>
          <div className="hero-gallery" aria-label="Student life visuals">
            <img src={stockImages.studentDesk} alt="Student reviewing notes at a desk" />
            <img src={stockImages.studentClass} alt="Students in a classroom discussion" />
            <img src={stockImages.eveningStudy} alt="Student studying in the evening" />
          </div>
        </section>

        <section className="highlights" id="problem">
          <article className="highlight-card">
            <h2>The Problem</h2>
            <p>
              Many students run on too little sleep. Heavy homework schedules,
              late-night screen time, and early school start times create a
              cycle of exhaustion.
            </p>
          </article>
          <article className="highlight-card">
            <h2>Why It Gets Ignored</h2>
            <p>
              Sleep loss often feels normal in school culture, so warning signs
              are dismissed as stress or laziness rather than a health issue.
            </p>
          </article>
          <article className="highlight-card">
            <h2>Who Is Affected</h2>
            <p>
              Students feel it first, but parents and teachers also see the
              impact through mood shifts, lower focus, and reduced performance.
            </p>
          </article>
        </section>

        <section className="showcase" id="why">
          <div className="showcase-copy">
            <p className="showcase-label">Why Sleep Matters</p>
            <h2>Sleep supports memory, mood, and decision-making.</h2>
            <p>
              Better sleep improves learning, emotional regulation, and physical
              health. When sleep drops, grades, motivation, and mental wellness
              often drop too.
            </p>
          </div>
          <img
            className="showcase-image"
            src={stockImages.sleepRoutine}
            alt="Person sleeping peacefully in a dark bedroom"
          />
          <div className="showcase-grid">
            <article>
              <h3>Brain Performance</h3>
              <p>Deep sleep helps your brain store what you studied today.</p>
            </article>
            <article>
              <h3>Emotional Balance</h3>
              <p>Rested students manage stress and social pressure better.</p>
            </article>
            <article>
              <h3>Daily Energy</h3>
              <p>Consistent sleep makes mornings and classes less draining.</p>
            </article>
          </div>
        </section>

        <section className="interactive" id="check">
          <article className="panel">
            <h2>Checklist: Signs of Sleep Deprivation</h2>
            <p className="panel-copy">Select any symptoms you notice this week.</p>
            <ul className="checklist" aria-label="Sleep deprivation symptoms">
              {symptoms.map((symptom) => (
                <li key={symptom}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkedSymptoms.includes(symptom)}
                      onChange={() => toggleSymptom(symptom)}
                    />
                    <span>{symptom}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="feedback">{checklistMessage}</p>
          </article>

          <article className="panel">
            <h2>Quick Self-Assessment</h2>
            <p className="panel-copy">Choose one answer for each question.</p>
            <div className="quiz" role="group" aria-label="Sleep self assessment">
              {questions.map((question) => (
                <div className="quiz-item" key={question.id}>
                  <p>{question.prompt}</p>
                  <div className="quiz-options">
                    {Object.keys(scoring).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        className={
                          answers[question.id] === choice ? 'choice is-selected' : 'choice'
                        }
                        onClick={() => setAnswer(question.id, choice)}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="feedback">{assessmentMessage}</p>
          </article>
        </section>

        <section className="action" id="action">
          <h2>What You Can Do</h2>
          <div className="action-grid">
            <article>
              <h3>Set A Sleep Window</h3>
              <p>Pick a realistic bedtime and wake time, then repeat daily.</p>
            </article>
            <article>
              <h3>Build A Wind-Down Routine</h3>
              <p>Spend the last 30 minutes before bed away from bright screens.</p>
            </article>
            <article>
              <h3>Use School Support</h3>
              <p>Talk to teachers or counselors if workload patterns affect rest.</p>
            </article>
            <article>
              <h3>Track Small Changes</h3>
              <p>Notice mood, focus, and energy after one week of better sleep.</p>
            </article>
          </div>
        </section>

        <section className="distribution" id="share">
          <h2>How This Campaign Can Be Shared</h2>
          <img
            className="distribution-image"
            src={stockImages.studentClass}
            alt="Students using phones to access online resources"
          />
          <ul>
            <li>School platforms and classroom pages</li>
            <li>Social media posts for student communities</li>
            <li>QR codes in presentations, posters, and emails</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>Designed for interactive, self-paced learning about healthy sleep.</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  )
}

export default App
