
![image alt](https://github.com/Y-Vishanth/Static-Website/blob/1e089995d97e45443ac718f83cfb35b4cff948c6/Balance%20bridge.jpeg)
---


# Balance Bridge – Static Website Deployment with GitHub Actions & AWS

## 🚀 Project Overview
This project demonstrates a production‑ready static website deployment pipeline using:
- **GitHub Actions** for CI/CD
- **AWS S3** for hosting
- **AWS CloudFront** for global content delivery

The pipeline ensures that every code push to the `dev` branch automatically updates the website and refreshes caches worldwide.

---

## 🛠️ Steps Implemented

### 1. Branch Management
- Created `main` (production) and `dev` (development) branches.
- Merged changes via pull requests for clean history.

### 2. GitHub Actions Workflow
- Added `.github/workflows/deploy.yml`.
- Configured to trigger on **push to `dev` branch**.
- Steps:
  1. Checkout repository.
  2. Configure AWS credentials.
  3. Sync files to S3 bucket.
  4. Invalidate CloudFront cache.

### 3. AWS Setup
- **S3 Bucket**: `balance-bridge-site`
  - Stores static website files (`index.html`, `assets/`).
- **CloudFront Distribution**: `EB1BFFRBVUZG0`
  - Serves content globally.
  - Configured with S3 website endpoint as origin.
  - Default root object set to `index.html`.

### 4. Secrets Management
- Stored credentials securely in GitHub Secrets:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `AWS_REGION`

### 5. CI/CD Pipeline Test
- Pushed changes to `dev`.
- GitHub Actions ran successfully.
- Files synced to S3.
- CloudFront cache invalidated.
- Website accessible via CloudFront URL.

---

## 🧰 Tech Stack
- **Version Control**: Git + GitHub  
- **CI/CD**: GitHub Actions  
- **Cloud Hosting**: AWS S3  
- **Content Delivery Network (CDN)**: AWS CloudFront  
- **IAM**: AWS Identity & Access Management (for secure credentials)  

---

## ✅ Expected Outcome
- Static website accessible via CloudFront URL.  
- Automated deployment pipeline triggered on every code push.  
- Changes reflected globally after cache invalidation.  

---

## 👨‍💻 Author
- **Name**: Vishanth  
- **GitHub**: [Y-Vishanth](https://github.com/Y-Vishanth)  

---

## 📥 How to Clone & Run Locally

Follow these steps to clone and work with the repo locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Y-Vishanth/balance-bridge.git
   ```

2. **Navigate into the project folder**
   ```bash
   cd balance-bridge
   ```

3. **Check branches**
   ```bash
   git branch -a
   ```
   - `main` → production branch  
   - `dev` → development branch  

4. **Switch to dev branch for changes**
   ```bash
   git checkout dev
   ```

5. **Make changes locally**  
   - Edit `index.html` or files inside `assets/`.

6. **Commit and push changes**
   ```bash
   git add .
   git commit -m "Updated site content"
   git push origin dev
   ```

7. **Deployment happens automatically**  
   - GitHub Actions runs the pipeline.  
   - Files sync to S3.  
   - CloudFront cache invalidates.  
   - Updated site is live globally.  

---


