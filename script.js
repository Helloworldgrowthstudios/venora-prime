document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. SIWES / IT Career Launchpad Track Switcher
  const TRACK_DETAILS = {
    siwes: {
      label: 'Track Focus: SIWES & Industrial Training',
      title: 'Make Your SIWES Placement Count',
      description:
        'Move beyond random placements. We help university and polytechnic students identify structured organizations, prepare application packages early, and document real impact during their IT period.'
    },
    tech: {
      label: 'Track Focus: Global & Local Tech Internships',
      title: 'Target Top Tech & Consulting Teams',
      description:
        'Aiming for Google, KPMG, Deloitte, Moniepoint, Microsoft, or high-growth startups? Sharpen your CV, build recruiter-ready LinkedIn visibility, and prepare for technical and behavioural interviews.'
    },
    graduate: {
      label: 'Track Focus: Early Career & Graduate Roles',
      title: 'Turn Internship Momentum Into Full-Time Offers',
      description:
        'Bridge the gap between campus and full-time employment with clear guidance, portfolio positioning, and structured career path planning.'
    }
  };

  const trackTabs = document.querySelectorAll('.track-tab');
  const trackPanel = document.getElementById('trackPanel');

  if (trackTabs.length && trackPanel) {
    trackTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.track;
        const data = TRACK_DETAILS[key];
        if (!data) return;

        trackTabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle('active', active);
          item.setAttribute('aria-selected', String(active));
        });

        const labelEl = trackPanel.querySelector('.track-label');
        const titleEl = trackPanel.querySelector('h3');
        const descEl = trackPanel.querySelector('p');

        if (labelEl) labelEl.textContent = data.label;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.description;
      });
    });
  }

  // 3. Interactive Internship Application Checklist
  const STORAGE_KEY = 'rcg_checklist_v1';
  const checkInputs = Array.from(document.querySelectorAll('.check-input'));
  const progressPercent = document.getElementById('progressPercent');
  const progressFill = document.getElementById('progressFill');
  const readinessMessage = document.getElementById('readinessMessage');
  const resetChecklistBtn = document.getElementById('resetChecklistBtn');
  const downloadChecklistBtn = document.getElementById('downloadChecklistBtn');

  function loadChecklistState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveChecklistState(states) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }

  function updateChecklistUI() {
    const total = checkInputs.length;
    if (!total) return;

    const states = checkInputs.map((input) => {
      const row = input.closest('.check-row');
      if (row) {
        row.classList.toggle('checked', input.checked);
      }
      return input.checked;
    });

    const completed = states.filter(Boolean).length;
    const pct = Math.round((completed / total) * 100);

    if (progressPercent) progressPercent.textContent = `${pct}% Ready`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    if (readinessMessage) {
      if (completed === 0) {
        readinessMessage.textContent =
          'Tick each step as you prepare, or download the full checklist to keep offline.';
      } else if (completed < total) {
        readinessMessage.textContent =
          `Great progress — ${completed} of ${total} steps completed. Keep going!`;
      } else {
        readinessMessage.textContent =
          '100% Ready! You are prepared to apply with confidence.';
      }
    }

    saveChecklistState(states);
  }

  if (checkInputs.length) {
    const savedStates = loadChecklistState();
    checkInputs.forEach((input, idx) => {
      if (typeof savedStates[idx] === 'boolean') {
        input.checked = savedStates[idx];
      }
      input.addEventListener('change', updateChecklistUI);
    });
    updateChecklistUI();
  }

  if (resetChecklistBtn) {
    resetChecklistBtn.addEventListener('click', () => {
      checkInputs.forEach((input) => {
        input.checked = false;
      });
      updateChecklistUI();
    });
  }

  if (downloadChecklistBtn) {
    downloadChecklistBtn.addEventListener('click', () => {
      const checklistText = [
        'REHOBOTH CAREERS GLOBAL — FREE INTERNSHIP APPLICATION CHECKLIST',
        'Tagline: Making Room for Career Possibilities.',
        '================================================================',
        '',
        '[ ] 1. PREPARE A STANDOUT CV',
        '    - Keep it clean, 1 page (for students/early career), ATS-friendly',
        '    - Lead bullets with action verbs and measurable results',
        '    - Highlight academic, SIWES, volunteer, or personal projects',
        '',
        '[ ] 2. WRITE A STRONG COVER LETTER',
        '    - Tailor each letter to the target company (e.g., Google, KPMG, Deloitte, Moniepoint)',
        '    - Connect your skills and coursework to the exact role requirements',
        '    - Keep it concise: Hook, Evidence, Alignment, Strong Close',
        '',
        '[ ] 3. OPTIMISE YOUR LINKEDIN PROFILE',
        '    - Clear headline stating your target role/track (e.g., CS Student | Aspiring Software Intern)',
        '    - Compelling About section and featured links to GitHub/portfolio/projects',
        '    - Custom LinkedIn URL and consistent skills matching your CV',
        '',
        '[ ] 4. GATHER SIWES / APPLICATION DOCUMENTS',
        '    - Official SIWES / Industrial Training letter (where applicable)',
        '    - Academic summary / transcript and portfolio links ready in PDF/cloud',
        '',
        '[ ] 5. APPLY WITH CONFIDENCE',
        '    - Apply early before deadlines close',
        '    - Track every submission, deadline, and recruiter contact',
        '    - Prepare 3-5 STAR stories for behavioral interviews',
        '',
        'Your Time Starts Now. — Rehoboth Careers Global'
      ].join('\n');

      const blob = new Blob([checklistText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Rehoboth-Careers-Global-Internship-Checklist.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  // 4. Intake Form Handling
  const intakeForm = document.getElementById('intakeForm');
  const formFeedback = document.getElementById('formFeedback');

  if (intakeForm && formFeedback) {
    intakeForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = intakeForm.fullName.value.trim();
      const email = intakeForm.email.value.trim();
      const track = intakeForm.track.value;
      const targetCompanies = intakeForm.targetCompanies.value.trim();

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback';

      if (!fullName || !email || !email.includes('@')) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please enter your full name and a valid email address.';
        return;
      }

      formFeedback.classList.add('success');
      const targetNote = targetCompanies
        ? ` Target focus noted: ${targetCompanies}.`
        : '';
      formFeedback.textContent =
        `Thank you, ${fullName}! Your "${track}" request is ready.${targetNote} Use the FREE Internship Application Checklist above to begin preparing right away.`;

      intakeForm.reset();
    });
  }

  // 5. Current Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
