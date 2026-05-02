# Amazon Nova Forge Developer Portal - Project Structure

## Directory Structure

```
forge_git_pages/
├── index.html                          # Main landing page - Access and Setup guide
├── developer-guide.html                # Overview of Nova Forge capabilities
├── demos.html                          # Demo projects and video tutorials
├── sdk-reference.html                  # Complete SDK API reference
├── resources.html                      # Additional learning resources
├── pre-training.html                   # Pre-training and mid-training guide
├── supervised-fine-tuning.html         # Supervised fine-tuning guide
├── reinforcement-learning.html         # RLHF guide
├── responsible-ai.html                 # Responsible AI toolkit documentation
│
├── assets/
│   ├── css/
│   │   ├── style.css                  # Main stylesheet with all core styles
│   │   └── demos.css                  # Demo page specific styles (deprecated - merged into style.css)
│   │
│   ├── js/
│   │   └── main.js                    # JavaScript for interactive features
│   │
│   └── images/                        # Image assets directory (to be populated)
│       ├── aws-logo.png               # AWS logo for header
│       ├── demo-thumbnails/           # Demo video thumbnails
│       └── screenshots/               # Documentation screenshots
│
├── _config.yml                         # Jekyll configuration for GitHub Pages
├── Gemfile                            # Ruby dependencies for Jekyll
├── .gitignore                         # Git ignore rules
├── README.md                          # Project documentation and setup guide
└── PROJECT_STRUCTURE.md               # This file - detailed structure reference
```

## Page Overview

### Core Pages

#### 1. index.html (Access and Setup)
**Purpose:** Primary landing page with onboarding steps
**Content:**
- Step 1: Check prerequisites
  - Nova Forge subscription process
  - IAM permissions and tags
  - Other prerequisites
- Step 2: Getting Nova Forge documents
  - CLI installation via S3
- Step 3: Subscribe to Nova Forge
  - Quick summary and detailed guide
  - Two subscription options
- Step 4: Set up HyperPod infrastructure
  - Workshop links
- Content moderation settings

**Target Audience:** New users setting up Nova Forge for the first time

#### 2. developer-guide.html (Developer Guide Overview)
**Purpose:** High-level overview and navigation hub
**Content:**
- What is Nova Forge
- Key capabilities overview
- Getting started paths (first-time vs experienced)
- Training workflow summaries
- Platform features
- Resource links

**Target Audience:** All developers seeking an overview

#### 3. demos.html (Demos and Examples)
**Purpose:** Hands-on learning through examples
**Content:**
- Quickstart tutorials (3 cards)
- Fine-tuning examples (3 cards)
- RLHF workflows (2 cards)
- Advanced use cases (3 cards)
- GitHub repository link
- Video tutorial placeholders
- Code sample links

**Target Audience:** Developers who learn by doing

#### 4. sdk-reference.html (SDK Reference)
**Purpose:** Complete API documentation
**Content:**
- Installation instructions
- Client configuration
- Training APIs with code examples
- Checkpoint management
- Deployment APIs
- Monitoring and logging
- Code examples in Python

**Target Audience:** Developers building programmatic integrations

#### 5. resources.html (Additional Resources)
**Purpose:** External links and learning materials
**Content:**
- Official AWS documentation links
- Workshop materials
- GitHub repositories
- Community forums and social media
- AWS Support links
- Additional learning resources

**Target Audience:** Users seeking deeper knowledge or support

### Guide Pages

#### 6. pre-training.html
**Purpose:** Pre-training and mid-training documentation
**Status:** Placeholder structure created
**To be added:**
- Data preparation details
- Configuration options
- Training job instructions
- Best practices

#### 7. supervised-fine-tuning.html
**Purpose:** Supervised fine-tuning documentation
**Status:** Placeholder structure created
**To be added:**
- Use case examples
- Data format requirements
- Hyperparameter guidance
- Evaluation methods

#### 8. reinforcement-learning.html
**Purpose:** RLHF documentation
**Status:** Placeholder structure created
**To be added:**
- RLHF process details
- Preference data collection
- Reward model training
- RL optimization

#### 9. responsible-ai.html
**Purpose:** Responsible AI toolkit documentation
**Status:** Placeholder structure created
**To be added:**
- Content moderation configuration
- Bias detection tools
- Explainability methods
- Privacy protection

## CSS Architecture

### style.css
**Sections:**
1. CSS Variables (theme colors)
2. Reset and base styles
3. Header navigation
4. Main content layout (3-column grid)
5. Left sidebar navigation
6. Main article content
7. Right sidebar (table of contents)
8. Typography (h1-h4, lists, paragraphs)
9. Code examples and syntax highlighting
10. Info boxes and callouts
11. Two-column layouts
12. Footer sections
13. Demo page styles (cards, tags, video placeholders)
14. Resource page styles
15. Responsive design breakpoints
16. Scrollbar styling

