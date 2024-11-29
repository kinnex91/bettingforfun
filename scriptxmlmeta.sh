#!/bin/bash

# Directory and file path
DIR="./betforfun"
FILE="$DIR/sitemap.xml"

# Create the directory if it doesn't exist
mkdir -p "$DIR"

# Get the current date in YYYY-MM-DD format
CURRENT_DATE=$(date +%Y-%m-%d)

# Write the sitemap content to the file
cat <<EOL > "$FILE"
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- Homepage -->
  <url>
    <loc>https://www.betforfun.devforever.ovh/</loc>
    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Other Pages -->
  <url>
    <loc>https://www.betforfun.devforever.ovh/privacy</loc>
    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://www.betforfun.devforever.ovh/terms</loc>
    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.sportcompetition.fr/</loc>
    <lastmod>2024-11-30</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.sportcompetition.fr/public_sports</loc>
    <lastmod>2024-11-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.sportcompetition.fr/public_events</loc>
    <lastmod>2024-11-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.sportcompetition.fr/public_scores</loc>
    <lastmod>2024-11-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>


   <url>
    <loc>https://http://www.sportcompetition.fr</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

            <url>
    <loc>https://http://www.sportcompetition.fr</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
            <url>
    <loc>https://http://www.sportcompetition.fr</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>



            <url>
    <loc>https://http://www.sportcompetition.fr</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://www.betforfun.devforever.ovh/</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.betforfun.devforever.ovh/privacy</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.betforfun.devforever.ovh/terms</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7266378714945306624/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7266378714945306624%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7265782154226274304/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7265782154226274304%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7265579393975029761/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7265579393975029761%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7260706318783496194/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7260706318783496194%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7265547800157765632/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7265547800157765632%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.betforfun.devforever.ovh/terms</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7263822798886682625/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7263822798886682625%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  
    <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7263436207202660352/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7263436207202660352%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
    <url>
    <loc>https://www.linkedin.com/pulse/site-de-concours-pronostics-emmanuel-fr%C3%A9not-hogve/</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
    <url>
    <loc>https://www.linkedin.com/pulse/projet-personnel-en-bin%C3%B4me-site-de-recette-cuisine-emmanuel-fr%C3%A9not-37lze/</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
      <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7262709608308207616/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7262709608308207616%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
      <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7261463041681108992/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7261463041681108992%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
      <url>
    <loc>https://www.linkedin.com/feed/update/urn:li:activity:7222866208927223808/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7222866208927223808%29</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
      <url>
    <loc>https://www.linkedin.com/in/emmanuel-frenot-ef75000123456789abc-senior-edf-java-it-project-manager-france-arkance-systems-com-fr/details/featured/1708141478600/single-media-viewer/?type=DOCUMENT&profileId=ACoAABZyb5oBM-ZiLDgS2Aj0p8s1srKLutGeeYg</loc>

    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>

</urlset>
EOL

# Notify the user
echo "Sitemap has been generated at $FILE"

