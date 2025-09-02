## SpecStory

## Setting Custom Container Names in Docker-Compose (13/12/2024, 14:07:28)

_**User**_

how can I name the container name when using docker-compose

---

_**Assistant**_

To set a custom container name in docker-compose, add the `container_name` property. Here's the edit for your docker-compose command:

````yaml:docker-compose.yml
// ... existing config ...
services:
  sengine-frontend:
    container_name: my-custom-name  # Add this line
    // ... rest of service config ...
````

Then run it normally:
```bash
docker-compose up --build -d sengine-frontend
```

Note: Container names must be unique across your Docker host. If you try to create a container with a name that's already in use, you'll get an error.

---

_**User**_

 docker-compose up --build -e DOMAIN=test.sengine.co -e container_name=sengine-frontend-test -d sengine-frontend
unknown shorthand flag: 'e' in -e

---

_**Assistant**_

The `-e` flag doesn't work directly with `docker-compose up`. Here are two ways to set environment variables:

1. In the command line:
````bash
DOMAIN=test.sengine.co docker-compose up --build -d sengine-frontend
````

2. Or better, in your docker-compose.yml:
````yaml:docker-compose.yml
services:
  sengine-frontend:
    container_name: sengine-frontend-test
    environment:
      - DOMAIN=test.sengine.co
    # ... rest of config
````

Then just run:
````bash
docker-compose up --build -d sengine-frontend
````

---



---

