import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Analyzer } from './components/Analyzer';
import { Quiz } from './components/Quiz';
import { Education } from './components/Education';
import type { ScanResult } from './utils/securityEngine';

interface RecentScan {
  id: string;
  title: string;
  score: number;
  level: 'Safe' | 'Suspicious' | 'Dangerous';
  timestamp: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Pre-seed some interesting mock history scans for high-quality dashboard presentation
  const [recentScans, setRecentScans] = useState<RecentScan[]>([
    {
      id: '1',
      title: 'Suspicious Paypal Alert',
      score: 30,
      level: 'Dangerous',
      timestamp: '2026-06-18 10:20'
    },
    {
      id: '2',
      title: 'Mandatory HR Benefits Update',
      score: 55,
      level: 'Suspicious',
      timestamp: '2026-06-18 09:45'
    },
    {
      id: '3',
      title: 'Legitimate Calendar Invite',
      score: 95,
      level: 'Safe',
      timestamp: '2026-06-18 08:30'
    }
  ]);

  // Handle addition of a new scan result
  const handleScanComplete = (title: string, result: ScanResult) => {
    const newScan: RecentScan = {
      id: Date.now().toString(),
      title,
      score: result.score,
      level: result.level,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setRecentScans(prev => [newScan, ...prev]);
  };

  // Handle quiz accuracy updating stats (simulated here)
  const handleQuizFinished = (score: number) => {
    console.log(`Quiz completed with score: ${score}`);
  };

  // Compute stats dynamically
  const totalScans = recentScans.length;
  const threatsDetected = recentScans.filter(s => s.level !== 'Safe').length;
  const avgScore = totalScans > 0 
    ? recentScans.reduce((acc, curr) => acc + curr.score, 0) / totalScans 
    : 100;

  const stats = {
    totalScans,
    threatsDetected,
    avgScore
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            stats={stats} 
            recentScans={recentScans} 
            onNavigate={(tab) => setActiveTab(tab)} 
          />
        );
      case 'analyzer':
        return (
          <Analyzer onScanComplete={handleScanComplete} />
        );
      case 'quiz':
        return (
          <Quiz onQuizFinished={handleQuizFinished} />
        );
      case 'education':
        return (
          <Education />
        );
      default:
        return <Dashboard stats={stats} recentScans={recentScans} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <a href="#" className="logo-section" onClick={(e) => { e.preventDefault(); setActiveTab('dashboard'); }}>
            <div className="logo-icon">DP</div>
            <div className="logo-text">DPhish</div>
            <div className="logo-badge">Security</div>
          </a>

          <nav className="main-nav">
            <button 
              className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-btn ${activeTab === 'analyzer' ? 'active' : ''}`}
              onClick={() => setActiveTab('analyzer')}
            >
              Threat Analyzer
            </button>
            <button 
              className={`nav-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              Phishing Quiz
            </button>
            <button 
              className={`nav-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
          </nav>
        </div>
      </header>

      {/* Main Panel Content */}
      <main className="app-main">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <span>&copy; 2026 DPhish Cyber Threat Labs. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Engine: v1.2.0-Heuristics</span>
            <span style={{ color: 'var(--color-safe)' }}>● Secure Connection</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
