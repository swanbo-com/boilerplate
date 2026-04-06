# Deployment Guide

How to deploy your project to production and dev environments.

---

## 1. Pull the Deployment Repo

The deployment infrastructure lives in a separate repository:

```bash
git clone https://github.com/swanbo-com/deployment
```

Copy these files from it into your project root:

| From                           | To                             |
| ------------------------------ | ------------------------------ |
| `.github/workflows/deploy.yml` | `.github/workflows/deploy.yml` |
| `docker-compose.yml`           | `docker-compose.yml`           |
| `deploy.sh`                    | `deploy.sh`                    |
| `Dockerfile.template`          | `Dockerfile` (rename it)       |

See the [deployment repo](https://github.com/swanbo-com/deployment) for full infrastructure docs (Traefik setup, server initialization, architecture details).

---

## 2. Verify next.config.js

Make sure `output: "standalone"` is set — the Docker build requires it:

```javascript
export default {
  output: "standalone",
};
```

Already set in the boilerplate.

---

## 3. Set Up GitHub Secrets

Go to your GitHub repo > **Settings** > **Secrets and variables** > **Actions**, and add these:

### Server Connection

| Secret            | Value                        |
| ----------------- | ---------------------------- |
| `SERVER_IP`       | VPS IP address               |
| `SERVER_USER`     | SSH user (e.g., `root`)      |
| `SSH_PRIVATE_KEY` | Full private SSH key content |

### Domains

| Secret        | Value                                          |
| ------------- | ---------------------------------------------- |
| `PROD_DOMAIN` | Production domain (e.g., `app.yourdomain.com`) |
| `DEV_DOMAIN`  | Dev domain (e.g., `dev.app.yourdomain.com`)    |

> For domain DNS setup and server IP configuration, contact **Mahmood** or **Abdul Rehman**.

### Environment Files

| Secret     | Value                                                                            |
| ---------- | -------------------------------------------------------------------------------- |
| `ENV_PROD` | Full contents of your production `.env` file (all key=value pairs, one per line) |
| `ENV_DEV`  | Full contents of your dev `.env` file                                            |

Example of what `ENV_PROD` should contain:

```
DATABASE_URL=postgresql://user:pass@host:5432/db
CLERK_SECRET_KEY=sk_live_...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@yourdomain.com
```

### Discord Notifications

| Secret                 | Value                                           |
| ---------------------- | ----------------------------------------------- |
| `DISCORD_WEBHOOK_PROD` | Webhook URL for production deploy notifications |
| `DISCORD_WEBHOOK_DEV`  | Webhook URL for dev deploy notifications        |

---

## 4. Deploy

Push your code:

```bash
git push origin main   # Deploys to production (zero-downtime blue/green swap)
git push origin dev    # Deploys to dev environment
```

That's it. The GitHub Action handles building, pushing the Docker image, and deploying to the server.

---

## 5. Updating Environment Variables

1. Go to GitHub repo > Settings > Secrets > Update `ENV_PROD` or `ENV_DEV`
2. Push a commit or re-run the workflow
3. The new env file is written to the server on next deploy

---

## 6. Database Migrations

Run migrations **manually via SSH before deploying** schema changes:

```bash
ssh root@<server-ip>
cd /opt/apps/<your-app-name>
docker exec -it <container-name> npx prisma db push
```

Then push your code to trigger the deployment.

---

## 7. Rollback

```bash
git revert <bad-commit-sha>
git push origin main
```

This triggers a normal deployment with the reverted code.

If the new container crashes on deploy, the previous version stays live automatically — no action needed.

---

## 8. Dev Environment

Dev deploys are password-protected and blocked from search engines.

- **URL:** `https://<DEV_DOMAIN>`
- **Login:** `admin` / `ship-fast-dev96`

---

## Troubleshooting

| Problem                                 | Fix                                                                                            |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Deployment fails at "Lint & Type Check" | Run `npm run check` and `npm run build` locally, fix errors, push again                        |
| Container never becomes healthy         | Check `docker logs <container-name>` on the server — usually missing env vars or DB connection |
| SSL certificate not working             | Verify DNS points to server IP. Check `docker logs traefik-master`                             |
| Need to see what's running on server    | `ssh root@<server-ip>` then `docker ps`                                                        |
| Disk filling up                         | Run `docker system prune -af` on the server                                                    |
