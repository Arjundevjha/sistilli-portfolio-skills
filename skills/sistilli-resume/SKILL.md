---
name: sistilli-resume
description: Use when integrating, verifying, or formatting the resume delivery on a developer portfolio to eliminate recruiter friction
---

# Sistilli Resume Integration Architecture

## Overview
Anthony Sistilli repeatedly stresses that the single biggest point of failure across developer portfolios is **resume friction**. In 80% of roasted portfolios, the reviewer either cannot find the resume, must jump through email forms, or is forced to download an unknown file.

A Tier S portfolio makes obtaining a verified 1-page PDF effortless within 3 seconds of landing.

---

## The 4 Resume Invariants

### 1. The Zero-Friction Delivery Rule
* **The Rule**: The resume MUST open directly in a new browser tab as a native PDF (`/resume.pdf` with `target="_blank"`).
* **DON'T**: Force an automatic file download (`download="resume.pdf"`). Recruiters do not want unsolicited files cluttering their local downloads directory.
* **DON'T**: Gate the resume behind an email collection form, login wall, or "Request CV" button.
* **DON'T**: Hide the resume inside a multi-step modal dialog.

### 2. Primary Navigation Prominence
* The resume trigger must be visible in two distinct, high-priority locations:
  1. **In the Hero Section**: As the first or second CTA button alongside project navigation.
  2. **In the Navbar / Header**: As a persistent action item (`Resume (PDF)`) visible across the entire page lifecycle.

### 3. File Asset Storage Standards
* Store the canonical resume at `/public/resume.pdf` in the root of the web project.
* Set appropriate HTTP headers if serving via Next.js or Vercel:
  ```json
  {
    "source": "/resume.pdf",
    "headers": [
      {
        "key": "Content-Type",
        "value": "application/pdf"
      },
      {
        "key": "Content-Disposition",
        "value": "inline; filename=\"Resume-Arjun-Dev-Jha.pdf\""
      }
    ]
  }
  ```

### 4. Portfolio-Resume Alignment
* **Consistency Check**: Every title, metric, and date on the portfolio MUST match the resume PDF:
  - If the portfolio says *"Anderson Serangoon JC (JC1)"*, the resume must say the same.
  - If the portfolio highlights a 791-test Cryptography Engine, it must appear on the resume with the same metrics.
  - Discrepancies between portfolio claims and resume facts trigger immediate red flags during background screening.

---

## Resume Integration Checklist
- [ ] Resume PDF saved to `/public/resume.pdf`.
- [ ] Direct CTA button labeled `View Resume (PDF)` present in Hero section.
- [ ] Header/Navbar contains direct link to resume.
- [ ] Link uses `target="_blank" rel="noopener noreferrer"`.
- [ ] PDF opens natively in browser preview without forcing auto-download.
- [ ] Zero email signups, paywalls, or multi-step modals required.
- [ ] All dates, roles, and project metrics match between web UI and PDF content.
