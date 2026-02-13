import './Achievements.css'

interface Achievement {
  id: number
  icon: string
  title: string
  description: string
}

const achievementsData: Achievement[] = [
  {
    id: 1,
    icon: '🏆',
    title: 'LeetCode Expert',
    description: 'Solved 400+ problems with max rating of 1650. Consistent problem solver focusing on DSA optimization.'
  },
  {
    id: 2,
    icon: '⚡',
    title: 'Competitive Programmer',
    description: 'Attended 20+ LeetCode contests, demonstrating strong algorithmic problem-solving skills.'
  },
  {
    id: 3,
    icon: '🎓',
    title: 'JEE Mains',
    description: 'Secured 96 percentile in JEE Mains, showcasing strong analytical and mathematical abilities.'
  },
  {
    id: 4,
    icon: '🎯',
    title: 'NIT Graduate',
    description: "Bachelor's Degree from National Institute of Technology, Rourkela (2020-2024)."
  }
]

const Achievements = () => {
  return (
    <section className="section reveal" id="achievements">
      <div className="section-header">
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">// Milestones & recognitions</p>
      </div>

      <div className="achievement-grid">
        {achievementsData.map((achievement) => (
          <div key={achievement.id} className="achievement-card">
            <div className="achievement-icon">{achievement.icon}</div>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Achievements
