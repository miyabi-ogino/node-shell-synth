#! /usr/bin/env sh

if [ -f "./hello_world" ]; then
  echo "Delete old exec-binary."
  rm "./hello_world"
fi

echo "Compile c files."

gcc -Os -o "./hello_world" "./hello_world.c"


echo "Exec node script."
node "./main.js"
