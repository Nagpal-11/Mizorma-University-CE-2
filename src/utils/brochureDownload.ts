import { DEPARTMENT_INFO, PLACEMENT_STATS, RECRUITER_PARTNERS, BATCH_TALENT_PROFILES } from '../data/departmentData';
import confetti from 'canvas-confetti';
import { sound } from './sound';

/**
 * Downloads a structured official placement brochure HTML / PDF document
 */
export const downloadBrochurePDF = () => {
  sound.playSuccess();
  confetti({
    particleCount: 70,
    spread: 60,
    origin: { y: 0.6 }
  });

  const brochureHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Mizoram University - CSE Campus Recruitment Brochure 2025-26</title>
  <style>
    @page {
      size: A4;
      margin: 15mm 15mm 15mm 15mm;
    }
    body {
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
      color: #1a1a1a;
      line-height: 1.5;
      margin: 0;
      padding: 20px;
      background: #fff;
    }
    .header {
      border-bottom: 2px solid #0A2647;
      padding-bottom: 15px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .title {
      font-size: 24px;
      font-weight: bold;
      color: #0A2647;
      margin: 0 0 4px 0;
    }
    .subtitle {
      font-size: 13px;
      color: #4A5568;
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .badge {
      background: #0A2647;
      color: white;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: bold;
      border-radius: 4px;
      text-transform: uppercase;
    }
    h2 {
      color: #0A2647;
      font-size: 16px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 6px;
      margin-top: 24px;
      margin-bottom: 12px;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .stat-card {
      border: 1px solid #E2E8F0;
      background: #F8F9FA;
      padding: 12px;
      border-radius: 6px;
      text-align: center;
    }
    .stat-val {
      font-size: 20px;
      font-weight: bold;
      color: #0A2647;
    }
    .stat-lbl {
      font-size: 10px;
      color: #64748B;
      text-transform: uppercase;
      margin-top: 2px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #E2E8F0;
      padding: 8px 10px;
      text-align: left;
    }
    th {
      background: #F1F5F9;
      color: #0A2647;
      font-weight: bold;
    }
    .footer {
      margin-top: 30px;
      padding-top: 15px;
      border-top: 1px solid #CBD5E1;
      font-size: 11px;
      color: #64748B;
      display: flex;
      justify-content: space-between;
    }
    .contact-box {
      background: #F8FAFC;
      border: 1px solid #CBD5E1;
      padding: 12px;
      border-radius: 6px;
      font-size: 12px;
      margin-top: 15px;
    }
    @media print {
      body { padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1 class="title">Mizoram University</h1>
      <p class="subtitle">Department of Computer Engineering &bull; Training &amp; Placement Cell</p>
      <p style="font-size: 12px; color: #64748B; margin: 4px 0 0 0;">A Central University &bull; NAAC 'A' Grade &bull; Aizawl, Mizoram, India</p>
    </div>
    <div style="text-align: right;">
      <span class="badge">OFFICIAL BROCHURE 2025-26</span>
      <p style="font-size: 11px; color: #64748B; margin-top: 6px;">Batch of 2025 &amp; 2026</p>
    </div>
  </div>

  <h2>1. Placement Highlights (Audited Trajectory)</h2>
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-val">₹32.4 LPA</div>
      <div class="stat-lbl">Highest Package</div>
    </div>
    <div class="stat-card">
      <div class="stat-val">₹9.1 LPA</div>
      <div class="stat-lbl">Average CTC</div>
    </div>
    <div class="stat-card">
      <div class="stat-val">95.8%</div>
      <div class="stat-lbl">Placement Rate</div>
    </div>
    <div class="stat-card">
      <div class="stat-val">38+</div>
      <div class="stat-lbl">Recruiting Partners</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Batch</th>
        <th>Highest CTC</th>
        <th>Average CTC</th>
        <th>Median CTC</th>
        <th>Placement %</th>
        <th>Offers</th>
        <th>Recruiters</th>
      </tr>
    </thead>
    <tbody>
      ${PLACEMENT_STATS.map(s => `
        <tr>
          <td><strong>${s.year}</strong></td>
          <td>₹${s.highestPackageLPA} LPA</td>
          <td>₹${s.averagePackageLPA} LPA</td>
          <td>₹${s.medianPackageLPA} LPA</td>
          <td><strong>${s.placementRatePercentage}%</strong></td>
          <td>${s.totalOffers}</td>
          <td>${s.participatingCompanies}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <h2>2. Academic Programs &amp; Batch Skill Matrix</h2>
  <p style="font-size: 12px; color: #334155;">
    Our curriculum follows national AICTE/NEP model syllabi integrated with advanced algorithmic problem solving, distributed systems, AI/ML, cloud DevOps, and cyber security.
  </p>
  <table>
    <thead>
      <tr>
        <th>Specialization Track</th>
        <th>Core Competencies</th>
        <th>Tools &amp; Tech Stack</th>
        <th>Eligible Headcount</th>
      </tr>
    </thead>
    <tbody>
      ${BATCH_TALENT_PROFILES.map(b => `
        <tr>
          <td><strong>${b.domain}</strong></td>
          <td>${b.description}</td>
          <td>${b.skills.join(', ')}</td>
          <td><strong>${b.count}</strong></td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <h2>3. Top Recruiting Partners &amp; Hiring History</h2>
  <table>
    <thead>
      <tr>
        <th>Company</th>
        <th>Category</th>
        <th>Hiring Tier</th>
        <th>Typical Job Profiles</th>
      </tr>
    </thead>
    <tbody>
      ${RECRUITER_PARTNERS.slice(0, 10).map(r => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td>${r.category}</td>
          <td>${r.tier}</td>
          <td>${r.rolesHired.join(', ')}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <h2>4. Placement Drive Workflow &amp; Engagement Modes</h2>
  <div class="contact-box">
    <strong>Recruiter Process:</strong><br/>
    1. <strong>Intimation &amp; JD:</strong> Company submits recruitment drive request with JD &amp; package details.<br/>
    2. <strong>Pre-Placement Talk (PPT):</strong> Virtual or On-Campus interactive presentation.<br/>
    3. <strong>Assessment &amp; Interviews:</strong> Proctored online coding tests, technical interviews &amp; HR rounds.<br/>
    4. <strong>Offer &amp; Onboarding:</strong> Results declared on the same day; 6-month full-time internship allowed in 8th semester.<br/><br/>
    <strong>Contact T&amp;P Cell:</strong><br/>
    Email: <strong>tnp.cse@mzu.edu.in</strong> / <strong>placements@mzu.edu.in</strong><br/>
    Phone: <strong>+91 389 2330654 / +91 94361 45098</strong><br/>
    Website: <strong>https://mzu.edu.in/computer-engineering</strong><br/>
    Address: School of Engineering &amp; Technology, Mizoram University, Tanhril, Aizawl, Mizoram - 796004
  </div>

  <div class="footer">
    <div>Mizoram University Department of Computer Engineering &copy; 2025-2026</div>
    <div>Confidential &bull; Prepared for Authorized Recruiter Partners</div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 400);
    };
  </script>
</body>
</html>
  `;

  // Create a Blob and URL
  const blob = new Blob([brochureHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  // Open in a new tab which triggers automatic print to save as PDF
  const printWindow = window.open(url, '_blank');
  if (!printWindow) {
    // If popup blocked, create direct download link
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MZU_CSE_Placement_Brochure_2025-26.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
};
