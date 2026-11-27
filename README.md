# Spyke website, staging copy

1. Run `00-copy-assets.bat`. It copies images, logos, partner logos, article images and the stylesheet from your existing WebSite folder, then checks every link. Pass the old folder path as an argument, or type it when asked.
2. Run `00-preview.bat` and open http://localhost:8000/ . The preview needs internet for the web fonts.
3. When you are happy, copy this whole folder over the live repository folder. The old offer, pathway, industries and contact addresses become small redirect pages.

Not covered here: `404.html` was not changed. It still carries the old menu. Update it from a page in this folder.

Add an article: copy any article page, edit it, add a block at the top of the list in insights/index.html and fr/perspectives/index.html, add both addresses to sitemap.xml.
Add a partner: copy the `<article>` block under the PARTNERS comment in about.html and fr/about.html.
