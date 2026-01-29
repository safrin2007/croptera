import { useState } from 'react';
import './CameraPage.css';

function CameraPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedImage) {
      alert('Please upload or capture an image first');
      return;
    }

    setAnalyzing(true);
    
    // Simulate API call
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        disease: 'Leaf Blight',
        confidence: '87%',
        severity: 'Moderate',
        treatment: [
          'Remove infected leaves immediately',
          'Apply copper-based fungicide',
          'Ensure proper spacing between plants',
          'Avoid overhead watering',
          'Apply neem oil spray weekly'
        ]
      });
    }, 2000);
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResult(null);
    setAnalyzing(false);
  };

  return (
    <div className="camera-page">
      <div className="camera-header">
        <h2>🔬 Disease Detection</h2>
        <p>Upload or capture an image of your crop</p>
      </div>

      <div className="camera-container">
        {!selectedImage ? (
          <div className="upload-section">
            <div className="upload-icon">📸</div>
            <p className="upload-text">No image selected</p>
            <p className="upload-subtext">Take a photo or upload from gallery</p>
          </div>
        ) : (
          <div className="image-preview-section">
            <img src={selectedImage} alt="Crop" className="preview-image" />
            <button className="remove-btn" onClick={handleReset}>✕</button>
          </div>
        )}
      </div>

      <div className="action-buttons">
        <label className="action-btn camera-btn">
          <input 
            type="file" 
            accept="image/*" 
            capture="environment"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
          📷 Take Photo
        </label>

        <label className="action-btn gallery-btn">
          <input 
            type="file" 
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
          🖼️ Gallery
        </label>
      </div>

      {selectedImage && !result && (
        <button 
          className={`analyze-btn ${analyzing ? 'analyzing' : ''}`}
          onClick={handleAnalyze}
          disabled={analyzing}
        >
          {analyzing ? '🔄 Analyzing...' : '🔍 Analyze Disease'}
        </button>
      )}

      {result && (
        <div className="result-section">
          <div className="result-header">
            <h3>🦠 Detection Result</h3>
          </div>

          <div className="result-card">
            <div className="result-row">
              <span className="result-label">Disease:</span>
              <span className="result-value disease-name">{result.disease}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Confidence:</span>
              <span className="result-value confidence">{result.confidence}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Severity:</span>
              <span className={`result-value severity ${result.severity.toLowerCase()}`}>
                {result.severity}
              </span>
            </div>
          </div>

          <div className="treatment-section">
            <h3>💊 Recommended Treatment</h3>
            <ul className="treatment-list">
              {result.treatment.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>

          <button className="new-scan-btn" onClick={handleReset}>
            📷 Scan Another Crop
          </button>
        </div>
      )}
    </div>
  );
}

export default CameraPage;
