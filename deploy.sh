#!/bin/bash
# deploy.sh - Easy deployment script for ML Carbon Calculator

echo "🌍 ML Carbon Calculator - GitHub Deployment Script"
echo "=================================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
    git branch -M main
fi

# Add all files
echo "📦 Adding files to git..."
git add .

# Commit with timestamp
echo "💾 Committing changes..."
git commit -m "🌍 ML Carbon Calculator - Deploy $(date '+%Y-%m-%d %H:%M:%S')"

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo ""
    echo "🔗 GitHub Setup Required:"
    echo "1. Go to https://github.com/new"
    echo "2. Create repository named: ml-carbon-calculator"
    echo "3. Make it PUBLIC (required for free hosting)"
    echo "4. Don't initialize with README"
    echo ""
    read -p "Enter your GitHub username: " username
    git remote add origin "https://github.com/$username/ml-carbon-calculator.git"
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
if git push -u origin main; then
    echo ""
    echo "✅ Successfully uploaded to GitHub!"
    echo ""
    echo "🎉 Next Steps:"
    echo "1. Go to https://render.com"
    echo "2. Sign up with GitHub"
    echo "3. Create New Web Service"
    echo "4. Connect your ml-carbon-calculator repository"
    echo "5. Use these settings:"
    echo "   - Environment: Node"
    echo "   - Build Command: npm install"
    echo "   - Start Command: npm start"
    echo "6. Deploy and get your live URL!"
    echo ""
    echo "📖 Full guide: Read DEPLOYMENT-GUIDE.md"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "1. GitHub repository exists and is public"
    echo "2. You have push permissions"
    echo "3. Internet connection is working"
fi
