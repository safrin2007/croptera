import React, { useState, useEffect } from 'react';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Function to get weather data
  const getWeather = async (cityName) => {
    setLoading(true);
    setError('');

    try {
      // Replace 'YOUR_API_KEY' with actual OpenWeatherMap API key
      const API_KEY = 'YOUR_API_KEY';
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      getWeather(city);
    }
  };

  const getWeatherIcon = (condition) => {
    const iconMap = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Smoke: '🌫️',
      Haze: '🌫️',
      Fog: '🌫️',
    };
    return iconMap[condition] || '🌤️';
  };

  // Get current season based on month
  const getCurrentSeason = () => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 5) return 'Summer';
    if (month >= 6 && month <= 9) return 'Monsoon/Kharif';
    return 'Winter/Rabi';
  };

  // Recommend crops based on weather conditions
  const getRecommendedCrops = (temp, humidity, condition) => {
    const season = getCurrentSeason();
    const crops = [];

    if (season === 'Monsoon/Kharif' && humidity > 60) {
      crops.push({
        name: '🌾 Rice',
        reason: 'High humidity and warm temperature ideal for rice cultivation',
        plantingTime: 'June-July',
        harvestTime: 'November-December',
        duration: '120-150 days'
      });
      crops.push({
        name: '🌽 Corn/Maize',
        reason: 'Monsoon season perfect for corn growth',
        plantingTime: 'June-July',
        harvestTime: 'October-November',
        duration: '80-120 days'
      });
      crops.push({
        name: '🫘 Cotton',
        reason: 'Warm and humid conditions favorable',
        plantingTime: 'May-June',
        harvestTime: 'October-January',
        duration: '150-180 days'
      });
    }

    if (season === 'Winter/Rabi' && temp < 25) {
      crops.push({
        name: '🌾 Wheat',
        reason: 'Cool temperature ideal for wheat cultivation',
        plantingTime: 'October-November',
        harvestTime: 'March-April',
        duration: '120-150 days'
      });
      crops.push({
        name: '🥔 Potato',
        reason: 'Cool climate perfect for tuber development',
        plantingTime: 'October-November',
        harvestTime: 'January-February',
        duration: '90-120 days'
      });
      crops.push({
        name: '🫛 Peas',
        reason: 'Winter crop thrives in cool weather',
        plantingTime: 'October-November',
        harvestTime: 'January-March',
        duration: '60-80 days'
      });
    }

    if (temp >= 20 && temp <= 30 && humidity >= 40 && humidity <= 70) {
      crops.push({
        name: '🍅 Tomato',
        reason: 'Moderate temperature and humidity ideal',
        plantingTime: 'Year-round (greenhouse)',
        harvestTime: '60-85 days after planting',
        duration: '60-85 days'
      });
    }

    if (crops.length === 0) {
      crops.push({
        name: '🥬 Leafy Vegetables',
        reason: 'Can be grown in current conditions with proper care',
        plantingTime: 'Year-round with protection',
        harvestTime: '30-45 days',
        duration: '30-45 days'
      });
    }

    return crops;
  };

  // Get weather-based alerts
  const getWeatherAlerts = (temp, humidity, condition, windSpeed) => {
    const alerts = [];

    // Temperature alerts
    if (temp > 40) {
      alerts.push({
        type: 'danger',
        icon: '🔥',
        title: 'Extreme Heat Alert',
        message: 'Very high temperature detected! Immediate action required.',
        actions: [
          'Increase irrigation frequency to 2-3 times daily',
          'Apply mulch to retain soil moisture',
          'Provide shade nets for sensitive crops',
          'Avoid any field operations during peak heat (11 AM - 3 PM)'
        ]
      });
    } else if (temp > 35) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        title: 'High Temperature Warning',
        message: 'Temperature is high. Take preventive measures.',
        actions: [
          'Water crops early morning or late evening',
          'Monitor for heat stress symptoms',
          'Ensure adequate soil moisture'
        ]
      });
    } else if (temp < 5) {
      alerts.push({
        type: 'danger',
        icon: '❄️',
        title: 'Frost Alert',
        message: 'Risk of frost damage to crops!',
        actions: [
          'Cover sensitive plants with frost cloth',
          'Apply irrigation to prevent frost damage',
          'Harvest mature crops immediately',
          'Avoid transplanting or planting new seeds'
        ]
      });
    } else if (temp < 10) {
      alerts.push({
        type: 'warning',
        icon: '🥶',
        title: 'Cold Weather Warning',
        message: 'Low temperature may affect crop growth.',
        actions: [
          'Protect young plants',
          'Reduce irrigation frequency',
          'Monitor for cold damage'
        ]
      });
    }

    // Humidity alerts
    if (humidity > 85) {
      alerts.push({
        type: 'warning',
        icon: '💧',
        title: 'High Humidity Alert',
        message: 'Disease risk increased due to high humidity.',
        actions: [
          'Monitor crops for fungal diseases (leaf spot, blight)',
          'Ensure proper air circulation',
          'Avoid overhead irrigation',
          'Apply preventive fungicides if needed',
          'Remove infected plant parts immediately'
        ]
      });
    } else if (humidity < 30) {
      alerts.push({
        type: 'warning',
        icon: '🏜️',
        title: 'Low Humidity Alert',
        message: 'Very dry conditions detected.',
        actions: [
          'Increase irrigation frequency',
          'Use drip irrigation to conserve water',
          'Apply organic mulch to retain moisture',
          'Monitor for pest infestations (thrips, mites)'
        ]
      });
    }

    // Rain alerts
    if (condition === 'Rain' || condition === 'Thunderstorm') {
      alerts.push({
        type: 'info',
        icon: '🌧️',
        title: 'Rainfall Alert',
        message: 'Rain conditions - adjust farming activities.',
        actions: [
          'Postpone all spraying and fertilizer application',
          'Ensure proper field drainage',
          'Harvest ready crops before heavy rain',
          'Delay irrigation schedules',
          'Protect stored produce from moisture'
        ]
      });
    }

    // Wind alerts
    if (windSpeed > 10) {
      alerts.push({
        type: 'warning',
        icon: '💨',
        title: 'High Wind Alert',
        message: 'Strong winds may damage crops.',
        actions: [
          'Provide support to tall crops',
          'Avoid spraying pesticides/fertilizers',
          'Secure greenhouse structures',
          'Delay transplanting operations'
        ]
      });
    }

    // Good conditions
    if (temp >= 20 && temp <= 30 && humidity >= 40 && humidity <= 70 && condition === 'Clear') {
      alerts.push({
        type: 'success',
        icon: '✅',
        title: 'Ideal Farming Conditions',
        message: 'Perfect weather for agricultural activities!',
        actions: [
          'Good time for land preparation',
          'Ideal for planting and transplanting',
          'Perfect for spraying operations',
          'Suitable for fertilizer application'
        ]
      });
    }

    return alerts;
  };

  // Get farming schedule recommendations
  const getFarmingSchedule = (temp, humidity, condition) => {
    const schedule = {
      planting: [],
      irrigation: [],
      spraying: [],
      harvesting: [],
      generalCare: []
    };

    const currentHour = new Date().getHours();

    // Planting schedule
    if (temp >= 15 && temp <= 35 && condition !== 'Rain') {
      schedule.planting.push('✅ Good time for planting/transplanting');
      schedule.planting.push('🕐 Best time: Early morning (6-9 AM) or late evening (4-6 PM)');
    } else {
      schedule.planting.push('❌ Not recommended for planting right now');
    }

    // Irrigation schedule
    if (temp > 30 || humidity < 50) {
      schedule.irrigation.push('💧 Irrigation needed today');
      schedule.irrigation.push('🕐 Morning: 6-8 AM (Primary irrigation)');
      schedule.irrigation.push('🕐 Evening: 5-7 PM (If extremely hot)');
      schedule.irrigation.push('💡 Drip irrigation recommended to save water');
    } else if (condition === 'Rain') {
      schedule.irrigation.push('🌧️ Skip irrigation due to rainfall');
    } else {
      schedule.irrigation.push('✅ Light irrigation may be needed');
      schedule.irrigation.push('🕐 Best time: Early morning (6-8 AM)');
    }

    // Spraying schedule
    if (condition === 'Clear' && windSpeed < 8 && temp < 35) {
      schedule.spraying.push('✅ Ideal conditions for spraying');
      schedule.spraying.push('🕐 Best time: 7-10 AM or 4-6 PM');
      schedule.spraying.push('⚠️ Avoid spraying during peak heat');
      schedule.spraying.push('💡 Wind speed is favorable');
    } else {
      schedule.spraying.push('❌ Not suitable for spraying');
      if (condition === 'Rain') schedule.spraying.push('Reason: Rain expected/occurring');
      if (windSpeed > 8) schedule.spraying.push('Reason: High wind speed');
      if (temp >= 35) schedule.spraying.push('Reason: Temperature too high');
    }

    // Harvesting schedule
    if (condition === 'Clear') {
      schedule.harvesting.push('✅ Good conditions for harvesting');
      schedule.harvesting.push('🕐 Best time: Morning (7-11 AM)');
      schedule.harvesting.push('💡 Ensure crops are dry before harvest');
    } else {
      schedule.harvesting.push('⚠️ Wait for better weather conditions');
    }

    // General care
    schedule.generalCare.push('🔍 Daily crop monitoring for pests and diseases');
    schedule.generalCare.push('🌱 Check soil moisture levels regularly');
    if (humidity > 70) {
      schedule.generalCare.push('⚠️ Inspect for fungal infections');
    }
    if (temp > 35) {
      schedule.generalCare.push('🌡️ Monitor for heat stress in plants');
    }

    return schedule;
  };

  // Get planting guidelines
  const getPlantingGuidelines = () => {
    return {
      preparation: [
        '🔧 Test soil pH and nutrient levels',
        '🚜 Deep plowing to loosen soil (15-20 cm depth)',
        '🌱 Add organic compost or FYM (10-15 tons/hectare)',
        '💧 Ensure proper drainage system',
        '🌾 Remove weeds and previous crop residues'
      ],
      planting: [
        '📏 Maintain proper row spacing (varies by crop)',
        '🌱 Seed depth: 2-3 cm for most crops',
        '💧 Water immediately after planting',
        '🕐 Plant in early morning or late evening',
        '🌱 Use certified quality seeds'
      ],
      postPlanting: [
        '💧 Light irrigation for first 7 days',
        '🌱 Thin seedlings after germination if needed',
        '🛡️ Apply pre-emergent weed control',
        '🔍 Monitor for pest attack regularly',
        '🌾 Apply starter fertilizer after 2 weeks'
      ]
    };
  };

  return (
    <div className="weather-container">
      <div className="weather-header">
        <h1>🌤️ Smart Weather & Farming Guide</h1>
        <p>Real-time weather data with intelligent farming recommendations</p>
      </div>

      <div className="weather-search">
        <form onSubmit={handleSubmit}>
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter your city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              🔍 Get Weather & Recommendations
            </button>
          </div>
        </form>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Fetching weather data and analyzing farming conditions...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
          <p className="error-hint">Please check the city name and try again</p>
        </div>
      )}

      {weatherData && !loading && (
        <div className="weather-display">
          {/* Weather Card */}
          <div className="weather-card">
            <div className="weather-main">
              <div className="location">
                <h2>{weatherData.name}</h2>
                <p>{weatherData.sys.country} • {getCurrentSeason()} Season</p>
              </div>

              <div className="weather-icon-large">
                {getWeatherIcon(weatherData.weather[0].main)}
              </div>

              <div className="temperature">
                <h1>{Math.round(weatherData.main.temp)}°C</h1>
                <p className="condition">{weatherData.weather[0].description}</p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">🌡️</div>
                <div className="detail-info">
                  <p className="detail-label">Feels Like</p>
                  <p className="detail-value">{Math.round(weatherData.main.feels_like)}°C</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-info">
                  <p className="detail-label">Humidity</p>
                  <p className="detail-value">{weatherData.main.humidity}%</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">💨</div>
                <div className="detail-info">
                  <p className="detail-label">Wind Speed</p>
                  <p className="detail-value">{weatherData.wind.speed} m/s</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">🌡️</div>
                <div className="detail-info">
                  <p className="detail-label">Pressure</p>
                  <p className="detail-value">{weatherData.main.pressure} hPa</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">👁️</div>
                <div className="detail-info">
                  <p className="detail-label">Visibility</p>
                  <p className="detail-value">{(weatherData.visibility / 1000).toFixed(1)} km</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">☁️</div>
                <div className="detail-info">
                  <p className="detail-label">Cloudiness</p>
                  <p className="detail-value">{weatherData.clouds.all}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Alerts */}
          <div className="alerts-section">
            <h3>⚠️ Weather Alerts & Recommendations</h3>
            <div className="alerts-grid">
              {getWeatherAlerts(
                weatherData.main.temp,
                weatherData.main.humidity,
                weatherData.weather[0].main,
                weatherData.wind.speed
              ).map((alert, index) => (
                <div key={index} className={`alert-card alert-${alert.type}`}>
                  <div className="alert-header">
                    <span className="alert-icon">{alert.icon}</span>
                    <h4>{alert.title}</h4>
                  </div>
                  <p className="alert-message">{alert.message}</p>
                  <div className="alert-actions">
                    <strong>Actions to take:</strong>
                    <ul>
                      {alert.actions.map((action, i) => (
                        <li key={i}>{action}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Crops */}
          <div className="crops-section">
            <h3>🌾 Recommended Crops for Current Conditions</h3>
            <div className="crops-grid">
              {getRecommendedCrops(
                weatherData.main.temp,
                weatherData.main.humidity,
                weatherData.weather[0].main
              ).map((crop, index) => (
                <div key={index} className="crop-card">
                  <h4>{crop.name}</h4>
                  <p className="crop-reason"><strong>Why:</strong> {crop.reason}</p>
                  <div className="crop-timeline">
                    <p><strong>🌱 Planting:</strong> {crop.plantingTime}</p>
                    <p><strong>🌾 Harvest:</strong> {crop.harvestTime}</p>
                    <p><strong>⏱️ Duration:</strong> {crop.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Farming Schedule */}
          <div className="schedule-section">
            <h3>📅 Today's Farming Schedule</h3>
            <div className="schedule-grid">
              <div className="schedule-card">
                <h4>🌱 Planting Activities</h4>
                <ul>
                  {getFarmingSchedule(
                    weatherData.main.temp,
                    weatherData.main.humidity,
                    weatherData.weather[0].main
                  ).planting.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="schedule-card">
                <h4>💧 Irrigation Schedule</h4>
                <ul>
                  {getFarmingSchedule(
                    weatherData.main.temp,
                    weatherData.main.humidity,
                    weatherData.weather[0].main
                  ).irrigation.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="schedule-card">
                <h4>🚿 Spraying Schedule</h4>
                <ul>
                  {getFarmingSchedule(
                    weatherData.main.temp,
                    weatherData.main.humidity,
                    weatherData.weather[0].main
                  ).spraying.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="schedule-card">
                <h4>🌾 Harvesting Guide</h4>
                <ul>
                  {getFarmingSchedule(
                    weatherData.main.temp,
                    weatherData.main.humidity,
                    weatherData.weather[0].main
                  ).harvesting.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="schedule-card schedule-card-wide">
                <h4>🔧 General Crop Care</h4>
                <ul>
                  {getFarmingSchedule(
                    weatherData.main.temp,
                    weatherData.main.humidity,
                    weatherData.weather[0].main
                  ).generalCare.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Planting Guidelines */}
          <div className="guidelines-section">
            <h3>📖 Complete Planting Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h4>1️⃣ Land Preparation</h4>
                <ul>
                  {getPlantingGuidelines().preparation.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="guideline-card">
                <h4>2️⃣ Planting Process</h4>
                <ul>
                  {getPlantingGuidelines().planting.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="guideline-card">
                <h4>3️⃣ Post-Planting Care</h4>
                <ul>
                  {getPlantingGuidelines().postPlanting.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {!weatherData && !loading && !error && (
        <div className="welcome-message">
          <div className="welcome-icon">🌍</div>
          <h3>Enter your location to get started</h3>
          <p>Get comprehensive weather analysis and personalized farming recommendations</p>
          <div className="features-preview">
            <div className="feature-item">✅ Real-time weather alerts</div>
            <div className="feature-item">✅ Crop recommendations</div>
            <div className="feature-item">✅ Planting & harvesting schedules</div>
            <div className="feature-item">✅ Irrigation guidance</div>
            <div className="feature-item">✅ Pest & disease warnings</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;