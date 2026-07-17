import React, { useEffect, useRef } from 'react';
import { Box, ArrowRight, Info } from 'lucide-react';

interface ProteinViewerProps {
  aa_site: number;
  result?: any;
}

// Ensure TypeScript knows about the global $3Dmol object loaded via CDN
declare global {
  interface Window {
    $3Dmol: any;
  }
}

const ProteinViewer: React.FC<ProteinViewerProps> = ({ aa_site, result }) => {
  const founderRef = useRef<HTMLDivElement>(null);
  const mutantRef = useRef<HTMLDivElement>(null);
  const founderInstance = useRef<any>(null);
  const mutantInstance = useRef<any>(null);

  useEffect(() => {
    // Determine dynamic radius and color based on the AI result's delta_weight
    let mutantRadius = 2.0;
    let mutantColor = '#EF4444'; // Red for mutation
    let isHeavy = false;
    let isLighter = false;

    if (result && result.delta_weight !== undefined) {
      // Scale radius by delta weight (just for visual representation of clash/shrinkage)
      // Original radius is 2.0. If delta is +44, radius increases.
      mutantRadius = 2.0 + (result.delta_weight / 25);
      
      // Clamp the radius so it doesn't get ridiculously huge or negative
      mutantRadius = Math.max(1.0, Math.min(mutantRadius, 5.0));

      isHeavy = result.delta_weight > 0;
      isLighter = result.delta_weight < 0;
      
      if (isLighter) {
        mutantColor = '#F59E0B'; // Orange if it shrunk
      }
    }

    // Initialize both viewers
    const initViewers = () => {
      if (!window.$3Dmol) return;

      // 1. Founder (Original) Viewer
      if (founderRef.current && !founderInstance.current) {
        founderInstance.current = window.$3Dmol.createViewer(founderRef.current, {
          backgroundColor: '#0B0F19',
        });
        window.$3Dmol.download('pdb:6VXX', founderInstance.current, {}, () => {
          highlightSite(founderInstance.current, aa_site, 'cyan', 2.0);
        });
      } else if (founderInstance.current) {
        highlightSite(founderInstance.current, aa_site, 'cyan', 2.0);
      }

      // 2. Mutant (Clash) Viewer
      if (mutantRef.current && !mutantInstance.current) {
        mutantInstance.current = window.$3Dmol.createViewer(mutantRef.current, {
          backgroundColor: '#111827', // slightly different background to distinguish
        });
        window.$3Dmol.download('pdb:6VXX', mutantInstance.current, {}, () => {
          highlightSite(mutantInstance.current, aa_site, mutantColor, mutantRadius);
        });
      } else if (mutantInstance.current) {
        highlightSite(mutantInstance.current, aa_site, mutantColor, mutantRadius);
      }
    };

    const highlightSite = (viewer: any, site: number, color: string, radius: number) => {
      viewer.setStyle({}, { cartoon: { color: 'white', opacity: 0.5 } });
      const selection = { resi: site.toString() };
      
      // We show the sphere representing the amino acid
      viewer.setStyle(selection, { 
        sphere: { color: color, radius: radius },
        cartoon: { color: color }
      });
      
      viewer.zoomTo(selection, 1000);
      viewer.render();
    };

    initViewers();

  }, [aa_site, result]);

  return (
    <div className="protein-viewer-container" style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Side-by-Side Viewers */}
      <div style={{ display: 'flex', width: '100%', height: '350px' }}>
        
        {/* Left: Original */}
        <div style={{ flex: 1, borderRight: '2px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
          <div className="viewer-header" style={{ justifyContent: 'center', backgroundColor: '#0B0F19' }}>
            <Box size={16} color="#06B6D4"/> 
            <span style={{ fontSize: '0.85rem' }}>Original (Founder)</span>
          </div>
          <div ref={founderRef} style={{ flex: 1, position: 'relative', overflow: 'hidden' }} />
        </div>

        {/* Right: Mutated */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="viewer-header" style={{ justifyContent: 'center', backgroundColor: '#111827' }}>
            <Box size={16} color="#EF4444"/> 
            <span style={{ fontSize: '0.85rem' }}>Mutated Region (Clash)</span>
          </div>
          <div ref={mutantRef} style={{ flex: 1, position: 'relative', overflow: 'hidden' }} />
        </div>

      </div>

      {/* Interactive Legend / Explanation Box */}
      {result && result.delta_weight !== undefined && (
        <div style={{ padding: '16px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderTop: '1px solid rgba(59, 130, 246, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <Info size={24} color="#3B82F6" style={{ marginTop: '2px' }} />
            <div>
              <h4 style={{ margin: '0 0 4px 0', color: '#E5E7EB', fontSize: '0.95rem' }}>Visualizing the Biological Shock</h4>
              <p style={{ margin: 0, color: '#9CA3AF', fontSize: '0.85rem', lineHeight: '1.4' }}>
                The right viewer simulates the mutation at site <strong>{aa_site}</strong>. 
                The AI calculated a weight change of <strong>{result.delta_weight > 0 ? '+' : ''}{result.delta_weight} Da</strong>. 
                {result.delta_weight > 0 
                  ? " Notice how the red region bulges outward—this represents 'steric clash' (physical crowding), which can break the protein's fold and alter the virus's fitness."
                  : " Notice how the region shrinks—the new amino acid is much smaller, which can leave an unstable empty pocket in the protein structure."}
              </p>
            </div>
          </div>
        </div>
      )}
      
      {!result && (
        <div style={{ padding: '12px', textAlign: 'center', color: '#6B7280', fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          Awaiting prediction to simulate steric clash...
        </div>
      )}

    </div>
  );
};

export default ProteinViewer;
