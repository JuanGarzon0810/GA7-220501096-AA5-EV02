#!/bin/sh
# ============================================================
# probar_servicio.sh
# ------------------------------------------------------------
# Script de pruebas automatizadas por linea de comandos para el
# servicio web de registro e inicio de sesion (AA5-EV01).
# Ejercita los casos principales usando curl y muestra el
# resultado de cada uno.
#
# Uso:
#   ./probar_servicio.sh
#
# Requisitos: el servicio debe estar corriendo en localhost:4000
# (o el puerto indicado en la variable BASE_URL).
# ============================================================

BASE_URL="http://localhost:4000/api/auth"
USUARIO_PRUEBA="usuario_test_$(date +%s)"

echo "=================================================="
echo " 1. Registrar un nuevo usuario"
echo "=================================================="
curl -s -X POST "$BASE_URL/registro" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"$USUARIO_PRUEBA\",\"password\":\"Clave1234\"}"
echo "\n"

echo "=================================================="
echo " 2. Intentar registrar el mismo usuario otra vez (debe fallar - 409)"
echo "=================================================="
curl -s -X POST "$BASE_URL/registro" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"$USUARIO_PRUEBA\",\"password\":\"OtraClave123\"}"
echo "\n"

echo "=================================================="
echo " 3. Registrar con contraseña debil (debe fallar - 400)"
echo "=================================================="
curl -s -X POST "$BASE_URL/registro" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"otro_usuario\",\"password\":\"123\"}"
echo "\n"

echo "=================================================="
echo " 4. Iniciar sesion con credenciales correctas (200 - satisfactoria)"
echo "=================================================="
curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"$USUARIO_PRUEBA\",\"password\":\"Clave1234\"}"
echo "\n"

echo "=================================================="
echo " 5. Iniciar sesion con contraseña incorrecta (401 - error autenticacion)"
echo "=================================================="
curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"$USUARIO_PRUEBA\",\"password\":\"ClaveIncorrecta\"}"
echo "\n"

echo "=================================================="
echo " 6. Iniciar sesion con usuario inexistente (401 - error autenticacion)"
echo "=================================================="
curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"usuario_que_no_existe\",\"password\":\"Clave1234\"}"
echo "\n"

echo "=================================================="
echo " 7. Acceder al perfil SIN token (debe fallar - 401)"
echo "=================================================="
curl -s "$BASE_URL/perfil"
echo "\n"

echo "=================================================="
echo " Fin de las pruebas"
echo "=================================================="
