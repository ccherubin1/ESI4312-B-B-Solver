# HW7 · Interactive Branch-and-Bound solver

## Publish from your GitHub account

1. Extract the ZIP. Find the folder containing index.html, solver.js, app.js, style.css, and this README.md.
2. Sign in to GitHub and create a public repository such as hw7-branch-and-bound. Use main as its default branch.
3. On the repository page, choose **uploading an existing file** (or **Add file → Upload files**). Upload the five extracted files. Check that index.html appears at the repository root. Commit to main.
4. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/ (root)**, then **Save**.
5. Wait for the Pages deployment to finish. Open **Settings → Pages → Visit site** and copy that address. In a private browser window, load the site, click **Next step**, inspect a child, and then **Run to completion**. The final coordinates should be (1, 5) with z = 63. Submit only the live site address to Canvas.
6. For later edits, replace the changed files at the same paths on main and commit. Wait for Pages to redeploy and check the live address again.

[GitHub Pages publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Run locally

Double-click index.html after extracting all files. Alternatively, open a terminal in the extracted directory containing index.html, run `python -m http.server 8000` (Windows: `py -m http.server 8000`), and visit http://localhost:8000. No installation or build step is required for the app.

## Read the implementation

The assigned model and the optimization engine are in solver.js. The LP routine evaluates feasible intersections of constraint boundaries for this bounded, two-variable model. The search processes the lower child first using depth-first traversal. The first fractional coordinate determines the branch. Each explored node counts once, including an infeasible relaxation. Displayed decimals are rounded to four places after decisions are made.

app.js renders the model, controls, tree, and inspector from the search records. index.html defines the page layout and style.css controls its appearance. Select a tree node to inspect its accumulated restrictions, historical incumbent, LP bound, and decision.
