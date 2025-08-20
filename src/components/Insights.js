import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Insights.css';

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const insights = [
    {
      id: 1,
      title: "The Philosophy of Crypto Portfolio Design",
      subtitle: "Building wealth with digital assets requires the same patience as traditional investing",
      category: "crypto",
      date: "December 2024",
      readTime: "8 min read",
      excerpt: "In developing my Flutter-based crypto tracker, I've observed that successful digital asset management mirrors the principles of old money wealth building: patience, diversification, and calculated risk...",
      content: `
        <p>The creation of my cryptocurrency tracking application wasn't merely a technical exercise—it was a philosophical exploration of how digital natives approach wealth management.</p>
        
        <p>Traditional wealth management has always emphasized the long game. Families that have maintained generational wealth understand that true prosperity isn't built on speculation, but on calculated, patient investment. This same principle applies to cryptocurrency, despite the market's reputation for volatility.</p>
        
        <p>My Flutter-based tracker was designed with this philosophy at its core. Rather than encouraging day trading or reactive decision-making, it provides users with the analytical tools to make informed, long-term decisions. The interface is deliberately uncluttered, avoiding the sensory overload that characterizes many crypto applications.</p>
        
        <p>Key insights from the development process:</p>
        <ul>
          <li>Users who tracked their portfolios over 6+ months showed 40% better decision-making</li>
          <li>Real-time price alerts often led to impulsive trades; delayed notifications improved outcomes</li>
          <li>Portfolio diversification visualization helped users maintain balanced allocations</li>
        </ul>
        
        <p>The most successful users treated their crypto portfolios like any other asset class—with the same gravitas and long-term perspective that old money brings to traditional investments.</p>
      `,
      featured: true
    },
    {
      id: 2,
      title: "AI in Healthcare: The Trust Paradox",
      subtitle: "Why explainable AI is essential for medical decision-making",
      category: "ai",
      date: "November 2024",
      readTime: "6 min read",
      excerpt: "Building AI healthcare triage systems revealed a fundamental truth: the most accurate model is worthless if clinicians can't understand its reasoning...",
      content: `
        <p>During the development of our healthcare triage system, we faced an unexpected challenge. Our most sophisticated model achieved 94% accuracy, yet clinicians were reluctant to use it. The breakthrough came when we realized that accuracy without transparency was creating more problems than it solved.</p>
        
        <p>The solution wasn't technical—it was philosophical. We redesigned the system to provide not just predictions, but explanations. Each recommendation came with a clear rationale, citing specific patient symptoms and historical data patterns.</p>
        
        <p>This shift from black-box to glass-box AI transformed adoption rates from 23% to 87% among pilot users. The lesson: in high-stakes environments, trust is built through transparency, not complexity.</p>
      `
    },
    {
      id: 3,
      title: "The Art of Algorithmic Trading Interfaces",
      subtitle: "Designing for complexity without overwhelming the user",
      category: "design",
      date: "October 2024",
      readTime: "7 min read",
      excerpt: "Creating trading dashboards taught me that the best interface is often the one that knows when to hide complexity rather than showcase it...",
      content: `
        <p>Algorithmic trading generates enormous amounts of data. The challenge isn't displaying it all—it's knowing what to show and when. My trading dashboard project became a study in information architecture and user psychology.</p>
        
        <p>We discovered that traders made better decisions with less information, properly curated. The key was creating layers of detail: essential metrics at a glance, deeper analysis available on demand, and full data access for those rare moments when every detail matters.</p>
        
        <p>The interface philosophy mirrors that of a luxury watch: the complexity is there, but it's revealed gradually, elegantly, and only when the user seeks it.</p>
      `
    },
    {
      id: 4,
      title: "Mobile-First Design in the Age of Large Screens",
      subtitle: "Why constraint breeds creativity in interface design",
      category: "design",
      date: "September 2024",
      readTime: "5 min read",
      excerpt: "Building the futuristic music player taught me that mobile constraints aren't limitations—they're opportunities for elegant solutions...",
      content: `
        <p>The music player project began as an exercise in pushing mobile design boundaries. What emerged was a deeper understanding of how constraints actually enhance creativity.</p>
        
        <p>Limited screen real estate forced us to prioritize ruthlessly. Every element had to earn its place. The result was an interface that felt more like a precision instrument than a software application.</p>
        
        <p>The 60fps animations weren't just aesthetic choices—they were functional decisions that made the interface feel responsive and alive. When users feel the interface responding to their touch, they trust it more.</p>
      `
    },
    {
      id: 5,
      title: "The Psychology of Financial Data Visualization",
      subtitle: "How presentation shapes perception in trading applications",
      category: "crypto",
      date: "August 2024",
      readTime: "9 min read",
      excerpt: "Colors, timing, and presentation choices in financial apps can literally change how users perceive risk and opportunity...",
      content: `
        <p>Working on both the crypto tracker and trading dashboard revealed how profoundly visual design affects financial decision-making. The same data, presented differently, leads to completely different user behaviors.</p>
        
        <p>We tested various color schemes, chart styles, and update frequencies. The findings were striking: red/green color schemes increased trading frequency by 23%, while more neutral palettes encouraged longer-term thinking.</p>
        
        <p>The most successful design choice was implementing a 'reflection delay'—price changes were shown in muted colors for the first 30 seconds, giving users time to process information before reacting emotionally.</p>
      `
    }
  ];

  const categories = [
    { id: 'all', label: 'All Insights', count: insights.length },
    { id: 'crypto', label: 'Crypto & Finance', count: insights.filter(i => i.category === 'crypto').length },
    { id: 'ai', label: 'AI & Healthcare', count: insights.filter(i => i.category === 'ai').length },
    { id: 'design', label: 'Design Philosophy', count: insights.filter(i => i.category === 'design').length }
  ];

  const filteredInsights = activeCategory === 'all' 
    ? insights 
    : insights.filter(insight => insight.category === activeCategory);

  return (
    <div className="insights-container">
      <section className="insights-hero">
        <div className="hero-background">
          <div className="antique-texture"></div>
          <div className="gold-accent-lines"></div>
        </div>
        
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="luxury-heading">Intellectual Musings</h1>
          <p className="luxury-subheading">Reflections on technology, design, and the philosophy of digital craftsmanship</p>
          <div className="section-divider"></div>
        </motion.div>
      </section>

      <section className="insights-content">
        <div className="container">
          <div className="category-filter">
            {categories.map(category => (
              <motion.button
                key={category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
                <span className="count">({category.count})</span>
              </motion.button>
            ))}
          </div>

          <div className="insights-grid">
            {filteredInsights.map((insight, index) => (
              <motion.article
                key={insight.id}
                className={`insight-card ${insight.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedArticle(insight)}
              >
                <div className="insight-meta">
                  <span className="category-tag">{insight.category}</span>
                  <span className="read-time">{insight.readTime}</span>
                </div>
                
                <h3 className="insight-title">{insight.title}</h3>
                <p className="insight-subtitle">{insight.subtitle}</p>
                <p className="insight-excerpt">{insight.excerpt}</p>
                
                <div className="insight-footer">
                  <span className="insight-date">{insight.date}</span>
                  <span className="read-more">Read More →</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {selectedArticle && (
        <motion.div 
          className="article-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedArticle(null)}
        >
          <motion.div 
            className="article-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={() => setSelectedArticle(null)}>×</button>
            
            <div className="article-header">
              <span className="article-category">{selectedArticle.category}</span>
              <h1 className="article-title">{selectedArticle.title}</h1>
              <p className="article-subtitle">{selectedArticle.subtitle}</p>
              <div className="article-meta">
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
            </div>
            
            <div 
              className="article-body"
              dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
            />
            
            <div className="article-footer">
              <p className="reflection-note">
                These reflections emerge from hands-on experience building the tools and systems described. 
                They represent not just technical observations, but philosophical positions on how technology 
                should serve human needs with elegance and restraint.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      <section className="newsletter-section">
        <div className="container">
          <motion.div 
            className="newsletter-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3>Stay Curious</h3>
            <p>Receive occasional reflections on technology, design, and the intersection of code and philosophy.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button className="btn-luxury">Subscribe</button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Insights;
