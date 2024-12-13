## Getting Started

#### Custom Nginx proxy configuration required for the API to work

Place in /etc/nginx/vhost.d/wax.sengine.io

```
client_max_body_size 20M;
large_client_header_buffers 4 32k;
proxy_buffer_size 128k;
proxy_buffers 4 256k;
proxy_busy_buffers_size 256k;
http2_max_field_size 64k;
http2_max_header_size 128k;
client_header_buffer_size 64k;
```


#### Run start frontend


1. Change URL in docker-compose.yml

```
docker-compose up --build -e DOMAIN=test.sengine.co -e container_name=sengine-frontend-test -d sengine-frontend
```
