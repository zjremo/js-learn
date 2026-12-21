#!/usr/bin/env bash

curl -I http://localhost:3000/

curl -X POST http://localhost:3000/users/submit \
    -H 'authorization:zjr123456' \
    -d '{
    "name": "jrz"
}'

curl -I http://localhost:3000/users/1 \
    -H 'Content-Type:text/plain' \
    -H 'authorization:zjr123456' 

curl -G http://localhost:3000/users/search \
    -H 'authorization:zjr123456' \
    -d 'name=zjr'
