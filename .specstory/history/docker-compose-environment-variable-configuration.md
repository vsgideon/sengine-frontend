## SpecStory

## Docker Compose Environment Variable Configuration (27/11/2024, 13:00:18)

_**User**_

can the virual host and lets encryp host be passed as variables to docmerk-comnpose

---

_**Assistant**_

```yaml:docker-compose.yml
services:
  sengine-frontend:
    build: .
    expose:
      - "3000"
    environment:
      - NODE_ENV=production 
      - PORT=3000
      - VIRTUAL_HOST=${DOMAIN}
      - LETSENCRYPT_HOST=${DOMAIN}
      - LETSENCRYPT_EMAIL=${EMAIL}
    networks:
      - sentnl-net

networks:
  sentnl-net:
    external: true
```

Create a `.env` file:
```env:.env
DOMAIN=test.sengine.co
EMAIL=charles.holtzkampf@gmail.com
```

Docker compose automatically loads variables from `.env` in the same directory. Use `${VAR_NAME}` syntax to reference them.

---

_**User**_

how can I pass it when I start docker-compose istread of using ,env file

---

_**Assistant**_

Use the `-e` flag or `--env-file` to pass variables directly:

```bash
# Individual variables
docker compose up -e DOMAIN=test.sengine.co -e EMAIL=charles.holtzkampf@gmail.com

# Or pass a file from different location
docker compose --env-file /path/to/custom.env up
```

Or export them before running:
```bash
export DOMAIN=test.sengine.co
export EMAIL=charles.holtzkampf@gmail.com
docker compose up
```

---



---

