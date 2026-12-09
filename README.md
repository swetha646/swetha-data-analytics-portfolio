# 🌟 Swetha P - Personal Portfolio Website

A modern, responsive, and professional personal portfolio website designed for a **Data Analyst / Computer Science Student / Fresher**. 

Built with **HTML5, CSS3, Bootstrap 5, and JavaScript**, featuring a clean, modern professional **dark Data Analytics portfolio theme** with deep slate backgrounds, soft white text, muted teal accents, subtle borders, smooth scrolling, interactive cards, and dynamic JavaScript effects.

---

## 📸 Preview Highlights

- **Modern Dark Data Analytics Aesthetic**: Deep slate backgrounds, soft white text, muted teal accents, subtle borders, and restrained hover effects.
- **Hero Section**: Dynamic typewriter text effect rotating between:
  - Data Analyst
  - BI Analyst
  - Power BI Developer
  - Python & SQL Developer
  - AI & Analytics Explorer
- **Professional Portrait**: Displayed with professional portrait crop, rounded corners, subtle styling, and responsive mobile/desktop layout.
- **About Me**: Professional introduction, career goals, core competencies (Exploratory Analysis, BI Dashboards, Database Querying, AI in Data Analytics), and fitted email & contact meta cards.
- **Skills Matrix**: Clean, modern skill cards categorized into Data Analytics & BI (Tableau, Power BI, SQL, Advanced Excel), Programming (Python, Pandas, NumPy, Matplotlib/Seaborn), and Web/Tools, without arbitrary percentage bars.
- **Featured Projects**:
  1. *AI Powered Blogging Application with Speech-to-Text, NLP, and 16 Project Screenshots* (GitHub: [swetha646/AI-powered-blog-app](https://github.com/swetha646/AI-powered-blog-app))
  2. *House Prices Exploratory Data Analysis (EDA)*
  3. *E-Commerce Sales Performance EDA & Dashboard*
- **Interactive Modals**: Detailed popups for each project featuring methodology, insights, and tech stacks.
- **Education & Experience Timeline**: Clean chronological layout for B.Tech degree, internship experience at Softroniics, and higher secondary school education.
- **Contact & Social Profiles**: Direct email integration, plus connected links to [GitHub (swetha646)](https://github.com/swetha646) and [LinkedIn (swethadataanalyst)](https://www.linkedin.com/in/swethadataanalyst/).
- **Mobile Responsive**: Tested across smartphone, tablet, and desktop viewports.

---

## 📁 File Structure

```text
portfolio/
├── index.html                  # Main semantic HTML5 structure with Bootstrap 5
├── style.css                   # Custom CSS3 styling, animations, tokens, & dark theme
├── script.js                   # JavaScript logic (typewriter, nav scroll, form validation)
├── README.md                   # Documentation, customization guide & setup instructions
└── assets/
    └── images/
        ├── swetha_p_Resume.pdf # Resume linked from the homepage
        ├── profile.jpg         # Profile avatar placeholder
        ├── project-ai-blog.jpg # Mockup for AI Blogging project
        ├── project-house-prices.jpg # Mockup for House Prices EDA
        └── project-ecommerce-eda.jpg # Mockup for E-Commerce EDA
```

---

## 🚀 How to Run & Preview the Website

You can preview this website instantly using any of the following methods:

### Method 1: Direct Browser Opening (No Installation Required)
1. Open your File Explorer and navigate to the project directory:  
   `c:\Users\USER\Downloads\portfolio`
2. Double-click on **`index.html`**.
3. It will open directly in Google Chrome, Microsoft Edge, Firefox, or Safari!

### Method 2: Python Local Server (Recommended for local testing)
If you have Python installed:
1. Open PowerShell or Terminal in the `portfolio` folder.
2. Run:
   ```powershell
   python -m http.server 8000
   ```
3. Open your browser and visit: `http://localhost:8000`

### Method 3: VS Code / Antigravity IDE Live Server
1. In the IDE, right-click on `index.html`.
2. Select **"Open with Live Server"**.
3. Changes will automatically refresh in real-time as you edit.

---

## 🎨 How to Customize for Beginners & Students

This project was built with clean, well-commented code so you can easily replace Swetha's information with your own:

### 1. Change Name & Job Title
* Open `index.html`:
  * Search for `SWETHA P` or `<span class="brand-name">` in the navbar to change the logo name and icon (`fa-chart-simple`).
* Open `script.js`:
  * Look for the `roles` array around line 20:
    ```javascript
    const roles = [
      'Data Analyst',
      'BI Analyst',
      'Power BI Developer',
      'Python & SQL Developer',
      'AI & Analytics Explorer'
    ];
    ```
  * Replace these strings with your own titles (e.g. `FRONTEND DEVELOPER`, `DATA SCIENTIST`).

### 2. Replace the Profile Picture, Resume & Project Images
* Replace `assets/images/profile.jpg` with your own square photo (`.jpg` or `.png`).
* Replace `assets/images/swetha_p_Resume.pdf` with your own resume PDF to update the homepage Resume button.
* Replace the project images in `assets/images/` with screenshots of your own apps or Jupyter notebooks.

### 3. Add or Modify Skills
* Open `index.html` and scroll down to `<section id="skills">`.
* Skills are organized into clean modern cards (`.skill-card-item`). You can easily update the title (`.skill-item-title`), description (`.skill-item-desc`), or add new technologies.
* Icon classes use Font Awesome (e.g., `fa-brands fa-python`, `fa-solid fa-chart-column` for Tableau). You can search for free icons at [fontawesome.com/icons](https://fontawesome.com/icons).

### 4. Connect the Contact Form to Send Real Emails
The contact form comes with client-side JavaScript validation. To receive messages directly in your email inbox without building a complex backend server:
1. Sign up for a free account at [Formspree.io](https://formspree.io) or [Web3Forms](https://web3forms.com).
2. Create a new form and copy your endpoint URL (e.g. `https://formspree.io/f/xyzabq`).
3. In `index.html`, update `<form id="contactForm">` to:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Submissions will now be delivered straight to your email!

---

## 🌐 Free Deployment Options

When you are ready to publish your portfolio online for recruiters:
1. **GitHub Pages (Free)**:
   - Create a GitHub repository named `portfolio`.
   - Push these files to GitHub.
   - Go to **Settings > Pages > Branch: main / root** and click Save.
   - Your website will be live at `https://yourusername.github.io/portfolio`.
2. **Netlify or Vercel (Free)**:
   - Drag and drop your project folder onto [Netlify Drop](https://app.netlify.com/drop) for an instant live URL.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic web markup (`<nav>`, `<section>`, `<article>`, `<footer>`).
- **CSS3**: Custom variables, responsive design, glassmorphism, flexbox & grid.
- **Bootstrap 5.3.3**: Layout utilities, responsive navbar, modal dialogs, and progress bars.
- **JavaScript (ES6+)**: Typewriter animation, scroll detection, mobile navigation handlers, and form validation.
- **Google Fonts**: Plus Jakarta Sans & Poppins.
- **Font Awesome 6.5**: High quality scalable vector icons.

---

*Crafted with precision for student workshops, hackathons, and professional portfolio showcases.*
