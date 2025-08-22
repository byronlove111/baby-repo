#!/bin/bash

# Script pour tuer les processus sur les ports 3000 et 3001

echo "🔍 Recherche des processus sur les ports 3000 et 3001..."

# Port 3000 (frontend)
PID_3000=$(lsof -ti:3000)
if [ ! -z "$PID_3000" ]; then
    echo "🚫 Processus trouvé sur le port 3000 (PID: $PID_3000), arrêt en cours..."
    kill -9 $PID_3000
    echo "✅ Processus sur le port 3000 arrêté"
else
    echo "✅ Port 3000 libre"
fi

# Port 3001 (backend)
PID_3001=$(lsof -ti:3001)
if [ ! -z "$PID_3001" ]; then
    echo "🚫 Processus trouvé sur le port 3001 (PID: $PID_3001), arrêt en cours..."
    kill -9 $PID_3001
    echo "✅ Processus sur le port 3001 arrêté"
else
    echo "✅ Port 3001 libre"
fi

echo "🎉 Tous les ports sont maintenant libres !"