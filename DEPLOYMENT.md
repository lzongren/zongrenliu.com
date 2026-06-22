# Deployment

Production origin: `https://zongrenliu.com`

This repository builds a static Astro site and deploys it through GitHub Actions to GitHub Pages. The current local repository has no configured GitHub remote, and GitHub CLI authentication was not valid during setup, so Pages settings and DNS changes must be completed externally.

References checked on 2026-06-21:

- GitHub Pages custom domain documentation: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
- Astro GitHub Pages deployment documentation: <https://docs.astro.build/en/guides/deploy/github/>

## Repository Setup

1. Push this repository to GitHub.
2. In the repository, open **Settings -> Pages**.
3. Set **Build and deployment** to **GitHub Actions**.
4. Set the custom domain to `zongrenliu.com`.
5. Wait for DNS and certificate checks to pass.
6. Enable **Enforce HTTPS** after GitHub has provisioned the certificate.

The workflow in `.github/workflows/deploy.yml` deploys on pushes to `main`. Pull requests run validation through `.github/workflows/ci.yml` and do not deploy.

## CNAME Note

`public/CNAME` is included with `zongrenliu.com` so the built artifact contains the intended custom-domain record. GitHub repository Pages settings are still authoritative for a GitHub Actions Pages deployment. Do not rely on the source `CNAME` file alone; set the custom domain in repository settings.

## Domain Verification

Before or while configuring Pages, verify ownership of `zongrenliu.com` in GitHub account or organization settings:

1. Open GitHub **Settings -> Pages** for the account or organization that owns the repository.
2. Add `zongrenliu.com` as a verified domain.
3. Add the TXT record GitHub provides at the DNS provider.
4. Return to GitHub and complete verification.

Verification helps prevent domain takeover risk.

## DNS Records

Configure DNS at the registrar or DNS provider, not in this repository.

For the apex domain `zongrenliu.com`, use either an `ALIAS`/`ANAME` record pointing to the repository owner’s GitHub Pages default domain, or use the current GitHub Pages `A` records:

```txt
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

For IPv6, add the current GitHub Pages `AAAA` records:

```txt
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

For `www.zongrenliu.com`, add a `CNAME` record pointing to the GitHub Pages default domain for the repository owner, such as `OWNER.github.io`. Confirm the actual owner from the GitHub repository before setting this value. Do not include the repository name in the `www` CNAME target.

Avoid wildcard DNS records such as `*.zongrenliu.com`.

## DNS Checks

Use these commands after DNS changes propagate:

```sh
dig zongrenliu.com +noall +answer -t A
dig zongrenliu.com +noall +answer -t AAAA
dig www.zongrenliu.com +nostats +nocomments +nocmd
```

The apex `A` and `AAAA` answers should match GitHub Pages records above unless using an `ALIAS`/`ANAME` provider feature. The `www` record should resolve through `OWNER.github.io`.

DNS changes can take up to 24 hours to propagate. Enforce HTTPS can also take time to become available after the domain is accepted.

## Troubleshooting

- Confirm the repository is deploying with GitHub Actions, not a branch source.
- Confirm the workflow completed successfully on `main`.
- Confirm `astro.config.mjs` uses `site: "https://zongrenliu.com"` and no repository `base` path.
- Confirm the Pages custom domain is set to `zongrenliu.com`.
- Confirm the DNS provider has no conflicting default records.
- Confirm there are no wildcard records for this domain.
- Confirm `www.zongrenliu.com` points to the owner default Pages domain, not to the apex domain.
- Re-run the `dig` commands and compare against GitHub’s current documentation if DNS does not resolve as expected.
