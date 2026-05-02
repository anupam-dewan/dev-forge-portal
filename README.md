# Amazon Nova Forge Developer Portal

Welcome to the Amazon Nova Forge Developer Portal repository. This site serves as the centralized hub for developers working with Amazon Nova Forge.

## Overview

Amazon Nova Forge is a comprehensive platform for training, fine-tuning, and deploying custom AI models. This developer portal provides:

- **Step-by-step tutorials** for getting started with Nova Forge
- **Comprehensive SDK documentation** for programmatic access
- **Code examples and demos** demonstrating best practices
- **Video walkthroughs** for visual learners
- **Curated resource links** to official AWS documentation and community content

## Purpose

Currently, Nova Forge documentation and resources are scattered across multiple locations. This portal consolidates that information into a single, coherent user journey that:

1. Reduces onboarding friction for new developers
2. Provides a clear, opinionated path through available resources
3. Focuses on practical, hands-on content
4. Complements (not replaces) existing AWS documentation

## Repository Structure

```
forge_git_pages/
├── index.html                  # Main landing page (Access and Setup)
├── developer-guide.html        # Developer guide overview
├── demos.html                  # Demo projects and video tutorials
├── sdk-reference.html          # Complete SDK API reference
├── resources.html              # Additional learning resources
├── assets/
│   ├── css/
│   │   ├── style.css          # Main stylesheet
│   │   └── demos.css          # Demo page specific styles
│   ├── js/
│   │   └── main.js            # JavaScript functionality
│   └── images/
│       └── (placeholder for images)
├── _config.yml                 # Jekyll configuration
└── README.md                   # This file
```

## Getting Started

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd forge_git_pages
   ```

2. **Install Jekyll (for local preview):**
   ```bash
   gem install bundler jekyll
   bundle install
   ```

3. **Run locally:**
   ```bash
   jekyll serve
   ```
   Visit `http://localhost:4000` to view the site.

### Deployment

This site is designed to be hosted on GitHub Pages. To deploy:

1. Push changes to the `main` branch
2. Enable GitHub Pages in repository settings
3. Select the source branch (`main`) and root directory
4. The site will be available at `https://<username>.github.io/<repository-name>`

## Content Structure

### Main Sections

1. **Access and Setup** (`index.html`)
   - Prerequisites and subscription process
   - Getting Nova Forge documents
   - HyperPod infrastructure setup
   - Content moderation settings

2. **Developer Guide** (`developer-guide.html`)
   - Overview of Nova Forge capabilities
   - Training workflow descriptions
   - Platform features

3. **Demos** (`demos.html`)
   - Quickstart tutorials
   - Fine-tuning examples
   - RLHF workflows
   - Advanced use cases
   - Video tutorials (placeholders)

4. **SDK Reference** (`sdk-reference.html`)
   - Installation instructions
   - Client configuration
   - Training APIs
   - Checkpoint management
   - Deployment APIs
   - Monitoring and logging

5. **Resources** (`resources.html`)
   - Official documentation links
   - Workshop materials
   - GitHub repositories
   - Community resources
   - Support channels

## Customization

### Adding New Pages

1. Create a new HTML file in the root directory
2. Copy the header and navigation structure from existing pages
3. Update navigation links in all pages to include the new page
4. Add the page to the sidebar navigation where appropriate

### Updating Styles

- Main styles: `assets/css/style.css`
- Demo-specific styles: `assets/css/demos.css`
- CSS uses CSS custom properties (variables) for easy theming

### Adding Content

To add new content sections:

1. Use semantic HTML5 elements (`<section>`, `<article>`, etc.)
2. Use the `.content-section` class for main sections
3. Add corresponding anchors to the right sidebar TOC
4. Follow the existing code example format for consistency

### Adding Videos/Images

1. Place media files in `assets/images/` or appropriate subdirectory
2. Update placeholder video sections with actual embedded videos
3. Use appropriate `alt` text for accessibility

## Features

- **Responsive design**: Works on desktop, tablet, and mobile
- **Sticky navigation**: Header and sidebar navigation remain accessible while scrolling
- **Smooth scrolling**: Anchor links scroll smoothly to sections
- **Code highlighting**: Syntax highlighting for code examples
- **Copy-to-clipboard**: Easy code copying functionality
- **Search functionality**: Placeholder for future search implementation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

To contribute to this developer portal:

1. Create a feature branch
2. Make your changes
3. Test locally using Jekyll
4. Submit a pull request with a clear description of changes

### Guidelines

- Follow existing HTML/CSS structure and naming conventions
- Ensure all links are functional
- Test responsive design on multiple screen sizes
- Add appropriate comments for complex code sections
- Update this README if adding new features or sections

## Maintenance

### Regular Updates

- Review and update code examples as SDK evolves
- Update video tutorial links when new content is available
- Refresh external resource links quarterly
- Monitor and fix broken links

### Content Ownership

- Developer Guide: ML Documentation Team
- SDK Reference: SDK Team
- Demos: Solutions Architects
- Resources: Community Team

## Support

For issues with the developer portal:
- Open an issue in this repository
- Contact the ML Documentation Team

For Nova Forge technical support:
- Visit the [Resources page](resources.html)
- Access AWS Support Console

## License

Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
SPDX-License-Identifier: MIT-0

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Maintained by**: AWS Machine Learning Documentation Team