**Design System:**
- Primary color: AWS Orange (#FF9900)
- Dark background: #232F3E
- Text: #16191F (primary), #687078 (secondary)
- Links: #0073BB
- Border: #D5DBDB

### demos.css
**Status:** Deprecated - content merged into style.css
**Can be removed in future cleanup**

## JavaScript Features (main.js)

1. **Smooth Scrolling:** Anchor links scroll smoothly with offset for fixed header
2. **Copy to Clipboard:** Code blocks have copy button functionality
3. **TOC Highlighting:** Right sidebar highlights current section on scroll
4. **Expandable Menus:** Left sidebar menu items expand/collapse
5. **Search Placeholder:** Search box with placeholder functionality

## Configuration Files

### _config.yml (Jekyll)
- Site metadata
- GitHub Pages settings
- Plugin configuration
- SEO settings

### Gemfile (Ruby)
- Jekyll version
- GitHub Pages gem
- SEO and sitemap plugins

### .gitignore
- Jekyll build artifacts
- Ruby/Node dependencies
- OS-specific files
- IDE configurations

## Content Status

### ✅ Complete
- Main landing page (index.html)
- Navigation structure
- CSS framework
- JavaScript interactivity
- README and documentation
- Project structure

### 🚧 Placeholder/To Be Completed
- Pre-training guide content
- Fine-tuning guide content
- RLHF guide content
- Responsible AI guide content
- Video tutorial embeds
- Code example links (point to GitHub)
- Image assets (AWS logo, screenshots)
- Search functionality implementation

### 📋 Future Enhancements
- Interactive code playground
- Search with indexing
- User authentication for personalized content
- Feedback widget
- Analytics integration
- Dark mode toggle
- Multi-language support
- PDF export functionality

## Navigation Flow

```
Header Nav (Global)
├── Developer guide → developer-guide.html
├── SDK reference → sdk-reference.html
├── Demos → demos.html
└── Resources → resources.html

Left Sidebar (Contextual)
├── Access and setup → index.html
├── Pre-training and mid-training → pre-training.html
├── Supervised fine-tuning → supervised-fine-tuning.html
├── Reinforcement learning → reinforcement-learning.html
└── Responsible AI toolkit → responsible-ai.html

Right Sidebar (On this page)
└── Auto-generated TOC based on h2 sections
```

## Component Library

### Reusable Components

1. **Info Box**
   - Yellow background for important notes
   - Orange left border
   - Used for warnings and key information

2. **Code Example**
   - Header with language tag
   - Copy button
   - Syntax highlighting background
   - Horizontal scroll for long code

3. **Two-Column Layout**
   - Option boxes for different paths
   - Used for alternative workflows
   - "Continue" links at bottom

4. **Demo Card**
   - Video/code placeholder
   - Title and description
   - Tags for categorization
   - Action link at bottom

5. **Resource Item**
   - Icon in heading
   - Description text
   - Call-to-action link

## Responsive Breakpoints

- **Desktop:** 1200px+ (3-column layout)
- **Tablet:** 768px - 1199px (2-column layout)
- **Mobile:** < 768px (single column, collapsible nav)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## Accessibility Features

- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text placeholders for images
- Keyboard navigation support
- ARIA labels (to be added)
- Color contrast compliance
- Focus indicators

## Performance Considerations

- Minimal external dependencies
- Optimized CSS (no preprocessors needed)
- Vanilla JavaScript (no jQuery)
- Lazy loading for images (to be implemented)
- Minification for production (recommended)

## Deployment

### GitHub Pages Setup
1. Push to GitHub repository
2. Enable Pages in Settings
3. Source: main branch, root directory
4. Custom domain (optional)
5. Enforce HTTPS

### Build Process
- Jekyll builds automatically on push
- No build step required for basic deployment
- Optional: pre-build with `jekyll build` for testing

## Maintenance Tasks

### Regular Updates
- [ ] Review and update code examples monthly
- [ ] Test all external links quarterly
- [ ] Update SDK reference with new API versions
- [ ] Add new demos as they become available
- [ ] Monitor user feedback and GitHub issues

### Content Ownership
- Landing page: DevRel team
- Developer guides: Documentation team
- SDK reference: SDK team
- Demos: Solutions Architects
- Resources: Community team

## Analytics (Future)

Recommended tracking:
- Page views by section
- Most popular demos
- Search queries
- External link clicks
- Time on page
- User journey flow

## Contributing Guidelines

See README.md for:
- Branch strategy
- Pull request process
- Style guide
- Testing requirements
- Review process

---

**Last Updated:** May 2026  
**Version:** 1.0.0  
**Maintained by:** AWS Nova Forge Documentation Team
