import { useState } from 'react';
import './HomePage.css';

function HomePage() {
  const [selectedCrop, setSelectedCrop] = useState(null);

  const crops = [
    {
      id: 1,
      name: 'Rice',
      image: '🌾',
      benefits: ['Rich in carbohydrates', 'Good source of energy', 'Contains vitamins B1, B3, and B6'],
      diseases: ['Blast disease', 'Bacterial leaf blight', 'Sheath rot'],
      season: 'Kharif & Rabi'
    },
    {
      id: 2,
      name: 'Wheat',
      image: '🌾',
      benefits: ['High in protein', 'Rich in fiber', 'Contains iron and zinc'],
      diseases: ['Rust diseases', 'Powdery mildew', 'Leaf blight'],
      season: 'Rabi'
    },
    {
      id: 3,
      name: 'Corn',
      image: '🌽',
      benefits: ['Good source of fiber', 'Contains antioxidants', 'Rich in vitamins'],
      diseases: ['Corn smut', 'Northern leaf blight', 'Gray leaf spot'],
      season: 'Kharif'
    },
    {
      id: 4,
      name: 'Tomato',
      image: '🍅',
      benefits: ['Rich in lycopene', 'High vitamin C content', 'Low in calories'],
      diseases: ['Early blight', 'Late blight', 'Bacterial wilt'],
      season: 'All seasons'
    },
    {
      id: 5,
      name: 'Potato',
      image: '🥔',
      benefits: ['Rich in potassium', 'Good source of vitamin C', 'High in fiber'],
      diseases: ['Late blight', 'Early blight', 'Black scurf'],
      season: 'Rabi'
    },
    {
      id: 6,
      name: 'Cotton',
      image: '🌱',
      benefits: ['Major fiber crop', 'Oil from seeds', 'Cattle feed from seed cake'],
      diseases: ['Wilt disease', 'Root rot', 'Leaf curl virus'],
      season: 'Kharif'
    }
  ];

  // Mock recent analyses data
  const recentAnalyses = [
    { id: 1, crop: 'Tomato', disease: 'Early Blight', date: '2 hours ago', severity: 'Moderate' },
    { id: 2, crop: 'Rice', disease: 'Leaf Blast', date: 'Yesterday', severity: 'High' },
    { id: 3, crop: 'Wheat', disease: 'Rust Disease', date: '2 days ago', severity: 'Low' },
  ];

  return (
    <div className="home-page">
      <div className="page-header">
        <h2>🌾 Select Your Crop</h2>
        <p>Choose a crop to learn more</p>
      </div>

      <div className="crops-grid">
        {crops.map((crop) => (
          <div 
            key={crop.id} 
            className="crop-card"
            onClick={() => setSelectedCrop(crop)}
          >
            <div className="crop-image">{crop.image}</div>
            <div className="crop-info">
              <h3>{crop.name}</h3>
              <p className="crop-season">{crop.season}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Analyses Section */}
      <div className="recent-section">
        <h3>📋 Recent Analyses</h3>
        <div className="analyses-list">
          {recentAnalyses.map((analysis) => (
            <div key={analysis.id} className="analysis-card">
              <div className="analysis-info">
                <h4>{analysis.crop}</h4>
                <p className="disease-name">{analysis.disease}</p>
                <span className="analysis-date">{analysis.date}</span>
              </div>
              <span className={`severity-badge ${analysis.severity.toLowerCase()}`}>
                {analysis.severity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Crop Details Modal */}
      {selectedCrop && (
        <div className="modal-overlay" onClick={() => setSelectedCrop(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedCrop(null)}>✕</button>
            
            <div className="modal-header">
              <span className="modal-icon">{selectedCrop.image}</span>
              <h2>{selectedCrop.name}</h2>
              <p className="modal-season">Season: {selectedCrop.season}</p>
            </div>

            <div className="modal-section">
              <h3>✨ Benefits</h3>
              <ul>
                {selectedCrop.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3>🦠 Common Diseases</h3>
              <ul>
                {selectedCrop.diseases.map((disease, index) => (
                  <li key={index}>{disease}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;