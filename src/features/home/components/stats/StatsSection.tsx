import './StatsSection.css';

export const StatsSection = () => {
  const stats = [
    { value: '500+', label: 'Happy Customers' },
    { value: '20+', label: 'Verified Operators' },
    { value: '500+', label: 'Average Rating', icon: '⭐' },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <div className="stat-value">
              {stat.icon && <span className="stat-icon">{stat.icon}</span>}
              {stat.value}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
