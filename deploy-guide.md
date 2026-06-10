# GitHub Deployment & Configuration Guide

This guide details the steps to initialize a Git repository, push the portfolio code to GitHub, activate **GitHub Pages**, set up a custom domain, and enforce HTTPS encryption.

---

## 🛠️ Step 1: Git Repository Initialization

Open your terminal or command prompt in the root of your project directory (`d:\tbml\riyas\Portfolio`) and execute the following commands:

```bash
# Initialize a local Git repository
git init

# Stage all project files
git add .

# Create your initial commit
git commit -m "Initial portfolio website"

# Rename the default branch to 'main'
git branch -M main

# Add the link to your GitHub repository (replace 'username' with your actual GitHub username)
git remote add origin https://github.com/username/riyas-portfolio.git

# Push the local main branch to remote origin
git push -u origin main
```

---

## 🌐 Step 2: Deploying to GitHub Pages

Once your code is pushed to GitHub:

1. Open your web browser and navigate to your GitHub repository: `https://github.com/username/riyas-portfolio`.
2. Click on the **Settings** tab located at the top navigation bar of the repository page.
3. In the left-hand sidebar menu, scroll down to the **Code and automation** section and click on **Pages**.
4. Under the **Build and deployment** section:
   - For **Source**, select **Deploy from a branch**.
   - Under **Branch**, click the dropdown and select `main`.
   - Leave the folder path dropdown as `/ (root)`.
   - Click the **Save** button.
5. Wait 1-2 minutes. Refresh the page, and GitHub will provide a notification bar with your live website URL, usually:
   `https://username.github.io/riyas-portfolio/`

---

## 🔒 Step 3: Custom Domain & HTTPS Setup

If you want to use your own domain (e.g., `portfolio.riyas.com` or `riyas.com`):

### 1. Configure GitHub settings
- On the same **Pages** settings page, scroll down to the **Custom domain** input field.
- Type your domain name (e.g., `portfolio.riyas.com`) and click **Save**.
- This will automatically create a `CNAME` file in your main branch.

### 2. Configure DNS Records with your Domain Registrar (e.g., GoDaddy, Namecheap)
Add one of the following configurations:

- **For Apex Domains** (e.g., `riyas.com`), point four **A Records** to GitHub Pages IP addresses:
  ```text
  185.199.108.153
  185.199.109.153
  185.199.110.153
  185.199.111.153
  ```
- **For Subdomains** (e.g., `portfolio.riyas.com`), add a **CNAME Record** pointing to your default GitHub Pages URL:
  ```text
  Host/Name: portfolio
  Target/Value: username.github.io
  ```

### 3. Enforce HTTPS Encryption
- Back in the GitHub **Pages** settings menu, wait until the DNS check completes.
- Check the box next to **Enforce HTTPS** to ensure all traffic is encrypted with an SSL certificate. This is highly recommended to align with the cyber security theme of the site.
