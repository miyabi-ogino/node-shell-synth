#!/bin/sh


if [ -f ./hello_world ]; then
  rm hello_world
fi

gcc -Os -o hello_world hello_world.c

node main.js
