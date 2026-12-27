#!/bin/bash

cd "$(dirname "$0")"

echo "CONCURSO PRO"
echo "Servidor: http://localhost:8080"
echo "Para terminar: CTRL+C"

python3 -m http.server 8080
