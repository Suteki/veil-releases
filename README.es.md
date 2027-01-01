# Veil

[![Versión 0.23.1.1](badges/es/release.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Pruebas Swift 139 superadas](badges/es/swift.svg)](#seguridad-y-transparencia) [![Omitidas 5](badges/es/skips.svg)](#seguridad-y-transparencia) [![Seguridad y privacidad 8/8](badges/es/checks.svg)](#seguridad-y-transparencia) [![macOS Notarizada](badges/es/apple.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Informes Firmados](badges/es/reports.svg)](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip)

[Pruebas del desarrollador e historial de versiones](#seguridad-y-transparencia)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · **Español** · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guía de uso](https://suteki.github.io/veil-releases/0.23.1.1/es/)** · [Descargar para Mac](https://github.com/Suteki/veil-releases/releases) · [Notas de la versión 0.23.1.1](NOTES.es.md)

**Veil** es una app para macOS que te ayuda a ocultar los nombres internos de tu proyecto y a compartir solo el código que necesita un agente de IA.

Elige archivos Swift o TypeScript de un mismo commit de Git. Veil crea una copia en tu Mac y sustituye los nombres de archivos, funciones y variables por alias. Cuando el agente devuelve los cambios, Veil recupera los nombres originales para que puedas revisar el resultado y decidir qué incorporar al repositorio.

Veil funciona por sí solo. Con [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) también puedes supervisar la sesión, crear instantáneas y deshacer cambios.

![Selección de un archivo, enmascaramiento, revisión del cálculo y transferencia](media/veil-flow-es.gif)

*Moonpost es un servicio de reparto ficticio. Las capturas muestran la interfaz real de Veil. Los cambios se hacen en local y se simula la recepción en Guard. Puedes repetir el ejercicio sin enviar código a ningún modelo.*

**Ninguna comprobación automática garantiza el 100 % de privacidad.** Revisa tú mismo cada archivo y las instrucciones antes de enviarlos. Un agente local que tenga acceso a la carpeta original aún puede leerla.

## Comprueba el proyecto antes de compartirlo

Abre el DMG firmado y notarizado en un Mac con chip de Apple y macOS 14 o posterior. Arrastra **Veil** a Aplicaciones y ábrelo. En la [pantalla de inicio](media/veil-home-es.png) puedes usar **Comprobación de privacidad** antes de crear una copia. Para cambiar el idioma, abre el menú del globo terráqueo en la barra de herramientas.

- Selecciona una carpeta para revisar su contenido actual, incluidos los archivos ocultos y los cambios locales. Si eliges una rama local de Git, se revisan solo los archivos del commit.
- Añade términos privados, como el nombre del producto. Abre cada coincidencia para examinarla en el Mac. Revisa los límites del análisis y los archivos omitidos aunque no haya coincidencias.
- Exporta el resumen o las secciones que elijas en PDF o TXT. Lee el informe antes de compartirlo. Completar el análisis no certifica que el proyecto sea seguro.

![Cuatro archivos marcados al añadir Moonpost a la búsqueda local](media/veil-audit-es.png)

## Modo sin conexión

Abre **Veil → Seguridad y privacidad** para consultar los datos locales, las conexiones y la integridad de la app. Activa **Modo sin conexión** para suspender la búsqueda y descarga de actualizaciones, la verificación remota y el envío de comentarios. Puedes seguir verificando la firma local. Un agente con acceso al proyecto original aún puede leerlo.

Actívalo en cada app por separado. No aísla a otros agentes, navegadores ni servicios del sistema. Desactívalo para volver a recibir actualizaciones.

## Seguridad y transparencia

El desarrollador ejecuta las pruebas de Swift y cuenta las omitidas por separado. Las ocho comprobaciones cubren el análisis de Swift, los secretos en los archivos y en el historial de Git, las vulnerabilidades conocidas de las dependencias, los cambios en llamadas sensibles, el manifiesto de privacidad, el comportamiento aislado de CLI y MCP, la firma y la notarización de Apple.

Estas pruebas del desarrollador solo cubren las compilaciones y los casos indicados. No examinan el contenido cifrado ni descartan transferencias en otros usos. No constituyen una certificación independiente.

| Versión | Compilación | Pruebas Swift · superadas | Omitidas | Seguridad y privacidad | Informes |
|---|---:|---:|---:|---:|---|
| [0.23.1.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) | 42 | 139 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/Audit-Summary-0.23.1.1.pdf) |
| [0.23.0.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.0.1) | 38 | 133 | 4 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/veil-privacy-0.23.0.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/Audit-Summary-0.23.0.1.pdf) |
| [0.22.1](https://github.com/Suteki/veil-releases/releases/tag/v0.22.1) | 36 | · | · | · | Sin informe publicado |

El PDF resume las dos apps. El ZIP contiene informes firmados de esta app.

En 0.23.0.1 las cifras de Swift proceden de los registros finales. El PDF reúne ambas apps. El ZIP incluye los informes firmados de las ocho comprobaciones.

### Verificar el instalador

Descarga el DMG y `veil-privacy-0.23.1.1.zip` de la misma versión. Descomprime el ZIP junto al DMG. Incluye informes firmados en PDF y JSON, un inventario de componentes y un verificador independiente de la app. Confirma la huella de la clave pública por otro canal de confianza. En Terminal, abre la carpeta que contiene `verify.py` y ejecuta este comando con Python 3.10 o posterior.

```sh
python3 -B verify.py ../Veil-0.23.1.1-macOS-arm64.dmg . --trusted-key-sha256 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5
```

## Prueba un cambio sin tocar el original

Hay que aumentar la reserva de combustible de un vuelo de Moonpost del 5 % al 8 %. Al agente le basta con `Reserve.swift`. Los datos de contacto y las direcciones del equipo de reparto quedan fuera de la copia.

[Descarga los siete archivos de ejemplo](examples/moonpost.zip) y [prepara la rama local](examples/README.md#español) en una carpeta nueva fuera de cualquier repositorio.

1. Analiza `flight/reserve` con `Moonpost` como término adicional. Deberían marcarse cuatro de los siete archivos.
2. Abre esa rama para enmascararla. [Selecciona solo `Reserve.swift`](media/veil-scope-es.png), elige **Por agente → Antigravity** y activa **Ultra**. Esta selección no inicia el agente.
3. [Compara las versiones](media/veil-compare-es.png). En la [copia enmascarada](media/veil-ultra-es.png) ya no deberían aparecer `landingReserve`, `usableFuel` ni `safetyMargin`. El multiplicador sigue visible.
4. Exporta la copia a una carpeta nueva fuera del repositorio. En un editor de texto, cambia únicamente `0.05` por `0.08` en el archivo Swift exportado.
5. Pulsa **Comprobar cambios**. Revisa las diferencias con los nombres originales, selecciona `Reserve.swift` y pulsa **Guardar por separado…**. Compara la propuesta con el original. En el repositorio debe seguir figurando `0.05`.

![Revisión del cambio con los nombres originales de las funciones](media/veil-review-es.png)

## Compara tres propuestas

Elige **Por sesión** para generar nuevos alias cada vez o **Por agente** para crear una copia y un diccionario por destinatario. Conserva cada propuesta con su diccionario. Guarda copias cifradas de los diccionarios antes de cerrar la sesión o transferir el trabajo.

![Copias independientes para Codex, Claude Code y Antigravity](media/veil-agents-es.png)

El ejemplo asigna un 7 % a Codex, un 9 % a Claude Code y un 8 % a Antigravity. Son valores de prueba. Compara las propuestas con el mismo commit de partida. Elige el 8 % y ejecuta las pruebas antes de hacer el commit.

### ¿Ultra consume menos tokens?

Abre la [comparación de tokens](media/veil-tokens-es.png) y contrasta Ultra con el enmascaramiento estándar y con el original. Los alias cortos pueden reducir el coste del enmascaramiento, aunque un archivo pequeño aún puede ocupar más tokens que el original. El recuento depende del tokenizador y de los alias. No mide el importe facturado ni la calidad de la respuesta.

## Protege la sesión con Guard

1. Abre versiones compatibles de ambas apps con la misma cuenta de macOS. Prepara la copia fuera del repositorio original.
2. Selecciona **Proteger esta sesión con Guard**. Espera la confirmación y comprueba que el ID de sesión coincide en Agent Pulse. Verifica el estado de la instantánea antes de contar con ella.
3. Para [transferir la sesión](media/veil-guard-es.png), guarda primero los demás diccionarios activos. Elige **Transferir a Guard**. Guard reutiliza la copia y los alias. Revisa la selección otra vez. El permiso de escritura no se transfiere.
4. Revisa las propuestas en Guard. Comprueba las rutas y el respaldo antes de autorizar la escritura o guarda los cambios aparte. Si queda poco espacio o el original ha cambiado, detente y revisa la situación.

## Terminal y MCP

Después de crear la rama de ejemplo, ejecuta estas comprobaciones locales en la carpeta Moonpost descomprimida.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

La CLI aplica las reglas integradas y marca tres archivos. La cuarta coincidencia de la captura se debe al término adicional `Moonpost`.

Consulta `"$veil" --help` para elegir archivos, crear paquetes cifrados, revisar propuestas, generar informes y recuperar datos. La CLI y la app mantienen registros de sesiones separados. La configuración básica de MCP no da acceso a cualquier carpeta.

Para proteger una tarea, conecta el cliente desde **Comprobación del estado → Configurar MCP** en Guard. Reinicia el cliente y comprueba `guard_preflight` y `veil_connected`. El flujo de trabajo permite aprobar la solicitud en una ventana local. Con Antigravity, Claude Code, Gemini CLI o Kiro, `veil run` prepara una transferencia de un solo uso. Verifica el código de confirmación, el destinatario, la tarea enmascarada y los archivos. La solicitud caduca tras 120 segundos sin respuesta. Cancela las solicitudes inesperadas.

## Retoma el trabajo

Antes de una tarea larga, usa **Comprobación del estado** para revisar Git, las políticas locales, el tokenizador y la recuperación. En **Herramientas → Política de enmascaramiento → Privacidad avanzada** puedes elegir cómo se asignan los nombres. Cada preparación genera nuevos alias. Para conservar el diccionario, vuelve a abrir la sesión existente.

En **Herramientas → Gestionar datos…**, exporta la bóveda y guarda la clave por separado. Comprueba el archivo antes de borrar datos. Si la sesión se interrumpió, abre su comprobante y verifica el commit y la carpeta de trabajo antes de importar los cambios.

## Límites y recuperación

- La copia incluye los archivos Swift y TypeScript elegidos de un solo commit. Quedan fuera el historial de Git, los archivos ajenos a la tarea y el contenido multimedia. Nunca envíes el diccionario, la comparación con el original, las rutas locales ni instrucciones sin revisar.
- Aunque cambien los nombres, la estructura, las cifras, las dependencias y el comportamiento pueden identificar el proyecto. El código enmascarado podría no compilar. Revisa y prueba el código restaurado en tu Mac.
- Una carpeta enmascarada no aísla un proceso del resto del Mac. Si necesitas aislamiento, usa un sistema invitado que solo tenga acceso a la copia revisada.
- Si pierdes el diccionario, quizá no puedas recuperar los nombres originales.
