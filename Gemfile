source "https://rubygems.org"

# Local preview only. GitHub Pages builds the live site with its own setup
# (Jekyll 3.10), so these match that version.
#   bundle install            (once)
#   bundle exec jekyll serve  then open http://localhost:4000
gem "jekyll", "~> 3.10"
gem "kramdown-parser-gfm"

group :jekyll_plugins do
  gem "jekyll-redirect-from"
  gem "jekyll-sitemap"
end

# Ruby 3+ no longer bundles a web server; jekyll serve needs this.
gem "webrick"
# Jekyll 3 needs these on Ruby 3.4+; harmless on older versions.
gem "csv"
gem "base64"
gem "bigdecimal"

# Time zone data for Windows.
gem "tzinfo-data", platforms: [:windows, :jruby]
