
import { useEffect, useMemo, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'

const STORAGE_KEY = 'students'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  course: '',
  year: '1st Year',
}

const courses = [
  'Computer Science & Engineering (CSE)',
  'Electronics & Communication (ECE)',
  'Electrical & Electronics (EEE)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Information Technology (IT)',
  'Other',
]

// SAFE LOCAL STORAGE
function getStudents() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

/* HOME PAGE */

function Home({ students }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO YOUR CAMPUS</span>
          <h1>
            Your Campus.
            <br />
            Your Community.
            <br />
            <span>Your Future.</span>
          </h1>
          <p>
            Discover campus life, explore learning resources and stay
            connected with everything happening at StudentHub.
          </p>
          <Link to="/student-life" className="primary-btn">
            Explore Student Life →
          </Link>
        </div>

        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000"
          alt="Students enjoying university life"
        />
      </section>

      <section className="welcome-strip">
        <div>
          <span className="eyebrow">YOUR STUDENT SPACE</span>
          <h2>Everything you need, all in one place.</h2>
          <p>
            Find useful information, campus opportunities and student updates.
          </p>
        </div>

        <div className="home-stats">
          <div>
            <strong>{students.length}</strong>
            <span>Registered Students</span>
          </div>
          <div>
            <strong>4</strong>
            <span>Student Hub Sections</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <span className="eyebrow">EXPLORE STUDENTHUB</span>
          <h2>Discover what’s waiting for you</h2>
          <p>Explore different areas of your student community.</p>
        </div>

        <div className="feature-grid">
          <FeatureCard
            image="photo-1523050854058-8df90110c9f1"
            title="Student Life"
            text="Explore campus activities, clubs, events and student experiences."
            link="/student-life"
          />

          <FeatureCard
            image="photo-1507842217343-583bb7270b66"
            title="Resources"
            text="Discover library facilities, learning tools and useful study resources."
            link="/resources"
          />

          <FeatureCard
            image="photo-1495020689067-958852a7765e"
            title="Hub News"
            text="Stay updated with announcements, achievements and campus news."
            link="/news"
          />
        </div>
      </section>
    </main>
  )
}

/* FEATURE CARDS */

function FeatureCard({ image, title, text, link }) {
  const imageUrl =
    title === 'Student Life'
      ? 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=700'
      : `https://images.unsplash.com/${image}?w=700`

  return (
    <article className="feature-card">
      <img src={imageUrl} alt={title} />

      <div className="feature-card-content">
        <h3>{title}</h3>
        <p>{text}</p>
        <Link to={link}>Explore page →</Link>
      </div>
    </article>
  )
}

/* COMMON INFORMATION PAGE */

