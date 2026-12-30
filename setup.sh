#!/usr/bin/env bash
set -e

# =============================================================
# Academic Website Template — Quick Setup
# =============================================================

echo ""
echo "============================================="
echo "  Academic Website Template — Quick Setup"
echo "============================================="
echo ""

# Check for old-style config (migration detection)
if grep -q "^affiliation:" _config.yml 2>/dev/null; then
  echo "It looks like you have an old-style _config.yml."
  echo "See UPGRADING.md for migration instructions."
  echo ""
  exit 1
fi

# Gather info
read -rp "Your full name: " NAME
read -rp "Your title (e.g., Professor of Physics): " TITLE
read -rp "Your institution: " INSTITUTION
read -rp "Your email: " EMAIL

echo ""
echo "Updating _pages/home.md..."
ruby -rjson - "$NAME" "$TITLE" "$INSTITUTION" "$EMAIL" <<'RUBY'
path = "_pages/home.md"
content = File.read(path)
%w[name position institution email].zip(ARGV).each do |key, value|
  content.sub!(/^  #{key}: .*$/) { "  #{key}: #{JSON.generate(value)}" } or abort "Missing profile field #{key}"
end
File.write(path, content)
RUBY

echo "Done!"
echo ""
echo "============================================="
echo "  Next steps:"
echo "============================================="
echo ""
echo "  1. Add your profile photo to images/"
echo "     (update 'photo' in _pages/home.md to match)"
echo ""
echo "  2. Add your links under profile.links in _pages/home.md"
echo ""
echo "  3. Edit your publications in assets/ref.bib"
echo ""
echo "  4. Customize data files in _data/"
echo "     (team_members.yml, news.yml, etc.)"
echo ""
echo "  5. Preview your site:"
echo "     bundle exec jekyll serve"
echo ""
