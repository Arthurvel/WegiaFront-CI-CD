#!/bin/sh

if [ "$NODE_ENV" = "development" ]; then
    npm install &&
    npm run dev &
else
    npm run start &
fi

nginx -g 'daemon off;' &

tail -f /dev/null