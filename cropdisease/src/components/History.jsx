import React, { useState, useEffect } from 'react';
import './History.css';

const History = () => {
  // Sample history data - in real app, this would come from a database
  const [historyData, setHistoryData] = useState([
    {
      id: 1,
      date: '2026-01-28',
      time: '10:30 AM',
      crop: 'Tomato',
      activity: 'Disease Detection',
      disease: 'Early Blight',
      severity: 'Medium',
      status: 'Treated',
      treatment: 'Applied fungicide (Mancozeb)',
      image: '🍅'
    },
    {
      id: 2,
      date: '2026-01-27',
      time: '3:15 PM',
      crop: 'Rice',
      activity: 'Disease Detection',
      disease: 'Leaf Blast',
      severity: 'High',
      status: 'In Progress',
      treatment: 'Treatment scheduled',
      image: '🌾'
    },
    {
      id: 3,
      date: '2026-01-26',
      time: '8:00 AM',
      crop: 'Wheat',
      activity: 'Health Check',
      disease: 'Healthy',
      severity: 'None',
      status: 'Completed',
      treatment: 'No action needed',
      image: '🌾'
    },
    {
      id: 4,
      date: '2026-01-25',
      time: '11:45 AM',
      crop: 'Potato',
      activity: 'Disease Detection',
      disease: 'Late Blight',
      severity: 'High',
      status: 'Treated',
      treatment: 'Copper-based fungicide applied',
      image: '🥔'
    },
    {
      id: 5,
      date: '2026-01-24',
      time: '2:20 PM',
      crop: 'Cotton',
      activity: 'Pest Detection',
      disease: 'Bollworm Infestation',
      severity: 'Medium',
      status: 'Treated',
      treatment: 'Insecticide spray completed',
      image: '🫘'
    },
    {
      id: 6,
      date: '2026-01-23',
      time: '9:00 AM',
      crop: 'Corn',
      activity: 'Health Check',
      disease: 'Healthy',
      severity: 'None',
      status: 'Completed',
      treatment: 'No action needed',
      image: '🌽'
    }
  ]);

  const [filter, setFilter] = useState('all'); // all, diseased, healthy, treated
  const [searchTerm, setSearchTerm] = useState('');

  // Filter history based on selected filter and search term
  const filteredHistory = historyData.filter(item => {
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'diseased' && item.disease !== 'Healthy') ||
      (filter === 'healthy' && item.disease === 'Healthy') ||
      (filter === 'treated' && item.status === 'Treated');
    
    const matchesSearch = 
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.disease.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Get statistics
  const getStatistics = () => {
    const total = historyData.length;
    const diseased = historyData.filter(item => item.disease !== 'Healthy').length;
    const healthy = historyData.filter(item => item.disease === 'Healthy').length;
    const treated = historyData.filter(item => item.status === 'Treated').length;
    const inProgress = historyData.filter(item => item.status === 'In Progress').length;

    return { total, diseased, healthy, treated, inProgress };
  };

  const stats = getStatistics();

  // Get severity color
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'High': return 'severity-high';
      case 'Medium': return 'severity-medium';
      case 'Low': return 'severity-low';
      default: return 'severity-none';
    }
  };

  // Get status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Treated': return 'status-treated';
      case 'In Progress': return 'status-progress';
      case 'Completed': return 'status-completed';
      default: return 'status-default';
    }
  };

  // Handle delete entry
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setHistoryData(historyData.filter(item => item.id !== id));
    }
  };

  // Clear all history
  const clearAllHistory = () => {
    if (window.confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      setHistoryData([]);
    }
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>📖 Crop History</h1>
        <p>Track your disease detections and crop health records</p>
      </div>

      {/* Statistics Section */}
      <div className="statistics-section">
        <h3>📊 Overview Statistics</h3>
        <div className="stats-grid">
          <div className="stat-card stat-total">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h4>Total Scans</h4>
              <p className="stat-number">{stats.total}</p>
            </div>
          </div>

          <div className="stat-card stat-diseased">
            <div className="stat-icon">⚠️</div>
            <div className="stat-info">
              <h4>Diseased</h4>
              <p className="stat-number">{stats.diseased}</p>
            </div>
          </div>

          <div className="stat-card stat-healthy">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h4>Healthy</h4>
              <p className="stat-number">{stats.healthy}</p>
            </div>
          </div>

          <div className="stat-card stat-treated">
            <div className="stat-icon">💊</div>
            <div className="stat-info">
              <h4>Treated</h4>
              <p className="stat-number">{stats.treated}</p>
            </div>
          </div>

          <div className="stat-card stat-progress">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h4>In Progress</h4>
              <p className="stat-number">{stats.inProgress}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Section */}
      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search by crop or disease..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'diseased' ? 'active' : ''}`}
            onClick={() => setFilter('diseased')}
          >
            Diseased
          </button>
          <button 
            className={`filter-btn ${filter === 'healthy' ? 'active' : ''}`}
            onClick={() => setFilter('healthy')}
          >
            Healthy
          </button>
          <button 
            className={`filter-btn ${filter === 'treated' ? 'active' : ''}`}
            onClick={() => setFilter('treated')}
          >
            Treated
          </button>
        </div>

        {historyData.length > 0 && (
          <button className="clear-btn" onClick={clearAllHistory}>
            🗑️ Clear All History
          </button>
        )}
      </div>

      {/* History Timeline */}
      <div className="history-timeline">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => (
            <div key={item.id} className="history-card">
              <div className="history-card-header">
                <div className="crop-info">
                  <span className="crop-icon">{item.image}</span>
                  <div>
                    <h4>{item.crop}</h4>
                    <p className="activity-type">{item.activity}</p>
                  </div>
                </div>
                <div className="date-time">
                  <p className="date">📅 {item.date}</p>
                  <p className="time">🕐 {item.time}</p>
                </div>
              </div>

              <div className="history-card-body">
                <div className="disease-info">
                  <div className="info-row">
                    <span className="label">Disease/Issue:</span>
                    <span className="value">{item.disease}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Severity:</span>
                    <span className={`severity-badge ${getSeverityColor(item.severity)}`}>
                      {item.severity}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="label">Status:</span>
                    <span className={`status-badge ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="label">Treatment:</span>
                    <span className="value">{item.treatment}</span>
                  </div>
                </div>
              </div>

              <div className="history-card-footer">
                <button className="action-btn view-btn">
                  👁️ View Details
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-history">
            <div className="no-history-icon">📭</div>
            <h3>No Records Found</h3>
            <p>
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your filters or search term' 
                : 'Start scanning your crops to build your history'}
            </p>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="tips-section">
        <h3>💡 Pro Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">📸</div>
            <p>Take photos in good lighting for better disease detection</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">📅</div>
            <p>Regular monitoring helps catch diseases early</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">📝</div>
            <p>Keep track of treatments applied for future reference</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🌾</div>
            <p>Compare historical data to identify patterns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
