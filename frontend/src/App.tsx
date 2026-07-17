import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Beaker, ShieldAlert, Zap, AlertTriangle, CheckCircle, BrainCircuit, BarChart2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ProteinViewer from './components/ProteinViewer';

function App() {
  const [formData, setFormData] = useState({
    aa_site: 614,
    clade_founder_aa: 'D',
    mutant_aa: 'G'
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/metrics');
        if (!response.data.error) {
          setMetrics(response.data);
        }
      } catch (err) {
        console.error('Failed to fetch metrics:', err);
      }
    };
    fetchMetrics();
  }, []);

  // Sample data to make the dashboard look alive instantly
  const chartData = [
    { name: 'Pos 400', fitness: -1.2 },
    { name: 'Pos 450', fitness: -0.5 },
    { name: 'Pos 501', fitness: 0.8 },
    { name: 'Pos 614', fitness: 1.4 },
    { name: 'Pos 681', fitness: 1.1 },
    { name: 'Pos 700', fitness: -0.2 },
  ];

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('http://localhost:8000/api/predict', {
        aa_site: Number(formData.aa_site),
        clade_founder_aa: formData.clade_founder_aa.toUpperCase(),
        mutant_aa: formData.mutant_aa.toUpperCase()
      });
      setResult(response.data);
    } catch (err) {
      setError('Failed to connect to the AI Backend. Is the FastAPI server running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRiskIcon = (risk: string) => {
    switch(risk) {
      case 'High': return <AlertTriangle size={20} />;
      case 'Moderate': return <Activity size={20} />;
      case 'Low': return <CheckCircle size={20} />;
      default: return null;
    }
  };

  return (
    <div>
      <div style={{ textAlign: 'center', paddingTop: '40px' }}>
        <h1>Viral Mutation Risk Analyzer</h1>
        <p className="subtitle">AI-Driven Prediction of Evolutionary Fitness & Pathogenicity</p>
      </div>

      <div className="container">
        {/* Left Column: Input Form */}
        <div className="glass-card">
          <h2><Beaker size={24} color="#3B82F6"/> Sequence Analyzer</h2>
          
          <form onSubmit={handlePredict}>
            <div className="input-group">
              <label>Mutation Position (AA Site)</label>
              <input 
                type="number" 
                value={formData.aa_site}
                onChange={e => setFormData({...formData, aa_site: Number(e.target.value)})}
                placeholder="e.g. 614"
                required 
              />
            </div>
            
            <div className="input-group">
              <label>Original Amino Acid (Founder)</label>
              <input 
                type="text" 
                maxLength={1}
                value={formData.clade_founder_aa}
                onChange={e => setFormData({...formData, clade_founder_aa: e.target.value})}
                placeholder="e.g. D"
                required 
              />
            </div>
            
            <div className="input-group">
              <label>Mutated Amino Acid</label>
              <input 
                type="text" 
                maxLength={1}
                value={formData.mutant_aa}
                onChange={e => setFormData({...formData, mutant_aa: e.target.value})}
                placeholder="e.g. G"
                required 
              />
            </div>

            {error && <div style={{color: '#EF4444', marginTop: '10px', fontSize: '0.9rem'}}>{error}</div>}

            <button type="submit" disabled={loading}>
              {loading ? <Activity className="lucide-spin" size={20}/> : <Zap size={20}/>}
              {loading ? 'Analyzing Structure...' : 'Predict Risk Score'}
            </button>
          </form>
        </div>

        {/* Right Column: Results & Analytics */}
        <div className="glass-card right-panel">
          <div className="results-grid">
            {/* Analysis Result Box */}
            <div className="result-section">
              <h2><ShieldAlert size={24} color="#3B82F6"/> Analysis Results</h2>
              
              {result ? (
                <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
                  <div className="result-header">
                    <div>
                      <label>Predicted Delta Fitness</label>
                      <div className="score-display" style={{ color: result.predicted_delta_fitness > 0 ? '#EF4444' : '#10B981'}}>
                        {result.predicted_delta_fitness > 0 ? '+' : ''}{result.predicted_delta_fitness}
                      </div>
                    </div>
                    <div className={`risk-badge risk-${result.risk_classification}`} style={{ display: 'flex', alignItems: 'center', gap: '6px'}}>
                      {getRiskIcon(result.risk_classification)}
                      {result.risk_classification} RISK
                    </div>
                  </div>

                  <div className="xai-box">
                    <div className="xai-title"><BrainCircuit size={16}/> Explainable AI Insight</div>
                    <div className="xai-text">{result.xai_explanation}</div>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#9CA3AF' }}>
                  <BrainCircuit size={48} opacity={0.2} style={{ marginBottom: '16px' }}/>
                  <p>Enter a viral mutation sequence to generate an AI risk assessment.</p>
                </div>
              )}
            </div>

            {/* 3D WebGL Protein Viewer Box */}
            <div className="viewer-section">
               <ProteinViewer aa_site={formData.aa_site} result={result} />
            </div>
          </div>

          {/* Context Chart */}
          <div style={{ marginTop: '40px' }}>
            <label style={{ marginBottom: '16px', display: 'block' }}>Mutation Hotspots Context (Spike Protein)</label>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorFitness" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#F3F4F6' }}
                  />
                  <Area type="monotone" dataKey="fitness" stroke="#EF4444" strokeWidth={3} fillOpacity={1} fill="url(#colorFitness)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Metrics */}
          {metrics && (
            <div style={{ marginTop: '30px' }} className="metrics-panel">
              <label style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 size={18} /> AI Model Evaluation Metrics
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
                <div className="metric-box">
                  <div className="metric-label">MSE</div>
                  <div className="metric-val">{metrics.mse}</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">RMSE</div>
                  <div className="metric-val">{metrics.rmse}</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">MAE</div>
                  <div className="metric-val">{metrics.mae}</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">R² Score</div>
                  <div className="metric-val">{metrics.r2}</div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;
