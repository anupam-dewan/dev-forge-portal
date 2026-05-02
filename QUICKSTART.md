# Quick Start Guide

Get the Amazon Nova Forge Developer Portal up and running in minutes.

## Prerequisites

- Git installed
- Ruby 2.7+ and Bundler (for local development)
- GitHub account (for deployment)

## Local Development

### 1. Clone and Setup

```bash
# Navigate to the directory
cd /local/home/dewanup/forge_git_pages

# Install dependencies (if using Jekyll)
bundle install

# Start local server
jekyll serve

# Or use Python's built-in server (simpler)
python3 -m http.server 8000
```

### 2. View Locally

Open your browser to:
- Jekyll: http://localhost:4000
- Python: http://localhost:8000

### 3. Make Changes

Edit any `.html`, `.css`, or `.js` file. Refresh your browser to see changes.

## Deploy to GitHub Pages

### Option 1: New Repository

```bash
# Initialize git (if not already done)
cd /local/home/dewanup/forge_git_pages
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Nova Forge Developer Portal"

# Create GitHub repository at github.com/your-username/nova-forge-portal

# Add remote
git remote add origin https://github.com/your-username/nova-forge-portal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option 2: Push to Existing Repository

```bash
cd /local/home/dewanup/forge_git_pages
git add .
git commit -m "Add Nova Forge Developer Portal"
git push origin main
```

### Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **main** branch and **/ (root)** directory
4. Click **Save**
5. Wait 1-2 minutes for deployment
6. Visit: `https://your-username.github.io/repository-name`

## Customize

### Update Branding

1. **Add Logo**: Place `aws-logo.png` in `assets/images/`
2. **Update Colors**: Edit CSS variables in `assets/css/style.css`
3. **Change Title**: Edit `<title>` tags in each HTML file

### Add Content

1. **Edit Pages**: Open HTML files and replace placeholder text
2. **Add Demos**: Update `demos.html` with real examples
3. **Update Links**: Replace "#" placeholders with real URLs

### Configure Domain (Optional)

1. Add a `CNAME` file with your domain:
   ```bash
   echo "docs.yourcompany.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. Configure DNS:
   - Add CNAME record pointing to `your-username.github.io`
   - Wait for DNS propagation (up to 24 hours)

## Structure Overview

```
forge_git_pages/
├── index.html              ← Main landing page
├── developer-guide.html    ← Overview
├── demos.html             ← Examples
├── sdk-reference.html     ← API docs
├── resources.html         ← Links
├── [4 more guide pages]   ← Training guides
└── assets/
    ├── css/
    ├── js/
    └── images/            ← Add images here!
```

## Key Files to Update

### Before Launch

1. **assets/images/aws-logo.png** - Add AWS logo
2. **demos.html** - Add real demo links
3. **resources.html** - Add real resource URLs
4. **sdk-reference.html** - Verify API examples

### After Launch

1. **[guide-pages].html** - Complete placeholder content
2. **_config.yml** - Update site metadata
3. **README.md** - Add deployment URL

## Testing Checklist

- [ ] All pages load without errors
- [ ] Navigation links work
- [ ] Responsive design works on mobile
- [ ] Code copy buttons work
- [ ] Images load (or remove broken image tags)
- [ ] No console errors in browser

## Troubleshooting

### Jekyll Won't Start
```bash
# Update bundler
gem install bundler

# Clean and reinstall
rm -rf _site
bundle install
jekyll serve
```

### GitHub Pages Not Updating
- Check repository Settings → Pages is enabled
- Verify main branch has latest commits
- Check Actions tab for build errors
- Clear browser cache

### Images Not Showing
- Verify image path: `assets/images/filename.png`
- Check file extension matches (case-sensitive)
- Use browser inspector to see actual path

## Next Steps

1. ✅ Review [README.md](README.md) for detailed documentation
2. ✅ Read [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture
3. ✅ Check [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for roadmap
4. ✅ Start adding real content!

## Support

- **GitHub Pages Docs**: https://docs.github.com/pages
- **Jekyll Docs**: https://jekyllrb.com/docs/
- **Issues**: Open issues in your repository

---

**Ready to launch?** Push to GitHub and enable Pages! 🚀
