# Jenkins Lite Next.js

A small Next.js starter designed for Jenkins builds on a small EC2 instance.

## Requirements
- Node.js 18.17+ (Node.js 20 LTS recommended)
- npm
- Jenkins with permission to run `sudo mkdir` and `sudo rsync`
- Nginx configured to serve `/var/www/nextjs-app`

## Local build
```bash
npm install
npm run build
```
The static website is generated in `out/`.

## Jenkins
The included Jenkinsfile checks Node/npm, installs dependencies as the Jenkins user (not root), builds the static site, then copies `out/` to `/var/www/nextjs-app`.

Configure the Jenkins job:
- SCM: Git
- Branch: `*/main`
- Script Path: `Jenkinsfile`

## Nginx server block
```nginx
root /var/www/nextjs-app;
index index.html;
location / {
    try_files $uri $uri.html $uri/ =404;
}
```
Then run:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

This app uses Next.js static export. Do not run `next start` for the exported site.
If Jenkins cannot run `sudo rsync` non-interactively, configure a narrowly scoped sudoers rule or adjust deployment permissions. Do not use `sudo npm install`.
