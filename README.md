# Akhil N K - Premium Portfolio Website

A modern, recruiter-focused portfolio website built with React, Vite, Framer Motion, and Tailwind CSS. Featuring glassmorphism UI, cybersecurity-inspired design, and dynamic GitHub integration.

## Features

✨ **Modern Design**
- Dark theme with glassmorphism UI
- Cybersecurity-inspired aesthetic
- Responsive design (mobile, tablet, desktop)
- Smooth page transitions and animations

🎯 **Interactive Components**
- Animated hero section with floating elements
- Project showcase with category filtering
- Floating contact button with multiple options
- Dynamic GitHub profile integration
- Skill proficiency bars
- Education & achievements timeline

💻 **Technical Features**
- No fake data - all real projects and statistics
- Dynamic GitHub stats fetching
- SEO optimized
- Fully responsive layout
- Performance optimized
- Accessibility compliant

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd akhil-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The site will open automatically at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Customization

### Update Resume Link
Edit `src/data/portfolio.js` and update the `resumeUrl` variable with your Google Drive or hosting link:
```javascript
export const resumeUrl = "https://your-resume-url.com/resume.pdf";
```

### Update Contact Information
Edit `src/data/portfolio.js` `contact` object:
```javascript
export const contact = {
  email: "your-email@example.com",
  phone: "+91XXXXXXXXXX",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  github_username: "yourusername"
};
```

### Modify Project Data
Update projects in `src/data/portfolio.js`:
- Add/remove projects
- Update technologies
- Change demo links and GitHub repositories
- Update project categories

### Customize Colors
Edit CSS variables in `src/styles/index.css`:
```css
:root {
  --color-primary: #00d4ff;
  --color-accent: #7c3aed;
  /* ... other variables */
}
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Top navigation bar
│   ├── Hero.jsx           # Hero section
│   ├── About.jsx          # About & Education
│   ├── Skills.jsx         # Skills section
│   ├── Projects.jsx       # Project showcase
│   ├── Experience.jsx     # Work experience & GitHub stats
│   ├── FloatingContact.jsx # Floating contact button
│   └── Footer.jsx         # Footer section
├── data/
│   └── portfolio.js       # All portfolio data
├── styles/
│   └── index.css         # Global styles & design system
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **CSS3** - Styling & glassmorphism effects

## Features Breakdown

### Hero Section
- Animated intro text
- CTA buttons (Resume, Projects, Contact)
- Social links (GitHub, LinkedIn)
- Floating animated element

### About Section
- Education timeline
- Achievement cards
- Statistics overview

### Skills Section
- Categorized skills
- Skill cards with hover effects
- Proficiency bars with animation

### Projects Section
- Project cards with hover animations
- Category filtering
- Technology tags
- GitHub & Demo links
- Unique icons per project

### Experience Section
- Work experience details
- Real GitHub stats integration
- Repository count
- Followers/Following data

### Floating Contact
- Expandable contact menu
- Multiple contact options (Email, Phone, LinkedIn, GitHub)
- Smooth animations

### Footer
- Quick navigation links
- Featured projects
- Social media links
- Scroll to top button

## GitHub Integration

The portfolio fetches real GitHub statistics automatically:
- Public repositories count
- Followers count
- Following count
- User avatar and bio

No API key required - uses public GitHub API.

## Deployment

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages
```bash
npm run build
# Then push the dist folder to gh-pages branch
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized animations with Framer Motion
- Lazy loading with intersection observers
- Minified and bundled by Vite
- CSS Grid & Flexbox for efficient layouts
- Mobile-first responsive design

## Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast compliance
- Readable font sizes

## License

© 2024 Akhil N K. All rights reserved.

## Support

For issues, suggestions, or contributions, please contact via:
- Email: akhilnk239@gmail.com
- GitHub: https://github.com/akhilstokes
- LinkedIn: https://www.linkedin.com/in/akhil-n-k-/

---

Built with ❤️ by Akhil N K
