# Publish the home page profile to the shared layouts, RSS feed and metadata.
Jekyll::Hooks.register :site, :post_read do |site|
  home = site.pages.find { |page| page.relative_path == "_pages/home.md" }
  profile = home.data.fetch("profile")

  site.config.merge!(profile.slice("name", "email", "photo", "institution", "links"))
  site.config["title"] = profile.fetch("position")
  site.config["description"] = "Academic webpage of #{profile.fetch("name")}"

  # Match the English display name in the bibliography (given name first).
  given, _, family = profile.fetch("name").strip.rpartition(" ")
  site.config["scholar"]["first_name"] = [given]
  site.config["scholar"]["last_name"] = family
end
