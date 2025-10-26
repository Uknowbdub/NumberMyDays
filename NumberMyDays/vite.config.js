# Go to your project root if not already there
cd /path/to/your/project  # replace with your actual path

# 1. Remove old dependencies and lockfile
rm -rf node_modules package-lock.json

# 2. Install a valid Vite version (latest 4.6.x)
npm install --save-dev vite@4.6

# 3. Verify installed Vite version
echo "Vite CLI version installed:"
npx vite --version
echo "Vite version in node_modules/lockfile:"
npm list vite

# 4. Commit updated package.json and lockfile
git add package.json package-lock.json
git commit -m "Fix Vite version for Netlify deploy"

# 5. Push changes to remote
git push
