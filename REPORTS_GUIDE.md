# 📊 Test Reports Quick Guide

## Where to Find Reports

After running tests, reports are generated in the following locations:

### 1. **Playwright HTML Report** ✅ (Built-in, No Dependencies)
```
test-results/
├── index.html              # Main report file
├── data/                   # Test data
└── ...
```

**View Report:**
```bash
npm run test:report
```

**Direct File Access:**
Open `test-results/index.html` in your browser

---

### 2. **Allure Report** 📈 (Professional Format, Requires Java)
```
allure-report/
├── index.html              # Main report file
├── data/                   # Allure data
└── ...
```

**Generate & View Report:**
```bash
npm run allure:report
```

**View Existing Report:**
```bash
allure open allure-report
```

---

### 3. **JUnit Report** (For CI/CD)
```
test-results/junit.xml
```

**Used by:**
- Jenkins
- GitLab CI
- GitHub Actions
- Azure DevOps
- Other CI/CD tools

---

## Quick Start

### Step 1: Run Tests
```bash
npm test
```

### Step 2: View Report

**Option A: Playwright HTML Report (Recommended - No Setup)**
```bash
npm run test:report
```

**Option B: Allure Report (Professional - Requires Java)**
```bash
npm run allure:report
```

---

## What's Included in Reports

### Playwright HTML Report
- ✅ Test summary (passed, failed, skipped)
- ✅ Test execution timeline
- ✅ Screenshots of failures
- ✅ Video recordings of failed tests
- ✅ Detailed trace logs
- ✅ Browser and OS information
- ✅ Individual test results with durations

### Allure Report
- 📊 Executive dashboard with charts
- 📈 Trend analysis and historical data
- 🏷️ Custom labels and categories
- 📸 Attachments (screenshots, logs)
- ⏱️ Test duration statistics
- 🔗 Related test information
- 📋 Comprehensive timeline view
- 🔍 Advanced filtering and search

---

## Browser Installation (for Allure)

### Windows

**Option 1: Using Scoop**
```bash
scoop install allure
```

**Option 2: Using Chocolatey**
```bash
choco install allure
```

**Option 3: Manual Download**
Download from: https://repo.maven.apache.org/maven2/io/qameta/allure/allure-commandline/

Then add to PATH environment variable.

### Verify Installation
```bash
allure --version
```

---

## Report Navigation

### Playwright HTML Report
1. **Overview Tab**: Summary of all tests
2. **Passed Tests**: List of passed tests
3. **Failed Tests**: Failed tests with details
4. **Flaky Tests**: Intermittent failures
5. **Test Details**: Click any test to see:
   - Full test trace
   - Screenshots
   - Video (if available)
   - Browser logs
   - Error messages

### Allure Report
1. **Overview**: Executive summary with stats
2. **Suites**: Test suite organization
3. **Graphs**: Pass/fail trends and duration charts
4. **Timeline**: Execution timeline
5. **Categories**: Custom test categorization
6. **Features**: Feature-based grouping
7. **Behaviors**: BDD-style organization

---

## Tips & Tricks

### 1. Filter Tests in Report
- Click on test names to filter
- Use project/browser filters
- Sort by duration, name, or status

### 2. Video Recording
- Videos are only saved for **failed tests** by default
- Change in `playwright.config.js`:
  ```javascript
  video: 'retain-on-failure'  // Or 'on' for all tests
  ```

### 3. Screenshots
- Captured on failure automatically
- View in report details
- Can be extracted from HTML report

### 4. Traces
- Detailed execution traces for debugging
- View in Playwright Trace Viewer
- Click trace link in failed test details

### 5. Share Reports
- **HTML Report**: Copy `test-results/` folder
- **Allure Report**: Copy `allure-report/` folder
- Both can be hosted on web servers

---

## Cleanup Reports

Remove old reports:
```bash
npm run clean              # Remove Playwright reports
npm run allure:clean       # Remove Allure reports
```

---

## CI/CD Integration

### GitHub Actions
```yaml
- name: Run tests
  run: npm test

- name: Upload Allure report
  if: always()
  uses: simple-elf/allure-report-action@master
  with:
    allure_results: allure-results
```

### Jenkins
```groovy
stage('Test') {
    steps {
        sh 'npm test'
    }
    post {
        always {
            junit 'test-results/junit.xml'
        }
    }
}
```

### GitLab CI
```yaml
test:
  script:
    - npm test
  artifacts:
    when: always
    paths:
      - test-results/
      - allure-results/
```

---

## Troubleshooting

### "Report not found"
- Run tests first: `npm test`
- Check `test-results/` folder exists

### "Allure command not found"
- Install Allure: `scoop install allure`
- Add to PATH environment variable

### "No videos in report"
- Videos are only for failed tests by default
- Ensure tests actually fail
- Check `playwright.config.js` video setting

### "Screenshots not appearing"
- Verify `screenshot: 'only-on-failure'` in config
- Check that tests actually failed
- Check `test-results/` folder

---

## Report File Structure

```
test-results/
├── index.html                          # Main HTML report
├── trace-*.zip                         # Trace files
├── video-*.webm                        # Video recordings
├── screenshot-*.png                    # Screenshots
├── data/
│   ├── test-cases.json
│   ├── attachments.json
│   └── ...
└── junit.xml                           # JUnit XML report

allure-report/                          # (After running npm run allure:report)
├── index.html                          # Main Allure report
├── data/
│   ├── test-cases.json
│   ├── attachments.json
│   └── ...
└── plugins/
    └── ...
```

---

**Happy Testing! 🚀**
