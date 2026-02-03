# How to Deploy Bino Buddy to Netlify

Since **Bino Buddy** is a static website (HTML/CSS/JS), deploying it to Netlify is extremely simple and free. Here are the two best ways to do it.

## Option 1: Drag & Drop (Fastest)
*Best for a quick one-time share.*

1.  **Locate your folder:** Go to `c:\Desktop\bino_buddy` in your file explorer.
2.  **Go to Netlify:** Log in to [app.netlify.com](https://app.netlify.com).
3.  **Navigate to "Sites":** Click on the "Sites" tab in the left sidebar.
4.  **Drag & Drop:** You will see a box that says "Want to deploy a new site without connecting to Git? Drag and drop your site output folder here."
5.  **Drop the `bino_buddy` folder** into that box.
6.  **Done!** Netlify will upload it and give you a live URL (e.g., `optimistic-beaver-123456.netlify.app`) in seconds.

## Option 2: Connect to GitHub (Recommended)
*Best for long-term use. The site updates automatically when you push code changes.*

### Step A: Push to GitHub
1.  Create a new repository on GitHub (e.g., `bino-buddy`).
2.  Push your local code to it:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/bino-buddy.git
    git push -u origin main
    ```

### Step B: Connect Netlify
1.  Log in to [app.netlify.com](https://app.netlify.com).
2.  Click **"Add new site"** > **"Import from an existing project"**.
3.  Choose **GitHub**.
4.  Authorize Netlify and select your `bino-buddy` repository.
5.  **Build Settings:**
    *   **Build command:** *(Leave empty)*
    *   **Publish directory:** *(Leave empty or use `/`)*
    *   *(Since this is a simple static site, it requires no build process)*
6.  Click **"Deploy Site"**.

## Post-Deployment Tips
*   **Custom Domain:** You can add a domain like `buddy.bino.com` in "Domain Settings".
*   **HTTPS:** Netlify provides free SSL automatically.
