# Mehul Meshram - Personal Portfolio

A premium, modern, and highly customizable personal portfolio website built with HTML5, CSS3, and Vanilla JavaScript. 

This portfolio is designed to showcase a "Student Developer, Builder, and Lifelong Learner" aesthetic without requiring a complex frontend framework or backend server.

## Features

- **No Frameworks:** Built entirely with vanilla web technologies for maximum performance and easy hosting.
- **Dark / Light Mode:** Fully implemented theme switching with `localStorage` memory.
- **Dynamic Content Architecture:** All personal information, projects, and skills are managed in a single `portfolioData` object inside `script.js`.
- **Responsive Design:** Mobile-first approach using Flexbox and CSS Grid.
- **Micro-interactions:** Smooth scroll reveals, hover effects, typing animations, and statistics counters.
- **Accessible:** Semantic HTML and mindful contrast ratios.

---

## How to Run Locally

You do not need Node.js, npm, or any build tools to run this portfolio.

1. Clone or download this repository.
2. Open the folder.
3. Double-click on `index.html` to open it in your browser.
4. For the best experience (to prevent CORS issues with local fonts/assets if any arise in the future), use a local server like the "Live Server" extension in VS Code.

---

## How to Customize Your Information

**CRITICAL:** All your personal data is stored in one place. You DO NOT need to edit the HTML to update your text, projects, or skills.

1. Open `script.js` in your code editor.
2. Locate the `portfolioData` object at the very top of the file.
3. Replace the `[ADD ...]` placeholders with your actual information.

### 1. Update Basic Info & Links
```javascript
const portfolioData = {
    // ...
    email: "your.email@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    resume: "assets/Mehul-Meshram-Resume.pdf", // Ensure you place your PDF here
    // ...
};
```

### 2. Update Education
```javascript
    education: {
        degree: "B.Tech in Computer Science",
        college: "Your College Name",
        university: "Your University",
        location: "City, State",
        duration: "2022 - 2026"
    },
```

### 3. Add or Remove a Project
Scroll down to the `projects` array in `script.js`. To add a new project, copy an existing object block and paste it inside the array. Update the ID and details:
```javascript
    projects: [
        // ... existing projects ...
        {
            id: 4,
            title: "New Project Name",
            category: "WEB DEVELOPMENT",
            description: "A short description of what it does.",
            technologies: ["React", "Tailwind", "Firebase"],
            image: "assets/images/your-project-image.jpg",
            github: "https://github.com/...",
            live: "https://your-live-link.com",
            details: {
                problem: "...",
                solution: "...",
                contribution: "...",
                challenges: "...",
                learning: "..."
            }
        }
    ]
```

### 4. Update Colors (Optional)
If you wish to change the electric cyan accent color or the background shades, open `style.css` and locate the `:root` variables at the top:
```css
:root {
    --accent: #00f0ff; /* Change this hex code */
    /* ... */
}
```

---

## Adding Your Resume

1. Name your resume PDF exactly `Mehul-Meshram-Resume.pdf`.
2. Create an `assets` folder in the root directory.
3. Inside `assets`, place your PDF file.
4. The buttons on the website will automatically link to it based on the path in `script.js`.

---

## Deployment

Because this is a static site, you can host it for free on any platform that supports static HTML hosting.

### Deploying to GitHub Pages
1. Create a new public repository on GitHub.
2. Upload all the files (`index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder) to the repository.
3. Go to the repository **Settings**.
4. Navigate to **Pages** on the left sidebar.
5. Under "Build and deployment", set the Source to **Deploy from a branch**.
6. Select the `main` (or `master`) branch and the `/ (root)` folder.
7. Click **Save**. Your site will be live at `https://yourusername.github.io/repository-name/` within a few minutes.

### Deploying to Vercel or Netlify
1. Log in to Vercel or Netlify.
2. Connect your GitHub account and select your repository.
3. Leave the build commands blank (since there is no build step).
4. Click **Deploy**.
# Mehul-Portfolio
