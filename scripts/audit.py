#!/usr/bin/env python3
"""
Sistilli Automated Portfolio Auditor
Evaluates a local portfolio directory or URL against Anthony Sistilli's 30-point scoring engine.
"""

import sys, os, re, json

def audit_directory(repo_path):
    repo_path = os.path.abspath(repo_path)
    if not os.path.isdir(repo_path):
        print(f"Error: {repo_path} is not a directory.")
        sys.exit(1)

    print(f"\n========================================================")
    print(f"   ANTHONY SISTILLI AUTOMATED PORTFOLIO AUDITOR         ")
    print(f"========================================================")
    print(f"Target: {repo_path}\n")

    hireability = 10.0
    aesthetic = 10.0
    creativity = 10.0
    findings = []
    deductions = []

    # 1. Resume Check
    public_resume = os.path.join(repo_path, "public", "resume.pdf")
    has_public_resume = os.path.isfile(public_resume)
    
    # Check src for resume link
    has_resume_link = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue", ".astro", ".svelte")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'href=["\'][^"\']*(resume|cv)[^"\']*\.pdf["\']', txt, re.I) or re.search(r'resume\.pdf', txt, re.I):
                        has_resume_link = True
                        break

    if not has_public_resume and not has_resume_link:
        hireability -= 3.0
        deductions.append((-3.0, "Hireability", "NO RESUME FOUND: Neither public/resume.pdf nor a resume link was detected."))
    elif has_public_resume and not has_resume_link:
        hireability -= 1.5
        deductions.append((-1.5, "Hireability", "RESUME UNLINKED: public/resume.pdf exists, but no component links to it."))
    else:
        findings.append("PASS: Resume PDF is linked and accessible.")

    # 2. Check for Relative Skill Percentage Bars
    has_percentage_bars = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue", ".astro", ".svelte", ".css")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'(\d{2}%\s*(Proficiency|Skill|Knowledge|Mastery))|(skill[_-]?bar)|(progress[_-]?bar.*%)', txt, re.I):
                        has_percentage_bars = True
                        break

    if has_percentage_bars:
        aesthetic -= 2.0
        deductions.append((-2.0, "Aesthetic", "MEANINGLESS PERCENTAGES: Relative skill bars (e.g. '85% React') detected."))
    else:
        findings.append("PASS: No relative percentage skill bars detected (clean tags used).")

    # 3. Check for Slow Typewriter Effects
    has_typewriter = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue", ".astro", ".svelte", ".js")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'(typewriter|typing-effect|react-type-animation|typed\.js)', txt, re.I):
                        has_typewriter = True
                        break

    if has_typewriter:
        hireability -= 1.5
        deductions.append((-1.5, "Hireability", "TYPEWRITER EFFECT: Autotyping animation detected in code."))
    else:
        findings.append("PASS: No slow autotyping effects detected.")

    # 4. Check for Background Audio
    has_audio = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue", ".astro", ".svelte")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'(<audio.*autoplay)|(background[-_]?music)|(play[-_]?audio)', txt, re.I):
                        has_audio = True
                        break

    if has_audio:
        aesthetic -= 3.0
        deductions.append((-3.0, "Aesthetic", "BACKGROUND AUDIO: Autoplay audio or music prompt detected."))
    else:
        findings.append("PASS: Zero unsolicited background audio.")

    # 5. Check Project Links (Live Demos vs GitHub Only)
    total_project_cards = 0
    live_links_count = 0
    github_links_count = 0

    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if "project" in f.lower() and f.endswith((".tsx", ".jsx", ".html", ".vue")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    github_matches = len(re.findall(r'github\.com/[A-Za-z0-9_-]+/[A-Za-z0-9_-]+', txt))
                    live_matches = len(re.findall(r'(liveUrl|demoUrl|liveDemo|deploymentUrl)\s*:\s*["\']http', txt, re.I))
                    github_links_count += github_matches
                    live_links_count += live_matches

    if github_links_count > 0 and live_links_count == 0:
        hireability -= 2.0
        creativity -= 1.0
        deductions.append((-2.0, "Hireability", "REPO CATALOG SYNDROME: Projects link to GitHub repositories, but 0 live web demo URLs were detected."))
        deductions.append((-1.0, "Creativity", "PHOTO GALLERY TRAP: Projects shown without interactive runnable web deployments."))
    elif live_links_count > 0:
        findings.append(f"PASS: Detected {live_links_count} live application deployment triggers.")

    # 6. Check for Coursework / Homework projects
    has_coursework = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue", ".json")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'(homework|coursework|practicals|curriculum practicals|todo app|weather app)', txt, re.I):
                        has_coursework = True
                        break

    if has_coursework:
        hireability -= 1.0
        deductions.append((-1.0, "Hireability", "COURSEWORK DETECTED: Course practicals or basic tutorial apps found in codebase."))

    # 7. Check for Secondary School Report Cards
    has_school_grades = False
    for root, _, files in os.walk(repo_path):
        if "node_modules" in root or ".next" in root or ".git" in root:
            continue
        for f in files:
            if f.endswith((".tsx", ".jsx", ".html", ".vue")):
                fpath = os.path.join(root, f)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as content:
                    txt = content.read()
                    if re.search(r'(o-level|gce o level|report card|elementary mathematics.*grade|secondary school.*distinction)', txt, re.I):
                        has_school_grades = True
                        break

    if has_school_grades:
        aesthetic -= 1.0
        deductions.append((-1.0, "Aesthetic", "ACADEMIC DETOUR: Secondary school report card / exam grades listed on engineering portfolio."))

    # Bounds
    hireability = max(0.0, min(10.0, round(hireability, 1)))
    aesthetic = max(0.0, min(10.0, round(aesthetic, 1)))
    creativity = max(0.0, min(10.0, round(creativity, 1)))
    total_score = round(hireability + aesthetic + creativity, 1)

    # Determine Tier
    if total_score >= 27.0:
        tier = "Tier S (Elite / Streamer Favorite)"
    elif total_score >= 23.0:
        tier = "Tier A (Strong Candidate)"
    elif total_score >= 18.0:
        tier = "Tier B (Average / Passable)"
    elif total_score >= 13.0:
        tier = "Tier C (High Recruiter Friction)"
    else:
        tier = "Tier F (Roast Material)"

    print("---------------- AUDIT FINDINGS ----------------")
    for f in findings:
        print(f" [✓] {f}")
    print()

    if deductions:
        print("---------------- DEDUCTIONS APPLIED ------------")
        for pts, cat, reason in deductions:
            print(f" [✗] {cat} ({pts:+.1f} pts): {reason}")
        print()

    print("================ FINAL SCORECARD ================")
    print(f" Hireability:       {hireability:4.1f} / 10.0")
    print(f" Aesthetic:         {aesthetic:4.1f} / 10.0")
    print(f" Creativity:        {creativity:4.1f} / 10.0")
    print(f" TOTAL SCORE:       {total_score:4.1f} / 30.0")
    print(f" PLACEMENT:         {tier}")
    print(f"=================================================\n")

    return {
        "hireability": hireability,
        "aesthetic": aesthetic,
        "creativity": creativity,
        "total_score": total_score,
        "tier": tier,
        "deductions": deductions,
        "findings": findings
    }

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    audit_directory(target)
