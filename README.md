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
DOMAIN=test.sengine.co CONTAINER_NAME=sengine-frontend docker-compose up --build -d sengine-frontend
```

#### SSL Certificate Issues

If you encounter SSL certificate errors when making API requests to `https://api.sengine.co`, this is likely due to a self-signed certificate on the API server. The application has been configured to handle this:

- **Development**: Automatically uses HTTP instead of HTTPS to avoid SSL issues
- **Production**: Uses HTTPS as expected

To override the API URL, you can set the environment variable:
```
NEXT_PUBLIC_API_BASE_URL=http://api.sengine.co
```

For development with HTTPS, you can also set:
```
NODE_TLS_REJECT_UNAUTHORIZED=0
```

**Note**: The `NODE_TLS_REJECT_UNAUTHORIZED=0` setting should only be used in development environments as it disables SSL certificate validation.
