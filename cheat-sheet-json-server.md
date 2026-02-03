🧱 PASO 0 — Abrir el proyecto en VS Code

cd ruta/de/tu/proyecto
code .

🟢 PASO 1 — Verificar que tienes Node y npm

node -v
npm -v

Si NO existen, instala Node (ver paso 1A).
Si sí existen, continúa al Paso 2.

🟢 PASO 1A — Instalar Node (recomendado con nvm)
1️⃣ Instalar nvm


curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

Luego:

source ~/.bashrc
# o
source ~/.zshrc

2️⃣ Instalar Node LTS

nvm install 18
nvm use 18
nvm alias default 18

Verifica:

node -v
npm -v

📦 PASO 2 — Inicializar el proyecto (si no existe)
Desde la raíz del proyecto:

npm init -y
Esto crea package.json.

📦 PASO 3 — Instalar json-server (LOCAL, recomendado)

npm install json-server --save-dev

👉 NO usar -g

📁 PASO 4 — Crear la base de datos

Ejemplo:
mkdir json
touch json/db.json

Contenido mínimo de prueba:

{
  "jobOffers": [],
  "companies": []
}

▶️ PASO 5 — Crear script para levantar json-server

Edita package.json y agrega:

"scripts": {
  "dev": "json-server --watch json/db.json --port 4001"
}


🚀 PASO 6 — Levantar json-server

Watching json/db.json
Available on:
http://localhost:4001


⚡ OPCIÓN RÁPIDA (sin instalar nada)

npx json-server --watch json/db.json --port 4001

🧠 COMANDOS RESUMEN (cheat sheet)

# instalar nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# usar node
nvm install 18
nvm use 18

# iniciar proyecto
npm init -y

# instalar json-server
npm install json-server --save-dev

# correr backend
npm run dev
