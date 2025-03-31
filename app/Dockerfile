FROM node:22-alpine

WORKDIR /app

COPY ./config/nginx.conf /etc/nginx/http.d/default.conf
COPY ./config/custom-entrypoint.sh /custom-entrypoint.sh

RUN apk update && apk add --no-cache nginx

RUN chmod +x /custom-entrypoint.sh

EXPOSE 3000

ENTRYPOINT ["/custom-entrypoint.sh"]