---
title: Claude Code con modelos de Ollama Cloud
description: Usar la interfaz de Claude Code con modelos abiertos a través de Ollama, sin Colab ni túneles.
---

**Para quién es:** quien quiere probar Claude Code con un modelo abierto en Windows.
**Qué necesitas:** Windows con PowerShell, Claude Code instalado y una cuenta gratuita en ollama.com.

## Cómo funciona

Claude Code es la interfaz y las herramientas: leer archivos, editarlos y ejecutar comandos. El modelo que "piensa" se puede cambiar. Con la variable `ANTHROPIC_BASE_URL` le indicas a Claude Code que hable con **Ollama**, que entiende el mismo formato de API. Ollama corre en tu PC como intermediario y los modelos `:cloud` se ejecutan en sus servidores.

:::note
Las respuestas vienen del modelo abierto que elijas (GLM, Qwen…), no de Claude. Son más propensos a equivocarse al usar las herramientas.
:::

## Pasos

1. Instala Ollama y abre una ventana nueva de PowerShell:

   ```powershell
   winget install Ollama.Ollama
   ollama --version
   ```

2. Inicia sesión para poder usar los modelos `:cloud`:

   ```powershell
   ollama signin
   ```

3. Prueba el modelo por separado. Escribe `hola` y sal con `/bye`:

   ```powershell
   ollama run glm-4.7:cloud
   ```

   Si el modelo no existe, busca los modelos cloud disponibles en `ollama.com/search?c=cloud`; los nombres cambian seguido.

4. Abre Claude Code con ese modelo desde la carpeta del proyecto:

   ```powershell
   cd C:\ruta\a\tu\proyecto
   $env:ANTHROPIC_BASE_URL="http://localhost:11434"
   $env:ANTHROPIC_AUTH_TOKEN="ollama"
   $env:ANTHROPIC_API_KEY=""
   claude --model glm-4.7:cloud
   ```

## Cómo comprobar que funcionó

Pídele que liste los archivos de la carpeta. Si responde con los nombres reales de tus archivos, está usando las herramientas correctamente.

## Problemas frecuentes

| Síntoma | Causa probable |
| --- | --- |
| `connection refused` | Ollama no está corriendo. Busca el icono de la llama junto al reloj o ejecuta `ollama serve` |
| Dice que va a editar un archivo pero no lo edita | El modelo no maneja bien las herramientas. Prueba otro modelo cloud |
| Pierde el hilo en tareas largas | Contexto corto. Los modelos cloud usan su contexto completo; si usas uno local, sube `OLLAMA_CONTEXT_LENGTH` |

:::caution[Seguridad]
Si en lugar de Ollama Cloud usas un túnel (ngrok) hacia una GPU en Colab o Kaggle, el servicio queda expuesto a cualquiera que tenga la URL. No compartas la URL, no publiques el token del túnel y ciérralo al terminar.
:::
