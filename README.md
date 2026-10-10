# 🌟 Swetha P - Personal Portfolio Website

A modern, responsive, and professional personal portfolio website designed for a **Data Analyst / Computer Science Student / Fresher**. 

Built with **HTML5, CSS3, Bootstrap 5, and JavaScript**, featuring a sleek **dark theme** with glowing purple and cyan accents, smooth scrolling, interactive cards, floating badges, and dynamic JavaScript effects.

---

## 📸 Preview Highlights

- **Dark Mode Aesthetic**: Deep dark base (`#090a10`) with vibrant purple and cyan accents.
- **Hero Section**: Dynamic typewriter text effect (`DATA ANALYST`, `BI SPECIALIST`, etc.), glowing status badge, CTA buttons, and floating tech badges.
- **About Me**: Professional introduction, career goals, core competencies, and quick metric counters.
- **Skills Matrix**: Categorized technical skills (Data Analytics, Programming, Web Basics) with animated progress indicators and customizable tags.
- **Featured Projects**:
  1. *AI Powered Blogging Application with NLP and Voice Features*
  2. *House Prices Exploratory Data Analysis (EDA)*
  3. *E-Commerce Sales Performance EDA & Dashboard*
- **Interactive Modals**: Detailed popups for each project featuring methodology, insights, and tech stacks.
- **Education & Experience Timeline**: Clean chronological layout for B.Tech degree, internship experience at Softroniics, and higher secondary school education.
- **Contact Section**: Two-column layout with direct contact cards, interactive validated form, and clear instructions on connecting a backend service.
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
  * Look for the `roles` array around line 18:
    ```javascript
    const roles = [
      'DATA ANALYST',
      'BI SPECIALIST',
      'PYTHON ENTHUSIAST',
      'SQL & EDA EXPERT'
    ];
    ```
  * Replace these strings with your own titles (e.g. `FRONTEND DEVELOPER`, `DATA SCIENTIST`).

### 2. Replace the Profile Picture & Project Images
* Replace `assets/images/profile.jpg` with your own square photo (`.jpg` or `.png`).
* Replace the project images in `assets/images/` with screenshots of your own apps or Jupyter notebooks.

### 3. Add or Modify Skills
* Open `index.html` and scroll down to `<section id="skills">`.
* Update the skill names, percentage values (`style="width: 85%"`), and icons.
* Icon classes use Font Awesome (e.g., `fa-brands fa-python`, `fa-solid fa-database`). You can search for free icons at [fontawesome.com/icons](https://fontawesome.com/icons).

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
