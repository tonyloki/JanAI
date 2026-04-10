import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <p>
        © {new Date().getFullYear()} <strong>JanAI Copilot</strong> — AI-Based Government Scheme Eligibility Assistant
      </p>
      <p style={{ marginTop: '4px', opacity: 0.7 }}>
        Built for empowering citizens with welfare access
      </p>
    </footer>
  );
}
