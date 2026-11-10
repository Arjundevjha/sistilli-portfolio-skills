# Resume Verification & Quality Assurance Checklist

Run this terminal check before deploying any portfolio update:

```bash
# 1. Verify resume file exists in public/
test -f public/resume.pdf && echo "PASS: resume.pdf exists in public directory" || echo "FAIL: resume.pdf missing"

# 2. Verify file size is healthy (< 2 MB for fast load)
size=$(wc -c < public/resume.pdf 2>/dev/null || echo 0)
if [ "$size" -gt 2097152 ]; then
  echo "WARN: resume.pdf is over 2MB ($size bytes); optimize with ghostscript"
elif [ "$size" -gt 1000 ]; then
  echo "PASS: resume.pdf size is optimal ($size bytes)"
else
  echo "FAIL: resume.pdf appears empty or missing"
fi

# 3. Verify hero component contains direct link
grep -q 'href="/resume.pdf"' src/components/hero.tsx && echo "PASS: Hero links to resume" || echo "FAIL: Hero missing resume link"

# 4. Verify link opens in new tab
grep -E 'href="/resume.pdf"[^>]*target="_blank"' src/components/hero.tsx && echo "PASS: Opens in new tab" || echo "FAIL: Missing target=_blank"
```
