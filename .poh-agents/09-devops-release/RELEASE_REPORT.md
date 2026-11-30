# Release Report

- Project: Test-05
- Mode: **single_repo**
- Repository: https://github.com/pornprompoh/poh-company-sandbox-output
- Branch: `feat/software-house-test-05`
- Base Branch: `main`
- Pull Request (#9, updated): https://github.com/pornprompoh/poh-company-sandbox-output/pull/9
- Commits in Branch: 15

## PR Description
1. **Feature Summary**: Adjusted the background emoji size and density by scaling the SVG pattern and reducing the emoji count per click. The main greeting text was updated to 'ป๋อรัก Mook นะจุ้บๆ' as requested. Added a button that triggers an emoji rain effect when clicked, with the emoji count per click reduced from 10 to 5. The background emoji size was increased to make the pattern more prominent while reducing the number of emojis to enhance the overall aesthetic appeal of the website.

2. **API Endpoints**: None.

3. **Database Migrations**: None.

4. **QA Verification**: The build, unit tests, and live server probe all passed with exit codes 0. The server responded with HTTP 200 on port 4100 for both the root and health checks.

5. **Visual Review**: The visual review passed for both 1440px and 390px viewports. The 1440px screenshot is available at `software-house/test-05/1440px-1796033394541-25.webp`, and the 390px screenshot is available at `software-house/test-05/390px-1796033395125-26.webp`. The layout audit passed all checks across both viewports.

6. **Local Run Commands**:
```
# Build the project
npm run build

# Start the development server
npm run start

# Run tests
npm run test
```

**Summary**: The feature to adjust the background emoji size and density, reduce the emoji count, and add a button to trigger an emoji rain effect has been implemented and verified successfully.
