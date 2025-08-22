#!/bin/bash

echo "🍊 Démarrage de Baby Chataigne..."

# Nettoyer les ports
echo "🔧 Nettoyage des ports..."
./kill-ports.sh

echo ""
echo "🚀 Démarrage des services..."

# Démarrer le backend en arrière-plan
echo "📡 Démarrage du backend (port 3001)..."
cd apps/server
npm run dev &
BACKEND_PID=$!

# Attendre un peu pour que le backend démarre
sleep 3

# Démarrer le frontend
echo "🎨 Démarrage du frontend (port 3000)..."
cd ../web
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Services démarrés !"
echo "📡 Backend: http://localhost:3001"
echo "🎨 Frontend: http://localhost:3000"
echo ""
echo "💡 Pour arrêter les services, utilisez Ctrl+C ou lancez ./kill-ports.sh"
echo ""

# Attendre que l'utilisateur arrête les services
wait