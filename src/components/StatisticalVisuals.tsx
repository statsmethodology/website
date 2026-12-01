import React from 'react';
import {SoftwareKey} from '../data/siteContent';

interface VisualProps {
  activeSuite: SoftwareKey;
}

export const StatisticalVisual: React.FC<VisualProps> = ({activeSuite}) => {
  if (activeSuite === 'spss') {
    return (
      <svg
        viewBox="0 0 520 300"
        className="w-full h-auto"
        role="img"
        aria-label="SPSS ANOVA and Distribution Analysis Chart"
      >
        <defs>
          <linearGradient id="spssArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="520" height="300" rx="16" fill="#F8FAFC" />
        {/* Grid lines */}
        {[60, 110, 160, 210, 250].map((y) => (
          <line key={y} x1="48" y1={y} x2="484" y2={y} stroke="#E2E8F0" strokeWidth="1" />
        ))}
        {/* Distribution Curve */}
        <path
          d="M 56 250 C 120 250, 155 82, 260 82 C 365 82, 400 250, 464 250 Z"
          fill="url(#spssArea)"
        />
        <path
          d="M 56 250 C 120 250, 155 82, 260 82 C 365 82, 400 250, 464 250"
          fill="none"
          stroke="#2563EB"
          strokeWidth="3"
        />
        {/* Group Bars (ANOVA comparison) */}
        <rect x="115" y="165" width="42" height="85" rx="6" fill="#60A5FA" opacity="0.85" />
        <rect x="185" y="128" width="42" height="122" rx="6" fill="#2563EB" opacity="0.9" />
        <rect x="255" y="102" width="42" height="148" rx="6" fill="#1D4ED8" />
        <rect x="325" y="142" width="42" height="108" rx="6" fill="#0EA5E9" opacity="0.9" />
        <rect x="395" y="182" width="42" height="68" rx="6" fill="#38BDF8" opacity="0.85" />
        {/* Mean line */}
        <line x1="260" y1="68" x2="260" y2="256" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="56" y="38" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          One-Way ANOVA &amp; Factor Variance (SPSS)
        </text>
        <text x="355" y="38" fill="#1D4ED8" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          F = 14.82, p &lt; .001
        </text>
        <text x="122" y="272" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">G1</text>
        <text x="192" y="272" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">G2</text>
        <text x="262" y="272" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">G3</text>
        <text x="332" y="272" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">G4</text>
        <text x="402" y="272" fill="#475569" fontSize="11" fontFamily="JetBrains Mono, monospace">G5</text>
      </svg>
    );
  }

  if (activeSuite === 'amos') {
    return (
      <svg
        viewBox="0 0 520 300"
        className="w-full h-auto"
        role="img"
        aria-label="AMOS Structural Equation Modeling Path Diagram"
      >
        <rect x="0" y="0" width="520" height="300" rx="16" fill="#F8FAFC" />
        <text x="40" y="38" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Structural Equation Path &amp; Mediation (AMOS)
        </text>
        <text x="345" y="38" fill="#059669" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          CFI = 0.972 · RMSEA = 0.041
        </text>

        {/* Paths */}
        <line x1="175" y1="125" x2="255" y2="95" stroke="#059669" strokeWidth="2.5" />
        <line x1="295" y1="95" x2="365" y2="155" stroke="#059669" strokeWidth="2.5" />
        <line x1="175" y1="150" x2="355" y2="168" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="175" y1="215" x2="365" y2="182" stroke="#10B981" strokeWidth="2.5" />

        {/* Observed Indicators */}
        {[82, 118, 154].map((y, idx) => (
          <g key={y}>
            <rect x="34" y={y} width="46" height="24" rx="5" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
            <text x="47" y={y + 16} fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace">
              X{idx + 1}
            </text>
            <line x1="80" y1={y + 12} x2="108" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
          </g>
        ))}

        {/* Latent Nodes */}
        <ellipse cx="142" cy="135" rx="40" ry="28" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
        <text x="142" y="139" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">X (IV)</text>

        <ellipse cx="142" cy="222" rx="40" ry="26" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
        <text x="142" y="226" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">Z (Ctrl)</text>

        <ellipse cx="275" cy="92" rx="44" ry="28" fill="#D1FAE5" stroke="#047857" strokeWidth="2.5" />
        <text x="275" y="96" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="700">M (Med)</text>

        <ellipse cx="402" cy="168" rx="44" ry="30" fill="#059669" />
        <text x="402" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Y (DV)</text>

        {/* Path coefficients */}
        <rect x="196" y="88" width="44" height="20" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x="218" y="102" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          β=.58
        </text>
        <rect x="316" y="106" width="44" height="20" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x="338" y="120" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          β=.64
        </text>
        <rect x="242" y="148" width="54" height="20" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x="269" y="162" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          c′=.19
        </text>
      </svg>
    );
  }

  if (activeSuite === 'eviews') {
    return (
      <svg
        viewBox="0 0 520 300"
        className="w-full h-auto"
        role="img"
        aria-label="EVIEWS Time Series GARCH Volatility and Cointegration Plot"
      >
        <defs>
          <linearGradient id="eviewsBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="520" height="300" rx="16" fill="#F8FAFC" />
        <text x="40" y="38" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Time-Series Cointegration &amp; GARCH(1,1) (EVIEWS)
        </text>
        <text x="355" y="38" fill="#EA580C" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          α + β = 0.914 · p &lt; .01
        </text>
        {[70, 115, 160, 205, 250].map((y) => (
          <line key={y} x1="48" y1={y} x2="484" y2={y} stroke="#E2E8F0" strokeWidth="1" />
        ))}
        {/* Volatility confidence envelope */}
        <path
          d="M 52 185 Q 110 150, 155 170 T 250 112 T 340 155 T 470 92 L 470 164 T 340 218 T 250 194 T 155 225 Q 110 215, 52 225 Z"
          fill="url(#eviewsBand)"
        />
        {/* Actual series */}
        <polyline
          points="52,205 84,188 116,198 148,164 180,174 212,135 244,148 276,105 308,136 340,185 372,152 404,126 436,112 468,128"
          fill="none"
          stroke="#EA580C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Long-run equilibrium trend */}
        <polyline
          points="52,210 148,185 244,162 340,148 468,120"
          fill="none"
          stroke="#0F172A"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <text x="54" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">t-4</text>
        <text x="156" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">t-3</text>
        <text x="258" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">t-2</text>
        <text x="360" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">t-1</text>
        <text x="456" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">t</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 520 300"
      className="w-full h-auto"
      role="img"
      aria-label="STATA Multilevel Survival and Bayesian Curve"
    >
      <rect x="0" y="0" width="520" height="300" rx="16" fill="#F8FAFC" />
      <text x="40" y="38" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Multilevel Survival &amp; IRT Curves (STATA)
      </text>
      <text x="348" y="38" fill="#4F46E5" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        HR = 0.68 · 95% CI
      </text>
      {[70, 115, 160, 205, 250].map((y) => (
        <line key={y} x1="48" y1={y} x2="484" y2={y} stroke="#E2E8F0" strokeWidth="1" />
      ))}
      {/* Step Survival Curve A */}
      <polyline
        points="54,84 118,84 118,104 185,104 185,126 260,126 260,145 345,145 345,168 468,168"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="3"
      />
      {/* Step Survival Curve B */}
      <polyline
        points="54,84 96,84 96,120 155,120 155,158 228,158 228,195 315,195 315,228 468,228"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="3"
      />
      {/* Legend */}
      <rect x="310" y="74" width="160" height="52" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
      <line x1="322" y1="92" x2="344" y2="92" stroke="#4F46E5" strokeWidth="3" />
      <text x="352" y="96" fill="#1E293B" fontSize="11" fontWeight="600">Treatment Group</text>
      <line x1="322" y1="112" x2="344" y2="112" stroke="#06B6D4" strokeWidth="3" />
      <text x="352" y="116" fill="#1E293B" fontSize="11" fontWeight="600">Control Baseline</text>
      <text x="54" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">0m</text>
      <text x="156" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">6m</text>
      <text x="258" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">12m</text>
      <text x="360" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">18m</text>
      <text x="454" y="274" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">24m</text>
    </svg>
  );
};
