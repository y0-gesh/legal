# Synthex Apps – Central Legal & Privacy Policies Hub

Centralized legal repository hosting privacy policies, terms of service, and user data deletion disclosures for mobile applications developed by **Synthex Apps**.

Hosted with permanent static hosting on **GitHub Pages**.

---

## 🌐 Live URL Structure

When deployed to GitHub Pages (or on a custom domain), each app has clean, predictable, and compliant URLs for Google Play Console and Apple App Store submissions:

| Application | Privacy Policy URL | Terms of Service URL | Data Deletion URL |
| :--- | :--- | :--- | :--- |
| **Portal Hub** | `/` | — | — |
| **Outlexa** | `/outlexa/` | `/outlexa/terms/` | `/outlexa/data-deletion/` |
| **Game of Cards** | `/game-of-cards/` | `/game-of-cards/terms/` | `/game-of-cards/data-deletion/` |
| **Dare Together** | `/dare-together/` | `/dare-together/terms/` | `/dare-together/data-deletion/` |

> If your GitHub Pages URL is `https://username.github.io/Privacy_Policies/`, the Outlexa policy will be available at:  
> `https://username.github.io/Privacy_Policies/outlexa/`

---

## ⚡ Key Architectural Advantages

1. **One Central Place to Maintain (Single Source of Truth):**
   - Developer contact info, support email, company name, and jurisdiction are maintained in [`_config.yml`](file:///Users/yogesh/Development/Established/Privacy_Policies/_config.yml).
   - Standard security practices and GDPR/Google Play deletion disclosures are written once in [`_includes/`](file:///Users/yogesh/Development/Established/Privacy_Policies/_includes/).
   - Any update automatically cascades across all policies simultaneously.

2. **Clean & Predictable URLs for App Store Review:**
   - Powered by Jekyll's `permalink: pretty` and folder structure (`/outlexa/`, `/game-of-cards/`, `/dare-together/`).
   - App stores require public, non-editable URLs for both Privacy Policy and Account/Data Deletion.

3. **Permanent, Free, Fast Static Hosting:**
   - Deploys automatically on push via GitHub Pages and GitHub Actions.
   - 100% uptime with no servers, subscriptions, or database dependencies.

4. **Print & PDF Ready:**
   - Every policy page includes a print stylesheet and a one-click **"Print / Save as PDF"** button for compliance archiving and legal reviews.

---

## 🚀 How to Enable GitHub Pages (One-Time Setup)

1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Initialize Synthex Apps legal & privacy portal"
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```
2. In your GitHub repository:
   - Navigate to **Settings > Pages**.
   - Under **Build and deployment > Source**, select:
     - **GitHub Actions** (recommended — uses the included automated workflow in `.github/workflows/deploy.yml`), OR
     - **Deploy from a branch** (`main` / root).
3. (Optional) If you are using a project repository (e.g. `https://username.github.io/Privacy_Policies/`), check `_config.yml` and set `baseurl`:
   ```yaml
   baseurl: "/Privacy_Policies"
   ```
   *(If you use a custom domain or user page `username.github.io`, leave `baseurl: ""` empty).*

---

## 📁 Repository Directory Structure

```
├── _config.yml                    # Global site & developer settings (Synthex Apps, emails)
├── _includes/
│   ├── head.html                  # HTML head, typography, SEO metadata
│   ├── header.html                # Sticky navigation header
│   ├── footer.html                # Shared footer with quick links & copyright
│   ├── developer_info.html        # Centralized contact and publisher info
│   ├── security_boilerplate.html  # Shared data protection and security standards
│   └── data_deletion_boilerplate.html # Shared user rights and deletion procedures
├── _layouts/
│   ├── default.html               # Base layout
│   └── policy.html                # Policy document layout with metadata header & tabs
├── assets/
│   └── css/
│       └── style.css              # Modern, responsive, dark/light ready CSS
├── index.html                     # Portal homepage listing all Synthex Apps
├── outlexa/
│   ├── index.md                   # Outlexa Privacy Policy (URL: /outlexa/)
│   ├── terms.md                   # Outlexa Terms of Service (URL: /outlexa/terms/)
│   └── data-deletion.md           # Outlexa Data Deletion Guide (URL: /outlexa/data-deletion/)
├── game-of-cards/
│   ├── index.md                   # Game of Cards Privacy Policy (URL: /game-of-cards/)
│   ├── terms.md                   # Game of Cards Terms (URL: /game-of-cards/terms/)
│   └── data-deletion.md           # Game of Cards Data Deletion (URL: /game-of-cards/data-deletion/)
├── dare-together/
│   ├── index.md                   # Dare Together Privacy Policy (URL: /dare-together/)
│   ├── terms.md                   # Dare Together Terms (URL: /dare-together/terms/)
│   └── data-deletion.md           # Dare Together Data Deletion (URL: /dare-together/data-deletion/)
└── .github/workflows/
    └── deploy.yml                 # Automated GitHub Pages CI/CD workflow
```

---

## ➕ How to Add a New App (Under 1 Minute)

When you're ready to launch a new app (e.g., `focus-flow`):

1. **Create the app folder:**
   ```bash
   mkdir focus-flow
   ```

2. **Add `focus-flow/index.md`:**
   ```markdown
   ---
   layout: policy
   title: Privacy Policy for Focus Flow
   app_name: Focus Flow – Pomodoro & Habit Tracker
   app_slug: focus-flow
   package_name: com.synthexapps.focusflow
   doc_type: Privacy Policy
   effective_date: December 1, 2026
   ---

   ## 1. Overview
   [Add app-specific permissions or details here...]

   ## 2. Security Practices
   {% include security_boilerplate.html %}

   ## 3. Data Deletion
   {% include data_deletion_boilerplate.html %}
   ```

3. **Add the app card in `index.html`** so it appears on the main portal directory.

4. **Commit and push:**
   ```bash
   git add . && git commit -m "Add Focus Flow policies" && git push
   ```
   GitHub Pages builds and publishes `https://<domain>/focus-flow/` automatically!

---

## 🛠️ Updating Shared Boilerplate

Need to change your support email, developer name, or update standard data security disclaimers?
- **Update developer contact / name:** Edit [`_config.yml`](file:///Users/yogesh/Development/Established/Privacy_Policies/_config.yml).
- **Update security standards:** Edit [`_includes/security_boilerplate.html`](file:///Users/yogesh/Development/Established/Privacy_Policies/_includes/security_boilerplate.html).
- **Update account deletion policy:** Edit [`_includes/data_deletion_boilerplate.html`](file:///Users/yogesh/Development/Established/Privacy_Policies/_includes/data_deletion_boilerplate.html).

All app policies immediately inherit the update across the entire portal.
