@echo off
title BRA PRODUCOES - PAINEL ADMINISTRATIVO
:: Garante que o script mude o diretorio de trabalho para a pasta exata onde o arquivo .bat esta localizado
cd /d "%~dp0"

echo ========================================================
echo   INICIANDO BRA PRODUCOES - MAQUINA PREMIUM DE CLIENTES
echo ========================================================
echo.
echo Abrindo o Painel Central do Administrador no navegador...
echo.

call npm run bra