function InfoPage({
  label,
  title,
  description,
  image,
  imageAlt,
  sections,
}) {
  return (
    <main className="info-page">
      <section className="page-hero">
        <div>
          <span className="eyebrow">{label}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <img src={image} alt={imageAlt} />
      </section>

      <section className="section">
        <div className="section-title">
          <span className="eyebrow">EXPLORE MORE</span>
          <h2>Discover what StudentHub offers</h2>
        </div>

        <div className="info-grid">
          {sections.map((item) => {
            const content = (
              <>
                <div className="info-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>

                {item.to && (
                  <span className="resource-explore">
                    Explore More →
                  </span>
                )}
              </>
            )

            return item.to ? (
              <Link
                to={item.to}
                className="info-card resource-card-link"
                key={item.title}
              >
                {content}
              </Link>
            ) : (
              <article className="info-card" key={item.title}>
                {content}
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

/* STUDENT LIFE MAIN PAGE */

function StudentLife() {
  return (
    <InfoPage
      label="CAMPUS COMMUNITY"
      title="Make Every Campus Moment Count"
      description="College life is more than classrooms. Connect with friends, discover your interests and create memorable experiences."
      image="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1100"
      imageAlt="Students participating in campus activities"
      sections={[
        {
          icon: '🎭',
          title: 'Cultural Activities',
          text: 'Take part in cultural celebrations, talent shows and creative events.',
          to: '/student-life/cultural-activities',
        },
        {
          icon: '⚽',
          title: 'Sports & Fitness',
          text: 'Enjoy sports, fitness activities and friendly campus competitions.',
          to: '/student-life/sports-fitness',
        },
        {
          icon: '🤝',
          title: 'Student Clubs',
          text: 'Meet people with similar interests and become part of student clubs.',
          to: '/student-life/student-clubs',
        },
        {
          icon: '🎓',
          title: 'Campus Events',
          text: 'Discover workshops, seminars, celebrations and college events.',
          to: '/student-life/campus-events',
        },
      ]}
    />
  )
}

/* STUDENT LIFE DETAILS */

const studentLifeDetails = {
  'cultural-activities': {
    icon: '🎭',
    title: 'Cultural Activities',
    description: 'Explore cultural celebrations, performances and creative activities at StudentHub.',
    topics: [
      {
        title: 'Cultural Celebrations',
        text: 'Participate in festivals, traditional celebrations and special cultural programmes.',
      },
      {
        title: 'Talent Shows',
        text: 'Showcase your singing, dancing, acting and other creative talents.',
      },
      {
        title: 'Art & Creativity',
        text: 'Explore drawing, painting, photography and other creative activities.',
      },
      {
        title: 'College Fest',
        text: 'Enjoy fun activities, competitions and memorable college celebrations.',
      },
    ],
    tip: 'Participate confidently and use every opportunity to discover your talents.',
  },

  'sports-fitness': {
    icon: '⚽',
    title: 'Sports & Fitness',
    description: 'Stay active, build teamwork and maintain a healthy lifestyle through sports and fitness activities.',
    topics: [
      {
        title: 'Outdoor Sports',
        text: 'Participate in cricket, football, volleyball and other outdoor games.',
      },
      {
        title: 'Indoor Games',
        text: 'Enjoy chess, badminton, table tennis and other indoor competitions.',
      },
      {
        title: 'Fitness Activities',
        text: 'Improve your fitness through exercise, yoga and physical activities.',
      },
      {
        title: 'Sports Competitions',
        text: 'Take part in friendly matches, tournaments and inter-college competitions.',
      },
    ],
    tip: 'Stay active, practise regularly and always encourage teamwork.',
  },

  'student-clubs': {
    icon: '🤝',
    title: 'Student Clubs',
    description: 'Connect with students who share your interests and develop new skills through club activities.',
    topics: [
      {
        title: 'Technical Clubs',
        text: 'Explore coding, robotics, technology and project-based activities.',
      },
      {
        title: 'Literary Clubs',
        text: 'Improve communication through debates, writing and public speaking.',
      },
      {
        title: 'Creative Clubs',
        text: 'Discover photography, arts, music and other creative interests.',
      },
      {
        title: 'Community Clubs',
        text: 'Participate in volunteering, social awareness and community service.',
      },
    ],
    tip: 'Join activities that interest you and learn something new from others.',
  },

  'campus-events': {
    icon: '🎓',
    title: 'Campus Events',
    description: 'Stay involved in college programmes that help you learn, connect and make unforgettable memories.',
    topics: [
      {
        title: 'Workshops',
        text: 'Learn practical skills through interactive workshops and hands-on sessions.',
      },
      {
        title: 'Seminars & Guest Lectures',
        text: 'Gain knowledge and insights from experts, teachers and guest speakers.',
      },
      {
        title: 'College Celebrations',
        text: 'Enjoy annual days, freshers events, farewell programmes and celebrations.',
      },
      {
        title: 'Technical Events',
        text: 'Participate in hackathons, project expos, quizzes and technical competitions.',
      },
    ],
    tip: 'Keep checking campus updates so you do not miss interesting events.',
  },
}

function StudentLifeDetail() {
  const { category } = useParams()
  const activity = studentLifeDetails[category]

  if (!activity) {
    return (
      <main className="section">
        <h2>Student Life category not found</h2>
        <Link to="/student-life" className="primary-btn">
          Back to Student Life
        </Link>
      </main>
    )
  }

  return (
    <main className="resource-detail-page">
      <Link to="/student-life" className="back-link">
        ← Back to Student Life
      </Link>

      <section className="resource-detail-heading">
        <span className="eyebrow">STUDENT LIFE</span>
        <div className="resource-detail-icon">{activity.icon}</div>
        <h1>{activity.title}</h1>
        <p>{activity.description}</p>
      </section>

      <section className="resource-detail-section">
        <div className="section-title">
          <span className="eyebrow">EXPLORE MORE</span>
          <h2>What You Can Find Here</h2>
          <p>Explore activities and opportunities in this category.</p>
        </div>

        <div className="resource-topic-grid">
          {activity.topics.map((topic) => (
            <article className="resource-topic-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="resource-bottom-tip">
        💡 Tip: {activity.tip}
      </div>
    </main>
  )
}

/* RESOURCES MAIN PAGE */

function Resources() {
  return (
    <InfoPage
      label="LEARNING CORNER"
      title="Resources to Help You Grow"
      description="Explore useful learning spaces and tools that can support your academic journey and help you build new skills."
      image="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1100"
      imageAlt="University library"
      sections={[
        {
          icon: '📚',
          title: 'Digital Library',
          text: 'Explore e-books, PDF books, programming books, research papers and online libraries.',
          to: '/resources/digital-library',
        },
        {
          icon: '💻',
          title: 'Online Learning',
          text: 'Learn new skills through free courses, video lectures, coding tutorials and certificates.',
          to: '/resources/online-learning',
        },
        {
          icon: '📝',
          title: 'Study Support',
          text: 'Prepare for exams with subject notes, previous question papers and practice exercises.',
          to: '/resources/study-support',
        },
        {
          icon: '🚀',
          title: 'Career Development',
          text: 'Explore internships, job opportunities, resume building and interview preparation.',
          to: '/resources/career-development',
        },
      ]}
    />
  )
}

/* RESOURCE DETAILS */

const resourceDetails = {
  'digital-library': {
    icon: '📚',
    title: 'Digital Library',
    description: 'Your online space for books, research and knowledge.',
    topics: [
      { title: 'E-Books and PDF Books', text: 'Read digital books, textbooks and study materials from different subjects.' },
      { title: 'Programming Books', text: 'Explore learning materials for C, C++, Java, Python, HTML, CSS and JavaScript.' },
      { title: 'Research Papers and Journals', text: 'Find academic articles, technical papers and research publications.' },
      { title: 'Online Reading', text: 'Improve your knowledge through free digital reading platforms.' },
    ],
    links: [
      { name: 'National Digital Library', url: 'https://ndl.iitkgp.ac.in/', detail: 'Digital books and educational materials' },
      { name: 'Google Scholar', url: 'https://scholar.google.com/', detail: 'Research papers and academic articles' },
      { name: 'Project Gutenberg', url: 'https://www.gutenberg.org/', detail: 'Free online books' },
      { name: 'Internet Archive', url: 'https://archive.org/', detail: 'Books and digital collections' },
    ],
  },

  'online-learning': {
    icon: '💻',
    title: 'Online Learning',
    description: 'Learn new technologies and develop useful skills at your own pace.',
    topics: [
      { title: 'Free Online Courses', text: 'Learn computer science, engineering, communication and other subjects.' },
      { title: 'Coding Tutorials', text: 'Practise programming languages such as C, Java, Python and JavaScript.' },
      { title: 'Video Lectures', text: 'Understand difficult concepts through online lessons and demonstrations.' },
      { title: 'Certificates', text: 'Explore courses that offer certificates after successful completion.' },
    ],
    links: [
      { name: 'SWAYAM', url: 'https://swayam.gov.in/', detail: 'Online courses by Indian institutions' },
      { name: 'NPTEL', url: 'https://nptel.ac.in/', detail: 'Engineering and technology courses' },
      { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/', detail: 'Free coding lessons and projects' },
      { name: 'W3Schools', url: 'https://www.w3schools.com/', detail: 'Learn web development' },
    ],
  },

  'study-support': {
    icon: '📝',
    title: 'Study Support',
    description: 'Make your exam preparation easier with notes, practice and useful guidance.',
    topics: [
      { title: 'Subject-wise Notes', text: 'Organise important concepts and revision notes for your subjects.' },
      { title: 'Previous Question Papers', text: 'Practise previous exam questions to understand question patterns.' },
      { title: 'Practice Questions', text: 'Test your knowledge with quizzes, coding exercises and problems.' },
      { title: 'Exam Preparation Tips', text: 'Create a timetable, revise regularly and practise important questions.' },
    ],
    links: [
      { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/', detail: 'Programming and computer science learning' },
      { name: 'TutorialsPoint', url: 'https://www.tutorialspoint.com/', detail: 'Technical tutorials and examples' },
      { name: 'W3Schools Exercises', url: 'https://www.w3schools.com/exercises/', detail: 'Practise web development skills' },
      { name: 'GeeksforGeeks Practice', url: 'https://www.geeksforgeeks.org/explore/', detail: 'Coding practice and problems' },
    ],
  },

  'career-development': {
    icon: '🚀',
    title: 'Career Development',
    description: 'Build your professional skills and prepare for internships and placements.',
    topics: [
      { title: 'Internship Opportunities', text: 'Explore internships to gain practical knowledge and industry experience.' },
      { title: 'Job Opportunities', text: 'Discover entry-level jobs and opportunities for fresh graduates.' },
      { title: 'Resume Preparation', text: 'Create a clear resume highlighting your education, projects and skills.' },
      { title: 'Interview Preparation', text: 'Practise technical questions, HR questions and communication skills.' },
    ],
    links: [
      { name: 'Internshala', url: 'https://internshala.com/', detail: 'Internships and training opportunities' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/', detail: 'Professional jobs and opportunities' },
      { name: 'Naukri', url: 'https://www.naukri.com/', detail: 'Job search and placement opportunities' },
      { name: 'Canva Resume Builder', url: 'https://www.canva.com/resumes/', detail: 'Create a professional resume' },
    ],
  },
}

function ResourceDetail() {
  const { category } = useParams()
  const resource = resourceDetails[category]

  if (!resource) {
    return (
      <main className="section">
        <h2>Resource not found</h2>
        <Link to="/resources" className="primary-btn">
          Back to Resources
        </Link>
      </main>
    )
  }

  return (
    <main className="resource-detail-page">
      <Link to="/resources" className="back-link">
        ← Back to Resources
      </Link>

      <section className="resource-detail-heading">
        <span className="eyebrow">STUDENT LEARNING RESOURCES</span>
        <div className="resource-detail-icon">{resource.icon}</div>
        <h1>{resource.title}</h1>
        <p>{resource.description}</p>
      </section>

      <section className="resource-detail-section">
        <div className="section-title">
          <span className="eyebrow">LEARN AND EXPLORE</span>
          <h2>What You Can Find Here</h2>
        </div>

        <div className="resource-topic-grid">
          {resource.topics.map((topic) => (
            <article className="resource-topic-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="resource-detail-section">
        <div className="section-title">
          <span className="eyebrow">USEFUL WEBSITES</span>
          <h2>Explore Learning Platforms</h2>
          <p>Visit these websites to learn and improve your skills.</p>
        </div>

        <div className="resource-website-list">
          {resource.links.map((link) => (
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="resource-website"
              key={link.name}
            >
              <div>
                <h3>{link.name}</h3>
                <p>{link.detail}</p>
              </div>
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>

      <div className="resource-bottom-tip">
        💡 Tip: Learn regularly, practise what you study and keep track of
        your progress.
      </div>
    </main>
  )
}

/* HUB NEWS */

function HubNews() {
  return (
    <InfoPage
      label="LATEST UPDATES"
      title="What's Happening at StudentHub?"
      description="Stay connected with campus announcements, upcoming activities, student achievements and important updates."
      image="https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1100"
      imageAlt="News and announcements"
      sections={[
        {
          icon: '📢',
          title: 'Announcements',
          text: 'Find important academic notices and student announcements.',
          to: '/news/announcements',
        },
        {
          icon: '📅',
          title: 'Upcoming Events',
          text: 'Keep track of upcoming campus activities and student programmes.',
          to: '/news/upcoming-events',
        },
        {
          icon: '🏆',
          title: 'Student Achievements',
          text: 'Celebrate student accomplishments, projects and successes.',
          to: '/news/student-achievements',
        },
        {
          icon: '🌟',
          title: 'Campus Highlights',
          text: 'Read about interesting activities and memorable campus moments.',
          to: '/news/campus-highlights',
        },
      ]}
    />
  )
}

/* HUB NEWS DETAILS */

const newsDetails = {
  announcements: {
    icon: '📢',
    title: 'Announcements',
    description: 'Stay informed about important academic notices and college announcements.',
    topics: [
      { title: 'Academic Notices', text: 'Get updates about classes, academic schedules and important college instructions.' },
      { title: 'Examination Updates', text: 'Find information about examination schedules, results and academic assessments.' },
      { title: 'Holiday Notifications', text: 'Stay updated about college holidays and changes in the academic calendar.' },
      { title: 'General Notices', text: 'Read important messages and notifications shared by the college.' },
    ],
    tip: 'Check this section regularly so you do not miss important college announcements.',
  },

  'upcoming-events': {
    icon: '📅',
    title: 'Upcoming Events',
    description: 'Explore educational, cultural and technical events happening on campus.',
    topics: [
      { title: 'Workshops', text: 'Participate in practical workshops to develop technical and professional skills.' },
      { title: 'Seminars and Guest Lectures', text: 'Attend seminars and guest lectures to learn from experienced speakers.' },
      { title: 'Cultural Programmes', text: 'Take part in cultural activities, celebrations and student programmes.' },
      { title: 'Technical Events', text: 'Explore coding competitions, project exhibitions and technical activities.' },
    ],
    tip: 'Participate in campus events to learn new skills and gain experience.',
  },

  'student-achievements': {
    icon: '🏆',
    title: 'Student Achievements',
    description: 'Celebrate the hard work, creativity and success of StudentHub students.',
    topics: [
      { title: 'Academic Excellence', text: 'Recognize students who perform well in academics and examinations.' },
      { title: 'Project Achievements', text: 'Showcase innovative projects and creative ideas developed by students.' },
      { title: 'Competition Winners', text: 'Highlight students who participate and succeed in different competitions.' },
      { title: 'Certifications and Skills', text: 'Celebrate students who complete certifications and develop new skills.' },
    ],
    tip: 'Every achievement is a step towards building a successful future.',
  },

  'campus-highlights': {
    icon: '🌟',
    title: 'Campus Highlights',
    description: 'Discover memorable moments, activities and experiences from campus life.',
    topics: [
      { title: 'College Celebrations', text: 'Explore celebrations, festivals and special occasions at college.' },
      { title: 'Student Activities', text: 'Discover extracurricular activities and student participation.' },
      { title: 'Campus Moments', text: 'Enjoy memorable experiences and interesting moments from campus life.' },
      { title: 'Department Highlights', text: 'Explore activities, programmes and achievements from different departments.' },
    ],
    tip: 'Campus life is about learning, participating and creating memories together.',
  },
}

function NewsDetail() {
  const { category } = useParams()
  const news = newsDetails[category]

  if (!news) {
    return (
      <main className="section">
        <h2>News category not found</h2>
        <Link to="/news" className="primary-btn">
          Back to Hub News
        </Link>
      </main>
    )
  }

  return (
    <main className="resource-detail-page">
      <Link to="/news" className="back-link">
        ← Back to Hub News
      </Link>

      <section className="resource-detail-heading">
        <span className="eyebrow">STUDENTHUB NEWS</span>
        <div className="resource-detail-icon">{news.icon}</div>
        <h1>{news.title}</h1>
        <p>{news.description}</p>
      </section>

      <section className="resource-detail-section">
        <div className="section-title">
          <span className="eyebrow">EXPLORE MORE</span>
          <h2>What You Can Find Here</h2>
          <p>Explore useful information and updates in this category.</p>
        </div>

        <div className="resource-topic-grid">
          {news.topics.map((topic) => (
            <article className="resource-topic-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="resource-bottom-tip">
        💡 Tip: {news.tip}
      </div>
    </main>
  )
}

/* STUDENT DIRECTORY */

function StudentDirectory({ students }) {
  const [search, setSearch] = useState('')

  const filtered = students.filter((student) =>
    `${student.name || ''} ${student.email || ''} ${String(student.id ?? '')}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main className="section directory-page">
      <div className="section-title">
        <span className="eyebrow">STUDENT COMMUNITY</span>
        <h1>Student Directory</h1>
        <p>Find registered students in the StudentHub community.</p>
      </div>

      <input
        className="search-input"
        placeholder="Search students by name, email or ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="directory-grid">
        {filtered.map((student, index) => (
          <article className="directory-card" key={student.id ?? index}>
            <div className="student-avatar">
              {student.name?.charAt(0).toUpperCase()}
            </div>
            <h3>{student.name}</h3>
            <p>{student.id}</p>
            <p>{student.course || 'Course not specified'}</p>
            <p>{student.email}</p>
          </article>
        ))}

        {filtered.length === 0 && <p>No students found.</p>}
      </div>
    </main>
  )
}

/* ADMIN DASHBOARD */

function AdminDashboard() {
  const [students, setStudents] = useState(getStudents)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  const activeCount = students.filter(
    (s) => s.status !== 'Inactive'
  ).length

  const inactiveCount = students.length - activeCount

  const filteredStudents = useMemo(
    () =>
      students.filter((student) => {
        const matchesSearch =
          `${student.name || ''} ${student.email || ''} ${String(student.id ?? '')}`
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesFilter =
          filter === 'All' || (student.status || 'Active') === filter

        return matchesSearch && matchesFilter
      }),
    [students, search, filter]
  )

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.course) {
      alert('Please fill all required fields.')
      return
    }

    const duplicate = students.some(
      (s) =>
        String(s.email || '').toLowerCase() === form.email.toLowerCase() &&
        String(s.id ?? '') !== String(editingId ?? '')
    )

    if (duplicate) {
      alert('This email address is already registered.')
      return
    }

    if (editingId !== null) {
      setStudents(
        students.map((s) =>
          String(s.id ?? '') === String(editingId)
            ? { ...s, ...form }
            : s
        )
      )
      setEditingId(null)
    } else {
      // FIXED: Safely handles IDs that are numbers or strings.
      const nextNumber =
        students.reduce((max, s) => {
          const idNumber = String(s?.id ?? '').match(/\d+$/)
          return Math.max(max, idNumber ? Number(idNumber[0]) : 0)
        }, 0) + 1

      const newStudent = {
        ...form,
        id: `STU-${String(nextNumber).padStart(4, '0')}`,
        status: 'Active',
      }

      setStudents([...students, newStudent])
    }

    setForm(emptyForm)
  }

  function editStudent(student) {
    setForm({
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      course: student.course || '',
      year: student.year || '1st Year',
    })

    setEditingId(student.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function deleteStudent(id) {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(
        students.filter((s) => String(s.id ?? '') !== String(id))
      )

      if (String(editingId ?? '') === String(id)) {
        setEditingId(null)
        setForm(emptyForm)
      }
    }
  }

  function toggleStatus(id) {
    setStudents(
      students.map((s) =>
        String(s.id ?? '') === String(id)
          ? {
              ...s,
              status: s.status === 'Inactive' ? 'Active' : 'Inactive',
            }
          : s
      )
    )
  }

  function exportCSV() {
    const rows = [
      ['Student ID', 'Name', 'Email', 'Phone', 'Course', 'Year', 'Status'],
      ...filteredStudents.map((s) => [
        s.id,
        s.name,
        s.email,
        s.phone,
        s.course,
        s.year,
        s.status || 'Active',
      ]),
    ]

    const csv = rows
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value || '').replaceAll('"', '""')}"`
          )
          .join(',')
      )
      .join('\n')

    const url = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv' })
    )

    const link = document.createElement('a')
    link.href = url
    link.download = 'student-directory.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <main className="admin-page">
      <section className="admin-heading">
        <span className="eyebrow">ADMINISTRATION</span>
        <h1>Student Management</h1>
        <p>Manage student records from one simple workspace.</p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span>All Records</span>
          <strong>{students.length}</strong>
          <small>Total students</small>
        </div>

        <div className="stat-card">
          <span>Active Students</span>
          <strong>{activeCount}</strong>
          <small>Currently active</small>
        </div>

        <div className="stat-card">
          <span>Inactive Students</span>
          <strong>{inactiveCount}</strong>
          <small>Currently inactive</small>
        </div>
      </section>

      <section className="admin-card">
        <div className="section-title left">
          <span className="eyebrow">STUDENT DETAILS</span>
          <h2>{editingId !== null ? 'Edit Student' : 'Add New Student'}</h2>
          <p>Enter student information below.</p>
        </div>

        <form className="student-form" onSubmit={handleSubmit}>
          <label>
            Student Name *
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </label>

          <label>
            Email Address *
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              required
            />
          </label>

          <label>
            Phone Number
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </label>

          <label>
            Course *
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course}>{course}</option>
              ))}
            </select>
          </label>

          <label>
            Academic Year *
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
            >
              {['1st Year', '2nd Year', '3rd Year', '4th Year'].map(
                (year) => (
                  <option key={year}>{year}</option>
                )
              )}
            </select>
          </label>

          <div className="form-actions">
            <button className="primary-btn" type="submit">
              {editingId !== null ? 'Save Changes' : '+ Add Student'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyForm)
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-card">
        <div className="directory-toolbar">
          <div className="section-title left">
            <span className="eyebrow">DATABASE MANAGEMENT</span>
            <h2>Student Directory</h2>
            <p>Search, filter and manage your student records.</p>
          </div>

          <button className="secondary-btn" onClick={exportCSV}>
            ↓ Export CSV
          </button>
        </div>

        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search name, email or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Students</option>
            <option value="Active">Active Only</option>
            <option value="Inactive">Inactive Only</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>COURSE / YEAR</th>
                <th>EMAIL</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id ?? index}>
                  <td>
                    <strong>{student.name}</strong>
                    <small>{student.phone || 'No phone number'}</small>
                  </td>

                  <td>{student.id}</td>

                  <td>
                    {student.course}
                    <small>{student.year}</small>
                  </td>

                  <td>{student.email}</td>

                  <td>
                    <span
                      className={`status ${
                        student.status === 'Inactive' ? 'inactive' : ''
                      }`}
                    >
                      {student.status || 'Active'}
                    </span>
                  </td>

                  <td className="actions">
                    <button
                      type="button"
                      title="Edit student"
                      onClick={() => editStudent(student)}
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      title="Change status"
                      onClick={() => toggleStatus(student.id)}
                    >
                      ⇄
                    </button>

                    <button
                      type="button"
                      title="Delete student"
                      onClick={() => deleteStudent(student.id)}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="record-count">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </section>
    </main>
  )
}

/* FOOTER */

function Footer() {
  return (
    <footer className="footer">
      <strong>StudentHub</strong>
      <span>Learn · Connect · Grow</span>
      <small>© 2026 StudentHub. All rights reserved.</small>
    </footer>
  )
}

/* ROUTES */

function AppContent() {
  const [students, setStudents] = useState(getStudents)

  useEffect(() => {
    const update = () => setStudents(getStudents())

    window.addEventListener('storage', update)

    return () => window.removeEventListener('storage', update)
  }, [])

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home students={students} />} />

        <Route path="/student-life" element={<StudentLife />} />
        <Route
          path="/student-life/:category"
          element={<StudentLifeDetail />}
        />

        <Route path="/resources" element={<Resources />} />
        <Route
          path="/resources/:category"
          element={<ResourceDetail />}
        />

        <Route path="/news" element={<HubNews />} />
        <Route path="/news/:category" element={<NewsDetail />} />

        <Route
          path="/directory"
          element={<StudentDirectory students={getStudents()} />}
        />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="*" element={<Home students={students} />} />
      </Routes>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
