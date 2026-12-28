require "httparty"
require "json"
require "nokogiri"
require "time"

module Jekyll
  # Reads per-paper citation counts from the Google Scholar profile at build time (the site is
  # rebuilt daily) and exposes them as site.data.scholar. Google Scholar has no API and may refuse
  # automated reads (it blocks GitHub's servers), so on failure the newer of the counts published by
  # the previous build and the seed in _data/scholar_citations.json is used. Refresh the seed with
  # bin/scholar from any computer that can open Google Scholar, then commit and push. The result is also published as
  # /assets/data/scholar-citations.json, which is what the next build falls back to.
  class ScholarCitationsGenerator < Generator
    priority :high

    CACHE_FILE = File.join(Dir.pwd, ".scholar-cache.json")
    CACHE_TTL = 12 * 3600 # local builds only; CI starts without a cache
    OUTPUT = "assets/data/scholar-citations.json"

    def generate(site)
      user = site.data.dig("socials", "scholar_userid")
      return unless user

      data = cached || fetch_profile(user) || newest(fetch_published(site), seed(site))
      data["papers"] ||= {}
      # publish only the papers shown on this site
      shown = (site.collections["publications"]&.docs || []).map { |doc| doc.data["scholar"] }.compact
      data["papers"] = data["papers"].slice(*shown) unless shown.empty?
      write_cache(data) if data["source"] == "google-scholar"
      Jekyll.logger.info "Scholar:", "#{data["papers"].size} papers from #{data["source"]} (#{data["updated"]})"

      site.data["scholar"] = data
      page = PageWithoutAFile.new(site, site.source, File.dirname(OUTPUT), File.basename(OUTPUT))
      page.content = JSON.pretty_generate(data)
      page.data["layout"] = nil
      page.data["sitemap"] = false
      site.pages << page
    end

    private

    def fetch_profile(user)
      url = "https://scholar.google.com/citations?user=#{user}&hl=en&pagesize=100&view_op=list_works&sortby=pubdate"
      response = HTTParty.get(url, timeout: 20, headers: {
        "User-Agent" => "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        "Accept-Language" => "en-US,en;q=0.9",
      })
      return warn("Google Scholar answered #{response.code}") unless response.code == 200

      papers = {}
      Nokogiri::HTML(response.body).css("tr.gsc_a_tr").each do |row|
        title = row.at_css("a.gsc_a_at")
        id = title && title["href"].to_s[/citation_for_view=[^:]+:([^&]+)/, 1]
        next unless id
        cited = row.at_css("a.gsc_a_ac")
        papers[id] = { "n" => cited&.text.to_i, "url" => cited && cited["href"].to_s.include?("cites=") ? cited["href"] : nil }
      end
      return warn("no papers found on the Google Scholar profile (blocked?)") if papers.empty?

      { "updated" => Time.now.utc.strftime("%Y-%m-%d"), "source" => "google-scholar", "papers" => papers }
    rescue StandardError => e
      warn("Google Scholar failed: #{e.class} - #{e.message}")
    end

    def fetch_published(site)
      url = "#{site.config["url"]}#{site.config["baseurl"]}/#{OUTPUT}"
      response = HTTParty.get(url, timeout: 15)
      return nil unless response.code == 200
      data = JSON.parse(response.body)
      data["papers"].is_a?(Hash) && !data["papers"].empty? ? data.merge("source" => "previous build") : nil
    rescue StandardError
      nil
    end

    # the previous build's counts, or the seed when bin/scholar has refreshed it since
    def newest(published, seeded)
      return seeded unless published
      published["updated"].to_s >= seeded["updated"].to_s ? published : seeded
    end

    def seed(site)
      (site.data["scholar_citations"] || { "papers" => {} }).merge("source" => "seed")
    end

    def cached
      return nil unless File.exist?(CACHE_FILE)
      data = JSON.parse(File.read(CACHE_FILE))
      Time.now.to_i - data["fetched_at"].to_i < CACHE_TTL ? data["data"] : nil
    rescue StandardError
      nil
    end

    def write_cache(data)
      File.write(CACHE_FILE, JSON.generate({ "fetched_at" => Time.now.to_i, "data" => data }))
    rescue StandardError
      nil
    end

    def warn(message)
      Jekyll.logger.warn "Scholar:", message
      nil
    end
  end
end
