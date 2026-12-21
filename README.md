# drewux.com

Source for [drewux.com](https://drewux.com), built with [Hugo](https://gohugo.io) and hosted on Cloudflare Workers.

## Write and preview

- Posts live in `content/posts/`. `content/front-matter.md` is an unpublished template for a post's front matter.
- `hugo server -D` previews the site locally, drafts included.
- Posts with `draft: true` are not published.

## Publish

Pushing to `main` publishes the site. `.github/workflows/deploy.yml` builds it, checks internal links, and deploys it to Cloudflare. Pull requests get a preview; its URL is in the log of the `preview` job. Icons don't load on previews because the Font Awesome kit only allows drewux.com.

The accessibility report runs too, but does not block publishing yet.

`dist/` and `public/` are build output and are not committed.

## Images and design files

- Web-ready images go in `static/assets/img/` or in the post's own folder.
- PSDs, full-size originals and other source files go in `design-assets/`. They are never deployed, and the build fails if design files end up in the site.

## Hosting

- **Site:** Cloudflare Worker `drewux`, configured in `wrangler.jsonc`. Response headers are in `cloudflare/_headers`.
- **DNS:** Cloudflare. `www` redirects to the bare domain through a Redirect Rule.
- **Domain registration and email:** DreamHost. The SPF and DKIM records in Cloudflare must match DreamHost's. If outgoing mail stops arriving, compare them:

  ```
  dig +short TXT drewux.com @ns1.dreamhost.com
  dig +short TXT dreamhost._domainkey.drewux.com @ns1.dreamhost.com
  ```

- **Deploy credentials:** the GitHub Actions secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. If the token expires, the site stays up but new changes stop publishing.
