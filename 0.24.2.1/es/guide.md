# Veil · 0.24.2.1

[Guía de uso](https://suteki.github.io/veil/0.24.2.1/es/) · [Descargar para Mac](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Primeros pasos

- [Resumen](#overview)
- [Comprueba el proyecto antes de compartirlo](#install)
- [Cómo compartir código para su revisión](#cases)
- [Límites y recuperación](#limits)

### Proyecto de ejemplo

- [Moonpost · Git](#moonpost-git)
- [Prueba un cambio sin tocar el original](#moonpost)
- [Compara tres propuestas](#compare)

### Instrucciones

- [Demo · Enmascaramiento y restauración](#v-demo)
- [Comprobación de privacidad · Motivos de omisión](#v-audit)
- [Rama y archivos · Dependencias](#v-scope)
- [Política de enmascaramiento · Tratamiento de números](#v-numbers)
- [Nuevos alias · Estimación de tokens](#v-rotation)
- [Antes de compartir · Informe de privacidad](#v-export)
- [Por agente · Comparar agentes](#v-recipients)
- [Copia para otro agente · ZIP](#v-zip)
- [Instrucción · Codex CLI](#v-codex)
- [Proteger esta sesión con Guard](#v-guard)
- [macOS invitado · Guard](#v-guest)
- [Devolver cambios · Reglas de devolución](#v-return)
- [Mostrar espacios en blanco](#review-changes)
- [Revisar el plan del proyecto · Deshacer](#v-apply)
- [Reanudar una sesión · Bóveda cifrada](#v-recovery)
- [Gestionar datos · Bóveda de Veil](#v-vault)
- [Comprobación del estado · Informes](#v-diagnostics)
- [Integridad de la app · Actualizaciones de Veil](#v-updates)
- [Protege la sesión con Guard](#connected)
- [Retoma el trabajo](#recovery)

### Referencia

- [Atajos y preferencias](#shortcuts)
- [Accesibilidad](#accessibility)
- [Terminal y MCP](#terminal)
- [Referencia de la CLI](#cli-reference)
- [Herramientas MCP](#mcp-tools)
- [Modo sin conexión](#offline)
- [Controla la tarea](#cancel)
- [Notas de la versión](#release)

<a id="overview"></a>

## Resumen

**Veil** es una app para macOS que te ayuda a ocultar los nombres internos de tu proyecto y a compartir solo el código que necesita un agente de IA.

Elige archivos Swift o TypeScript de un mismo commit de Git. Veil crea una copia en tu Mac y sustituye los nombres de archivos, funciones y variables por alias. Cuando el agente devuelve los cambios, Veil recupera los nombres originales para que puedas revisar el resultado y decidir qué incorporar al repositorio.

Veil funciona por sí solo. Con [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/es/) también puedes supervisar la sesión, crear instantáneas y deshacer cambios.

[GateCheck](https://github.com/Suteki/gatecheck) revisa los ajustes de seguridad de macOS, el DNS y los repositorios de Git sin modificar nada.

![Selección de un archivo, enmascaramiento, revisión del cálculo y transferencia](../media/veil-flow-es.gif)

*Moonpost es un servicio de reparto ficticio. Las capturas muestran la interfaz real de Veil. Los cambios se hacen en local y se simula la recepción en Guard. Puedes repetir el ejercicio sin enviar código a ningún modelo.*

**Ninguna comprobación automática garantiza el 100 % de privacidad.** Revisa tú mismo cada archivo y las instrucciones antes de enviarlos. Un agente local que tenga acceso a la carpeta original aún puede leerla.

<a id="install"></a>

## Comprueba el proyecto antes de compartirlo

[Descargar para Mac · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Si tu versión de Veil no puede actualizarse, instala la actual a mano una vez. Guarda los diccionarios, cierra Veil y reemplaza la app en Aplicaciones. Vuelve a abrirla y comprueba la versión.

Al abrir de nuevo la app vuelves a la ventana activa de la misma cuenta de macOS. CLI y MCP pueden funcionar en paralelo.

Abre el DMG firmado y notarizado en un Mac con chip de Apple y macOS 14 o posterior. Arrastra **Veil** a Aplicaciones y ábrelo. En la [pantalla de inicio](../media/veil-home-es.png) puedes usar **Comprobación de privacidad** antes de crear una copia. Para cambiar el idioma, abre el menú del globo terráqueo en la barra de herramientas.

![Veil](../media/veil-home-es.png)

- Selecciona una carpeta para revisar su contenido actual, incluidos los archivos ocultos y los cambios locales. Si eliges una rama local de Git, se revisan solo los archivos del commit.
- Añade términos privados, como el nombre del producto. Abre cada coincidencia para examinarla en el Mac. Revisa los límites del análisis y los archivos omitidos aunque no haya coincidencias.
- Exporta el resumen o las secciones que elijas en PDF o TXT. Lee el informe antes de compartirlo. Completar el análisis no certifica que el proyecto sea seguro.

![Comprobación de privacidad](../media/veil-scan-es.png) ![Comprobación de privacidad · Motivos de omisión](../media/veil-audit-es.png)

<a id="cases"></a>

## Cómo compartir código para su revisión

**¿Aparece el nombre del cliente en mis últimos cambios?** Ejecuta la [comprobación de privacidad](../media/veil-audit-es.png) en la carpeta con el nombre del cliente como término de búsqueda. Repite en la rama. Si solo aparece en la carpeta, puede ser un cambio sin confirmar. Revisa los archivos omitidos en ambos casos.

![Comprobación de privacidad · Motivos de omisión](../media/veil-audit-es.png)

**La fórmula de descuento es confidencial.** Lee la [copia enmascarada](../media/veil-compare-es.png). Si `0.17` revela la tarifa acordada, excluye la fórmula. Entrega al agente una prueba aparte con tarifas ficticias y revisa también el texto de la tarea.

![Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

**Necesito dos propuestas independientes.** Crea copias separadas para [Codex y Claude Code](../media/veil-agents-es.png) a partir del mismo commit. Guarda el diccionario de cada copia. Restaura los nombres y ejecuta las mismas pruebas con ambas propuestas antes de elegir.

![Por agente · Comparar agentes](../media/veil-agents-es.png)

**Un compañero corrigió el archivo mientras trabajaba el agente.** [Revisa los cambios](../media/veil-review-es.png) y guarda la propuesta por separado. Compárala con el archivo actual y aplica solo el cambio que falta para conservar la corrección de tu compañero.

![Devolver cambios](../media/veil-review-es.png)

<a id="limits"></a>

## Límites y recuperación

- La copia incluye los archivos Swift y TypeScript elegidos de un solo commit. Quedan fuera el historial de Git, los archivos ajenos a la tarea y el contenido multimedia. Nunca envíes el diccionario, la comparación con el original, las rutas locales ni instrucciones sin revisar.
- Aunque cambien los nombres, la estructura, las cifras, las dependencias y el comportamiento pueden identificar el proyecto. El código enmascarado podría no compilar. Revisa y prueba el código restaurado en tu Mac.
- Una carpeta enmascarada no aísla un proceso del resto del Mac. Si necesitas aislamiento, usa un sistema invitado que solo tenga acceso a la copia revisada.
- Si pierdes el diccionario, quizá no puedas recuperar los nombres originales.

![Política de enmascaramiento](../media/veil-policy-es.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Descarga los siete archivos](../examples/moonpost.zip). Una empresa ficticia de reparto quiere subir del 5 % al 8 % la reserva de combustible para el aterrizaje. El ZIP contiene archivos Swift y TypeScript, datos de configuración y contactos con dominios reservados. No contiene credenciales ni historial de Git.

### Prepara la rama

Extrae el ZIP en un directorio nuevo fuera de otros repositorios. Con Git instalado, abre la carpeta `Moonpost` en Terminal y ejecuta los siguientes comandos. La identidad de prueba solo se aplica a este commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Rama y archivos](../media/veil-scope-es.png)

<a id="moonpost"></a>

## Prueba un cambio sin tocar el original

Hay que aumentar la reserva de combustible de un vuelo de Moonpost del 5 % al 8 %. Al agente le basta con `Reserve.swift`. Los datos de contacto y las direcciones del equipo de reparto quedan fuera de la copia.

[Descarga los siete archivos de ejemplo](../examples/moonpost.zip) y [prepara la rama local](#moonpost-git) en una carpeta nueva fuera de cualquier repositorio.

1. Analiza `flight/reserve` con `Moonpost` como término adicional. Deberían marcarse cuatro de los siete archivos.

   ![1 · Comprobación de privacidad · Motivos de omisión](../media/veil-audit-es.png)

2. Abre esa rama para enmascararla. [Selecciona solo `Reserve.swift`](../media/veil-scope-es.png), elige **Por agente → Antigravity** y activa **Ultra**. Esta selección no inicia el agente.

   ![2 · Rama y archivos](../media/veil-scope-es.png)

3. [Compara las versiones](../media/veil-compare-es.png). En la [copia enmascarada](../media/veil-ultra-es.png) ya no deberían aparecer `landingReserve`, `usableFuel` ni `safetyMargin`. El multiplicador sigue visible.

   ![3 · Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

4. Exporta la copia a una carpeta nueva fuera del repositorio. En un editor de texto, cambia únicamente `0.05` por `0.08` en el archivo Swift exportado.

   ![4 · Ultra · Nuevos alias · Estimación de tokens](../media/veil-ultra-es.png)

5. Pulsa **Comprobar cambios**. Revisa las diferencias con los nombres originales, selecciona `Reserve.swift` y pulsa **Guardar por separado…**. Compara la propuesta con el original. En el repositorio debe seguir figurando `0.05`.

   ![5 · Devolver cambios](../media/veil-review-es.png)

<a id="compare"></a>

## Compara tres propuestas

Elige **Por sesión** para generar nuevos alias cada vez o **Por agente** para crear una copia y un diccionario por destinatario. Conserva cada propuesta con su diccionario. Guarda copias cifradas de los diccionarios antes de cerrar la sesión o transferir el trabajo.

![Por agente · Comparar agentes](../media/veil-agents-es.png)

El ejemplo asigna un 7 % a Codex, un 9 % a Claude Code y un 8 % a Antigravity. Son valores de prueba. Compara las propuestas con el mismo commit de partida. Elige el 8 % y ejecuta las pruebas antes de hacer el commit.

![Devolver cambios](../media/veil-review-es.png)

### ¿Ultra consume menos tokens?

Abre la [comparación de tokens](../media/veil-tokens-es.png) y contrasta Ultra con el enmascaramiento estándar y con el original. Los alias cortos pueden reducir el coste del enmascaramiento, aunque un archivo pequeño aún puede ocupar más tokens que el original. El recuento depende del tokenizador y de los alias. No mide el importe facturado ni la calidad de la respuesta.

![Nuevos alias · Estimación de tokens](../media/veil-tokens-es.png)

<a id="v-demo"></a>

## Demo · Enmascaramiento y restauración

Prueba el ciclo completo sin un modelo con la demostración integrada. El proyecto Moonpost descargable propone otra tarea.

1. **Demo → Previsualizar copia** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-es.png) ![1 · Rama y archivos](../media/veil-scope-es.png)

2. **Revisar y crear… → Comparar → Crear copia** · Confirma la vista previa, crea la carpeta y sustituye únicamente `+` por `-` en el archivo Swift exportado.

   ![2 · Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

3. **Comprobar cambios → Guardar por separado…** Elige una carpeta con permiso de escritura fuera del original y de la copia del agente.

   ![3 · Devolver cambios](../media/veil-review-es.png)

4. **Abrir resultado** · Compara ambos archivos. En la propuesta guardada solo debe cambiar el operador. El repositorio de ejemplo conserva el signo `+`.

   ![4 · Abrir resultado](../media/veil-saved-es.png)

<a id="v-audit"></a>

## Comprobación de privacidad · Motivos de omisión

Haz dos comprobaciones con los mismos términos. Si un término solo aparece en la carpeta, puede proceder de un archivo ignorado o un cambio sin confirmar.

1. **Herramientas → Comprobación de privacidad → Carpeta** · Incluye archivos ocultos, cambios locales y archivos que Git ignora. Omite los metadatos de .git.

   ![1 · Veil](../media/veil-home-es.png)

2. **Rama de Git** · Comprueba el último commit de una rama local sin cambiar de rama. Se excluyen el historial y los cambios locales.

3. **Otros nombres que se deben buscar** · Marcas, clientes o nombres internos separados por comas. `Moonpost, Skylark`. Usa hasta 128 nombres, incluidos los términos de la política, con un máximo de 256 bytes por nombre.

   ![2–3 · Comprobación de privacidad](../media/veil-scan-es.png)

4. **Comprobar → Revisar primero** · Revisa primero los posibles secretos y las coincidencias con términos personalizados.

5. **Omitidos** · Revisa los elementos omitidos por separado. Busca claves, contraseñas, direcciones, rutas locales, metadatos y caracteres ocultos en nombres de archivo y texto UTF-8 de hasta 1 MiB por archivo. Hasta 100.000 elementos y 256 MiB de contenido.

   ![4–5 · Comprobación de privacidad · Motivos de omisión](../media/veil-audit-es.png)

**Informe · PDF / TXT** · Los filtros de la lista no limitan el informe. Los informes usan códigos y números de línea sin rutas ni contenido de archivos. Veil conserva los resultados solo en memoria.

![Informe · PDF / TXT](../media/veil-audit-report-es.png)

**Borrar resultado** · Se borrarán los resultados y los ajustes de la comprobación. Los archivos y los informes guardados permanecerán en el disco.

Esta comprobación no ofrece una garantía del 100 %. Revisa los archivos manualmente antes de compartirlos.

<a id="v-scope"></a>

## Rama y archivos · Dependencias

Arrastra aquí una carpeta de Git o pulsa ⌘O. Elige una rama y archivos de un único commit. La copia excluye los cambios locales.

1. **Buscar rutas** · `Reserve.swift`. Comprueba el ID del commit. Al buscar un archivo se conservan las selecciones previas.

2. **Solo la selección** · Selecciona hasta 40 archivos con un tamaño total máximo de 1 MiB. Si el código es complejo, reduce la selección.

   ![1–2 · Buscar rutas](../media/veil-scope-es.png)

3. **Herramientas → Dependencias → Archivo inicial → Buscar dependencias** · Marca primero los posibles archivos. Elige el archivo inicial y examina el subconjunto sugerido. Resuelve por tu cuenta las importaciones que falten.

4. **Reemplazar selección y revisar** · Veil solo lee los archivos seleccionados del commit. Las sugerencias de dependencias son aproximadas. Revísalas y ejecuta las pruebas.

   ![3–4 · Rama y archivos · Dependencias](../media/veil-context-es.png)

**Ningún archivo coincide con estos filtros** · **Mostrar todos los archivos** · Si un archivo no se puede seleccionar, comprueba la extensión y el tamaño. Se excluyen los archivos vacíos y los mayores de 256 KiB. Desmarca otros archivos para liberar espacio. Hay límites tanto de cantidad como de tamaño total.

**Volver a cargar las ramas y borrar la selección** · La rama ha cambiado. Actualiza la lista y vuelve a seleccionarla.

<a id="v-numbers"></a>

## Política de enmascaramiento · Tratamiento de números

Configura la política antes de abrir la vista previa. Si hay una tarifa confidencial como `0.17`, decide si el agente necesita el valor real.

1. **Herramientas → Política de enmascaramiento** · El modo estándar conserva los números sencillos. El estricto conserva los cortos. El máximo sustituye todos los números. Comprueba los cálculos tras la restauración.

   ![1 · Herramientas → Política de enmascaramiento](../media/veil-policy-es.png)

2. **Personalizado → Tratamiento de números** · Para tareas pequeñas, reduce el límite de archivos. Mantén activa la verificación con el compilador si está disponible.

   ![2 · Personalizado → Tratamiento de números](../media/veil-numbers-es.png)

3. **Términos restringidos, uno por línea** · `Moonpost` ↵ `Skylark`.

4. **Aplicar política** · El administrador puede fijar límites más estrictos. Estos ajustes se conservan hasta que se cierre la ventana.

   ![3–4 · Términos restringidos, uno por línea](../media/veil-terms-es.png)

**Previsualizar copia → Informe de privacidad → Comparar** · La estructura del código y las dependencias podrían identificar el proyecto. Este informe solo cubre los archivos. Revisa la instrucción por separado.

![Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

<a id="v-rotation"></a>

## Nuevos alias · Estimación de tokens

Antes de crear la carpeta, prueba otro conjunto de nombres y compara los resultados.

1. **Herramientas → Política de enmascaramiento → Privacidad avanzada → Por sesión** · Cada sesión recibe un diccionario nuevo. Se conserva al transferirla a Veil o Guard.

   ![1 · Herramientas → Política de enmascaramiento → Privacidad avanzada → Por sesión](../media/veil-policy-es.png)

2. **Ultra · alias cortos** · Los nombres más frecuentes reciben los alias más cortos. La selección de archivos, la sangría y las reglas de privacidad se mantienen. Es más probable que los nombres cortos se repitan en sesiones independientes. Veil comprueba si hay coincidencias entre las copias de los agentes en la sesión abierta.

   ![2 · Ultra · alias cortos](../media/veil-scope-es.png)

3. **Previsualizar copia → Nuevos alias → Comparar copias** · Una estructura de código similar puede revelar el proyecto incluso si cambias todos los nombres.

   ![3 · Previsualizar copia → Nuevos alias → Comparar copias](../media/veil-ultra-es.png)

4. **Informe de privacidad → Resumen** · Compara los tokens del original, la copia estándar y la actual. Hasta la copia reducida puede superar al original. Solo el contenido de los archivos. Se excluyen las instrucciones, las respuestas, la caché y las lecturas repetidas. Los modelos pueden contar los tokens de forma distinta.

   ![4 · Nuevos alias · Estimación de tokens](../media/veil-tokens-es.png)

<a id="v-export"></a>

## Antes de compartir · Informe de privacidad

Revisa cada archivo localmente. Una importación puede revelar la marca aunque cambien todos los nombres de las funciones.

1. **Reversibilidad verificada** · La comprobación confirma que Veil puede recuperar el original antes de editarlo. No evalúa qué podría deducir un revisor.

   ![1 · Ultra · Nuevos alias · Estimación de tokens](../media/veil-ultra-es.png)

2. **Revisar y crear… → Comparar → Mostrar original** · La estructura del código y las dependencias pueden identificar el proyecto. Revisa la copia y la instrucción por separado. Este informe abarca los archivos preparados para exportar.

   ![2 · Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

3. **Crear copia** · Examina cada archivo, marca la casilla de confirmación y elige una carpeta vacía fuera del repositorio. Un agente local aún podría leer el original. Para aislarlo, abre solo la copia en un sistema macOS invitado.

   ![3 · Crear copia](../media/veil-confirmation-es.png)

4. **Herramientas → Guardar diccionario** · Para recuperar los nombres originales necesitas un diccionario o un código de recuperación. Guarda los códigos fuera de las carpetas de trabajo.

   ![4 · Reanudar una sesión · Bóveda cifrada](../media/veil-library-es.png)

**Abrir copia** · Comparte solo la carpeta generada. Conserva los nombres de archivo y los alias. Revisa los cambios y guarda el diccionario antes de cerrar.

Esta comprobación no ofrece una garantía del 100 %. Revisa los archivos manualmente antes de compartirlos.

<a id="v-recipients"></a>

## Por agente · Comparar agentes

Entrega la misma versión inicial a dos revisores con diccionarios distintos. Selecciona cada destinatario y crea carpetas separadas.

1. **Herramientas → Política de enmascaramiento → Privacidad avanzada → Por agente** · Cada agente tiene sus propios alias y su propia carpeta. Vuelve a ese agente para recoger sus cambios.

   ![1 · Herramientas → Política de enmascaramiento → Privacidad avanzada → Por agente](../media/veil-policy-es.png)

2. **Codex → Claude Code → Codex** · La nueva copia usa el mismo commit con sus propios nombres y código de recuperación. Los cambios del primer agente se quedan en la sesión actual.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-es.png)

3. **Comprobar cambios** · Repite la comprobación para cada destinatario después de guardar sus cambios en la copia correspondiente.

   ![3 · Comprobar cambios](../media/veil-review-es.png)

4. **Herramientas → Comparar agentes** · Última revisión de cada copia. Vuelve a comprobarla tras editarla.

   ![4 · Por agente · Comparar agentes](../media/veil-agents-es.png)

**Finalizar sesión** · Se cerrarán todos los diccionarios de los agentes. Guarda el código de recuperación o el diccionario de cada copia. Las carpetas permanecerán en el disco.

<a id="v-zip"></a>

## Copia para otro agente · ZIP

Para una revisión externa, parte de una carpeta de trabajo existente. Nunca incluyas el código de recuperación en el archivo que vas a enviar.

1. **Herramientas → Copiar para otro agente… → Agente** · El otro agente recibe una copia independiente.

   ![1 · Herramientas → Copiar para otro agente… → Agente](../media/veil-zip-es.png)

2. **Formato → ZIP sin metadatos de origen** · El ZIP solo contiene los archivos de la vista previa. Se excluyen las marcas de tiempo originales y los datos ocultos del Finder. El archivo no está cifrado.

3. **He revisado la nueva copia → Crear copia** · Una ejecución externa no hereda la protección de Guard. Reanuda la sesión en Veil para activarla.

   ![2–3 · Formato → ZIP sin metadatos de origen](../media/veil-format-es.png)

4. **Código privado de recuperación** · Guarda este código por separado. Comparte solo la copia con el agente. Para revisar los cambios, elige la misma rama, los mismos archivos y la misma política. Selecciona Reanudar. Extrae primero el ZIP.

   ![4 · Código privado de recuperación](../media/veil-receipt-es.png)

**Reanudar… → Elegir copia → Comprobar cambios** · Comprueba el código de devolución, la rama, el commit, la política y los archivos seleccionados.

<a id="v-codex"></a>

## Instrucción · Codex CLI

Para enviar una solicitud directa, usa una copia para Codex con Codex CLI instalado. Revisa la política antes de crearla.

1. **Herramientas → Política de enmascaramiento → Permitir las solicitudes aprobadas de Codex y el acceso del invitado a la red → Aplicar política** · Codex CLI se ejecuta en este Mac y envía la tarea y el contexto del espacio de trabajo al proveedor. Antes de iniciar, se comprueba si los comandos pueden acceder al original. No es una máquina virtual.

   ![1 · Instrucción · Codex CLI](../media/veil-terms-es.png)

2. **Instrucción → Tarea o mensaje del compilador → Previsualizar la solicitud exacta** · Sustituye los nombres de clientes por funciones. Quita las rutas de los mensajes del compilador y revisa cada línea del texto de salida.

   ![2 · Instrucción → Tarea o mensaje del compilador → Previsualizar la solicitud exacta](../media/veil-draft-es.png)

3. **He revisado la solicitud y la copia → Enviar a Codex** · Aprueba el envío solo si tanto la copia como el mensaje pueden salir de este Mac.

   ![3 · He revisado la solicitud y la copia → Enviar a Codex](../media/veil-consent-es.png)

**Reformular en el Mac · Sugerir nombres** · Las sugerencias locales requieren el modelo de Apple en el dispositivo. Veil no controla lo que pegas manualmente ni los chats directos.

**La política de esta sesión desactiva las solicitudes de red.** Guarda el diccionario y revisa la política antes de preparar otra sesión. Respeta las restricciones del administrador.

**Detener solicitud** · Solicitud detenida. Revisa los cambios que ya se hayan escrito.

<a id="v-guard"></a>

## Proteger esta sesión con Guard

Abre Guard en el mismo Mac y crea la carpeta en Veil. La conexión por sí sola no confirma que haya una instantánea del proyecto.

1. **Comprobar conexión → Proteger esta sesión con Guard** · Pulse recibe los contadores. Guard crea una instantánea antes de escribir en el proyecto.

2. **Estadísticas de la sesión** · Comprueba el ID de sesión en Pulse. Revisa la ruta y el espacio libre antes de autorizar la escritura.

   ![1–2 · Comprobar conexión → Proteger esta sesión con Guard](../media/veil-guard-es.png)

3. **Transferir a Guard** · Solo se transferirá la copia activa. Se cerrarán los diccionarios de los demás agentes. Guarda antes los diccionarios o sus códigos de recuperación.

4. **Transferir sesión** · El diccionario, las rutas del espacio de trabajo y las reglas de devolución se transfieren a la otra app de este Mac. La copia permanece en su sitio. Tras la confirmación, esta ventana libera la sesión. Vuelve a revisar los cambios antes de aplicarlos.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-es.png)

**Protección de la sesión por Guard sin confirmar** · Protección sin confirmar. Las solicitudes de Codex y la escritura en el proyecto están en pausa.

Sin confirmación. Comprueba ambas ventanas antes de escribir.

<a id="v-guest"></a>

## macOS invitado · Guard

El arranque del sistema invitado se encuentra en la vista Veil de Guard. Usa un destinatario compatible y una carpeta exportada.

1. **Guard · Veil → Herramientas → macOS invitado** · Elige una imagen APFS de macOS limpia, preparada y sin datos personales. Veil creará un clon. No se activará ningún filtro del sistema. NAT puede acceder a direcciones locales.

2. **Agente → Permitir la conexión de red del invitado mediante NAT** · Deja la red desactivada para tareas locales. Nunca montes el repositorio original en el sistema invitado.

3. **Elegir base e iniciar clon** · En el sistema invitado, copia los archivos de `Input` a `Export/Project`. Abre Terminal en `Export/Project` e inicia el agente. Apaga el sistema invitado al terminar.

   ![1–3 · macOS invitado · Guard](../media/veil-guest-es.png)

4. **Resultado de la importación** · Examina los archivos devueltos y rechaza cualquier adición inesperada.

   ![4 · Resultado de la importación](../media/veil-review-es.png)

<a id="v-return"></a>

## Devolver cambios · Reglas de devolución

Si un identificador nuevo o el cambio de nombre de un archivo bloquea la revisión, conserva la carpeta editada. Verifica el destinatario y el código de recuperación.

1. **Comprobar cambios** · Conserva el conjunto de archivos original. Comprueba los nombres, tamaños, enlaces y archivos adicionales.

   ![1 · Comprobar cambios](../media/veil-review-es.png)

2. **Herramientas → Reglas de devolución** · Define tus propias rutas para archivos nuevos o renombrados, los alias que se eliminarán y los nombres locales de los símbolos nuevos. Nunca pegues reglas proporcionadas por un agente.

3. **Guardar reglas → Comprobar cambios** · Por ejemplo, asigna el identificador nuevo `extra` a `amount` solo si ese nombre está libre. Revisa las diferencias otra vez.

   ![2–3 · Herramientas → Reglas de devolución](../media/veil-rules-es.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Marcador desconocido o dañado. Pide al agente que conserve los alias y los delimitadores de cadenas.

Nombre ambiguo o nuevo. Indica un alias o añade un nombre en Reglas de devolución.

**Devolución en pausa** · Conserva la copia y tu código privado de recuperación. Consulta el motivo anterior.

<a id="review-changes"></a>

## Mostrar espacios en blanco

**Comprobar cambios → Solo cambios** · Tras revisar las ediciones, usa las flechas bajo la lista para cambiar de archivo y las que están sobre el código para cambiar de modificación.

![Devolver cambios](../media/veil-review-es.png)

**Mostrar espacios en blanco** · Comprueba la sangría y los finales de línea. Las marcas aparecen automáticamente si solo cambiaron espacios o caracteres ocultos.

![Mostrar espacios en blanco](../media/veil-whitespace-es.png)

**Revisar el plan del proyecto…** · Por ejemplo, conserva el nuevo multiplicador y omite un cambio ajeno en otro fragmento. Guarda los archivos restaurados completos por separado. Para fragmentos, eliminaciones o cambios de nombre, revisa el plan antes de confirmar. Al renombrar se seleccionan ambas rutas.

![Revisar el plan del proyecto](../media/veil-plan-es.png)

<a id="v-apply"></a>

## Revisar el plan del proyecto · Deshacer

Para probar parte de una corrección, selecciona sus fragmentos y revisa el plan. Para una propuesta aparte, elige archivos completos.

1. **Comprobar cambios → Guardar por separado…** Para guardar en otra carpeta, selecciona archivos completos sin eliminaciones.

   ![1 · Comprobar cambios → Guardar por separado…](../media/veil-review-es.png)

2. **Revisar el plan del proyecto…** Verifica el repositorio, la rama y el commit. Examina las altas, sustituciones y eliminaciones. Detente si alguien modificó las mismas líneas. Resuelve los cambios preparados en Git antes de escribir.

3. **Apruebo los cambios indicados → Escribir en el proyecto** · Veil guarda una copia de seguridad cifrada antes de escribir. Para deshacer la operación se necesita acceso al llavero. No se crea ningún commit. Revisa los cambios de Git y ejecuta tus pruebas.

   ![2–3 · Revisar el plan del proyecto](../media/veil-plan-es.png)

4. **Herramientas → Bóveda cifrada → Copias de seguridad → Revisar la operación de deshacer** · Copias de seguridad. Abre el repositorio correspondiente para deshacer los cambios.

   ![4 · Herramientas → Bóveda cifrada → Copias de seguridad → Revisar la operación de deshacer](../media/veil-undo-es.png)

**Escribir mediante Guard** · Transfiere esta sesión a Guard para escribir en el proyecto.

**Combinar cambios sin solapamientos antes de revisar** · El contenido cambió. Actualiza la vista previa o revisa una fusión de tres vías.

<a id="v-recovery"></a>

## Reanudar una sesión · Bóveda cifrada

Usa una sesión guardada o tu código privado. Una copia nueva de la misma rama tendrá otros alias.

1. **Herramientas → Bóveda cifrada → Ajustes → Guardar diccionarios automáticamente** · Se aplica a las nuevas carpetas de trabajo. Veil cifra los diccionarios en este Mac y permite recuperarlos tras una interrupción. Para exportar a ZIP, guarda el código de recuperación por separado.

   ![1 · Herramientas → Bóveda cifrada → Ajustes → Guardar diccionarios automáticamente](../media/veil-retention-es.png)

2. **Sesiones → Abrir** · Abre la bóveda y elige una copia guardada. No se iniciará ningún agente automáticamente.

3. **Elegir nuevas rutas…** Si las rutas han cambiado, vuelve a elegir el repositorio y la carpeta de la copia en la bóveda.

   ![2–3 · Sesiones → Abrir](../media/veil-library-es.png)

4. **Reanudar… → Elegir copia** · Selecciona los mismos archivos y el mismo commit. Introduce el código privado y elige la carpeta con los cambios.

   ![4 · Reanudar… → Elegir copia](../media/veil-scope-es.png)

**Sesión rechazada. Comprueba la rama, la copia y la política.** Comprueba el código de devolución, la rama, el commit, la política y los archivos seleccionados.

**Eliminar registro** · El espacio de trabajo, los códigos de retorno y las copias de seguridad siguen disponibles.

<a id="v-vault"></a>

## Gestionar datos · Bóveda de Veil

Diccionarios guardados, copias de seguridad y el diario local. Las apps independientes Veil y Guard usan bóvedas distintas.

1. **Herramientas → Gestionar datos… → Exportar…** El archivo incluye los registros vigentes. Traslada los proyectos originales, las carpetas de los agentes y los cambios por separado. Las fechas de caducidad no cambian. Muestra o copia la clave y guárdala en un lugar seguro.

   ![1 · Gestionar datos · Bóveda de Veil](../media/veil-vault-es.png)

2. **He guardado la clave → Elegir carpeta y exportar…** Cada archivo recibe una clave nueva. La necesitarás para abrirlo. Guardar la clave por separado del archivo.

   ![2 · He guardado la clave → Elegir carpeta y exportar…](../media/veil-export-es.png)

3. **Importar… → Elegir archivo… → Clave del archivo → Verificar archivo** · Comprueba la clave y los registros que se añadirán antes de importar. Conserva el almacén original hasta verificar la exportación.

4. **Importar** · Abre solo tus propios archivos. La importación conserva los proyectos sin cambios y omite los registros idénticos.

   ![3–4 · Importar… → Elegir archivo… → Clave del archivo → Verificar archivo](../media/veil-import-es.png)

**Borrar todo…** Se eliminarán todos los diccionarios, copias de seguridad y eventos de esta bóveda de Veil. Ya no podrás reanudar estas sesiones ni deshacer las escrituras a partir de estas copias de seguridad. Las carpetas compartidas y los archivos ZIP independientes se conservarán. Introduce la palabra indicada solo si deseas borrar todo el almacén.

![Borrar todo…](../media/veil-clear-es.png)

**Clave incorrecta, archivo dañado o formato de archivo incompatible.** Comprueba el acceso a la clave y al archivo. Haz una copia de seguridad antes de la recuperación.

<a id="v-diagnostics"></a>

## Comprobación del estado · Informes

Comprueba el estado del sistema antes de una tarea larga. Si faltan estimaciones, revisa el contador de tokens antes de cambiar la política de enmascaramiento.

1. **Comprobación del estado** · Esta comprobación de la bóveda lee como máximo un registro. Exporta el archivo para verificar todos los registros.

   ![1 · Comprobación del estado](../media/veil-components-es.png)

2. **Diagnóstico en JSON…** Solo resultados y recuentos de la comprobación. Sin rutas, contenido de archivos ni claves.

   ![2 · Diagnóstico en JSON…](../media/veil-details-es.png)

3. **Informe → Contenido del informe** · Abre el informe tras preparar la copia. Selecciona solo las cifras que quieras compartir. Para una nota breve, elige TXT.

4. **Formato · PDF / TXT** · Se excluyen las rutas, el código y las claves. El archivo exportado no está cifrado.

   ![3–4 · Comprobación del estado · Informes](../media/veil-report-es.png)

**Veil → Enviar comentarios…** Describe el problema sin incluir comandos, código ni marcas de formato. El desarrollador recibirá tus comentarios. No se adjuntan archivos ni registros.

![Veil → Enviar comentarios…](../media/veil-feedback-es.png)

<a id="v-updates"></a>

## Integridad de la app · Actualizaciones de Veil

Si tu versión de Veil no puede actualizarse, instala la actual a mano una vez. Guarda los diccionarios, cierra Veil y reemplaza la app en Aplicaciones. Vuelve a abrirla y comprueba la versión.

Guarda los diccionarios y cierra el proyecto antes de actualizar. Consulta las comprobaciones de la versión instalada.

1. **Veil → Seguridad y privacidad → Verificar localmente** · Solo hay informes si se han publicado para esta versión. Una firma válida no certifica la privacidad.

2. **Comparar con GitHub** · GitHub recibe una solicitud de la etiqueta de versión. Las sumas de comprobación se comparan en este Mac.

   ![1–2 · Integridad de la app](../media/veil-privacy-es.png)

3. **Buscar actualizaciones…** Veil solo se reinicia si no hay proyectos abiertos. Al buscar actualizaciones, no se envían archivos ni diccionarios a GitHub.

   ![3 · Veil → Buscar actualizaciones…](../media/veil-updates-es.png)

Las sumas de comprobación no coinciden. Deja de compartir proyectos y vuelve a instalar la versión firmada.

**Modo sin conexión** · Las comprobaciones de red y el envío de comentarios están en pausa. Puedes verificar la firma localmente. Solo esta aplicación queda sin conexión. Los agentes, el navegador, los servicios del sistema y otras aplicaciones pueden seguir conectándose.

<a id="connected"></a>

## Protege la sesión con Guard

1. Abre versiones compatibles de ambas apps con la misma cuenta de macOS. Prepara la copia fuera del repositorio original.

   ![1 · Ultra · Nuevos alias · Estimación de tokens](../media/veil-ultra-es.png)

2. Selecciona **Proteger esta sesión con Guard**. Espera la confirmación y comprueba que el ID de sesión coincide en Agent Pulse. Verifica el estado de la instantánea antes de contar con ella.

   ![2 · Proteger esta sesión con Guard](../media/veil-guard-es.png)

3. Para [transferir la sesión](../media/veil-guard-es.png), guarda primero los demás diccionarios activos. Elige **Transferir a Guard**. Guard reutiliza la copia y los alias. Revisa la selección otra vez. El permiso de escritura no se transfiere.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-es.png)

4. Revisa las propuestas en Guard. Comprueba las rutas y el respaldo antes de autorizar la escritura o guarda los cambios aparte. Si queda poco espacio o el original ha cambiado, detente y revisa la situación.

   ![4 · Revisar el plan del proyecto](../media/veil-plan-es.png)

<a id="recovery"></a>

## Retoma el trabajo

Antes de una tarea larga, usa **Comprobación del estado** para revisar Git, las políticas locales, el tokenizador y la recuperación. En **Herramientas → Política de enmascaramiento → Privacidad avanzada** puedes elegir cómo se asignan los nombres. Cada preparación genera nuevos alias. Para conservar el diccionario, vuelve a abrir la sesión existente.

![Comprobación del estado](../media/veil-components-es.png) ![Reanudar una sesión · Bóveda cifrada](../media/veil-library-es.png)

En **Herramientas → Gestionar datos…**, exporta la bóveda y guarda la clave por separado. Comprueba el archivo antes de borrar datos. Si la sesión se interrumpió, abre su comprobante y verifica el commit y la carpeta de trabajo antes de importar los cambios.

![Gestionar datos · Bóveda de Veil](../media/veil-vault-es.png)

<a id="shortcuts"></a>

## Atajos y preferencias

Usa estos atajos en la aplicación. Cierra primero los cuadros de diálogo. La búsqueda se limita a la lista actual.

- `⌘O` · Elegir repositorio
- `⌘K` · Buscar un comando
- `⌘F` · Buscar

![Veil](../media/veil-home-es.png)

### Tema

Sistema · Claro · Oscuro · MIL

![Accesibilidad](../media/veil-accessibility-es.png)

### Veil → Buscar actualizaciones…

Termina las tareas y guarda el trabajo antes de actualizar. Vuelve a abrir la aplicación desde Aplicaciones y comprueba la versión.

![Veil → Buscar actualizaciones…](../media/veil-updates-es.png)

### Veil → Enviar comentarios…

Indica la versión, los pasos y el resultado esperado. Elimina rutas privadas, claves y texto del proyecto antes de enviar.

![Veil → Enviar comentarios…](../media/veil-feedback-es.png)

<a id="accessibility"></a>

## Accesibilidad

**Tema → Accesibilidad** · Elige un perfil de visión del color o el modo monocromo. Activa las formas y aumenta el contraste. Cada app tiene sus propios ajustes.

![Accesibilidad](../media/veil-accessibility-es.png)

**Paleta de colores**

- Protanopía · rojo

- Deuteranopía · verde

- Tritanopía · azul

- Monocromo

- Usar formas y patrones

- Aumentar el contraste

<a id="terminal"></a>

## Terminal y MCP

Después de crear la rama de ejemplo, ejecuta estas comprobaciones locales en la carpeta Moonpost descomprimida.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

La CLI aplica las reglas integradas y marca tres archivos. La cuarta coincidencia de la captura se debe al término adicional `Moonpost`.

Consulta `"$veil" --help` para elegir archivos, crear paquetes cifrados, revisar propuestas, generar informes y recuperar datos. La CLI y la app mantienen registros de sesiones separados. La configuración básica de MCP no da acceso a cualquier carpeta.

En Guard, abre **Ajustes → Comprobación del estado → Configurar MCP** y configura Guard y Veil por separado para el mismo cliente. Reinícialo y comprueba `guard_status` y `veil_status`. Para la transferencia protegida, activa **Tareas protegidas con aprobación** en ambos servidores, reinicia el cliente y comprueba `guard_preflight` y `veil_connected`.

![Veil · MCP](../media/veil-mcp-es.png)

Con Antigravity, Claude Code, Gemini CLI o Kiro, `veil run` prepara una transferencia de un solo uso. Verifica el código de confirmación, el destinatario, la tarea enmascarada y los archivos. La solicitud caduca tras 120 segundos sin respuesta. Cancela las solicitudes inesperadas.

![Instrucción → Tarea o mensaje del compilador → Previsualizar la solicitud exacta](../media/veil-draft-es.png)

<a id="cli-reference"></a>

## Referencia de la CLI

Ejecuta los ejemplos en Terminal. Sustituye los marcadores en mayúsculas por tus valores. Pon entre comillas las rutas con espacios.

Trabaja desde el repositorio Moonpost. Usa una rama local y rutas relativas. No compartas los recibos, los identificadores ni las diferencias.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Comando | Resultado |
| --- | --- |
| `--version` · `--help` | Comprueba la versión instalada y los argumentos admitidos. |
| `scan` | Analiza hasta 12 000 bytes UTF-8 de la entrada estándar. |
| `audit FOLDER [LOCAL_BRANCH]` | Examina una carpeta o el commit de una rama. Revisa las omisiones incluso si la operación termina con éxito. |
| `branches REPO` · `files REPO BRANCH` | Lista las ramas con sus commits o los archivos aptos. |
| `scope REPO BRANCH ROOT FILE...` | Estima las dependencias dentro de la selección. |
| `preview REPO BRANCH FILE...` | Examina el contenido enmascarado y compara los tokens. |
| `privacy REPO BRANCH FILE...` | Consulta el resumen de riesgos. Revisa los archivos a mano. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Guarda un resumen en un archivo nuevo. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Crea una carpeta de trabajo o un ZIP sin cifrar. Guarda el recibo por separado. |
| `connected` · `run REPO BRANCH [FILE...]` | Comprueba Guard y envía la tarea por la entrada estándar. Codex se ejecuta directamente tras la aprobación. Los demás clientes compatibles usan un código de un solo uso. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Las comprobaciones locales requieren aprobación y pueden ejecutar código del proyecto. |
| `undo REPO BACKUP_ID` | Revisa primero la reversión. Al confirmar, se escriben los cambios. |
| `sample PARENT WIDTH HEIGHT` | Genera archivos de prueba. |
| `--consent diagnostics` | Muestra datos de diagnóstico agregados con consentimiento. |
| `mcp-config` | Muestra la configuración del cliente. Reinícialo tras cambiarla. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Servidor local por entrada y salida estándar. Control-D termina una prueba manual. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Una comprobación correcta genera un informe. Revisa `flagged`, `skipped`, `truncated`, `detailsOmitted`. Compara la carpeta con la rama para detectar cambios locales.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Pon las opciones antes del comando. Tras exportar, usa el mismo commit, archivos, configuración y recibo privado. Vuelve a revisar el plan si cambia. Nunca automatices la aprobación.

| Comando | Resultado |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Revisa los cambios o guarda los archivos restaurados por separado. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Lee el plan. Aprueba solo el hash exacto que revisaste. Aplicar modifica el original. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Lee la tarea de la entrada estándar. Revísala antes de enviarla a Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Restaura los nombres en una respuesta leída de la entrada estándar. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Guarda, enumera, reanuda o transfiere sesiones para revisarlas. Revocar impide recuperar la sesión. |

![Rama y archivos](../media/veil-scope-es.png)

### Opciones

`veil [OPTIONS] COMMAND [ARGS...]`

| Opciones | Resultado |
| --- | --- |
| `policy JSON` · `--policy JSON` | Mantén la misma política durante toda la sesión. |
| `--ultra` · `--agent NAME` | Alias cortos o una copia por destinatario. |
| `--compiler` · `--stub PATH` | Exige comprobaciones del compilador o un sustituto fijo de una dependencia. |
| `--decisions JSON` | Decisiones locales sobre archivos y nombres. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Elige rutas o cambios numerados desde cero. Combina solo cambios sin solapamiento. |
| `--approve DIGEST` | Vincula la aprobación al hash mostrado. |
| `--codex PATH` | Ejecutable local de Codex de confianza. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Política de enmascaramiento](../media/veil-policy-es.png)

### Ejemplo · --policy

Guarda el archivo JSON fuera del proyecto e indica su ruta. La política del equipo puede imponer límites más estrictos.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## Herramientas MCP

El cliente puede reenviar los resultados. Evita incluir secretos en los argumentos.

Muestra la configuración del cliente. Reinícialo tras cambiarla.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-es.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Acceso | Resultado |
| --- | --- |
| `veil_status` | Nivel de acceso y versión. |
| `veil_scan {"text":"demo@example.invalid"}` | Analiza el texto enviado, hasta 12 000 bytes UTF-8. El cliente ya ve ese texto. |

### veil_privacy

La selección se fija al iniciar. Reinicia el servidor para cambiar los archivos.

![Comprobación de privacidad · Motivos de omisión](../media/veil-audit-es.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Resultado |
| --- | --- |
| `veil_privacy` | Consulta el resumen de riesgos. Revisa los archivos a mano. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texto o PDF en base64. |

### --share-masked

Permite leer los datos enmascarados solo tras revisarlos y con `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Revisar y crear… → Comparar → Mostrar original](../media/veil-compare-es.png)

| MCP | Resultado |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Lista los alias y lee por ID. Pasa `nextOffset` como `offset` para continuar. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Proteger esta sesión con Guard](../media/veil-guard-es.png)

| MCP | Resultado |
| --- | --- |
| `veil_connected` | Comprueba la conexión con Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Acepta la transferencia en tres minutos o comienza con una tarea sin secretos. Confirma localmente. |
| `veil_files` · `veil_read {"id":"1"}` | Lista los alias y lee por ID. Pasa `nextOffset` como `offset` para continuar. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Envía a la memoria el archivo enmascarado completo. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texto o PDF en base64. |
| `veil_review` · `veil_end` | Envía a revisión sin aplicar o descarta los cambios pendientes. |

Comienza con `veil_start` o `veil_accept`. Mantén abierto el mismo servidor hasta la revisión. Tras 15 minutos de inactividad, confirma de nuevo el acceso. Un fallo puede perder los cambios que siguen en memoria. Si Guard se reinicia, comprueba la instantánea y crea una sesión nueva.

Estos ajustes solo se aplican a este servidor. Revisa por separado los demás permisos de archivos y shell del cliente.

### Si falta una herramienta

Cambia los argumentos de la entrada existente sin añadir otro servidor. Reinicia el cliente y consulta las herramientas. Comprueba la ruta del ejecutable después de actualizar. Para desconectar, quita la entrada y reinicia el cliente.

<a id="offline"></a>

## Modo sin conexión

Abre **Veil → Seguridad y privacidad** para consultar los datos locales, las conexiones y la integridad de la app. Activa **Modo sin conexión** para suspender la búsqueda y descarga de actualizaciones, la verificación remota y el envío de comentarios. Puedes seguir verificando la firma local. Un agente con acceso al proyecto original aún puede leerlo.

![Modo sin conexión](../media/veil-privacy-es.png)

Actívalo en cada app por separado. No aísla a otros agentes, navegadores ni servicios del sistema. Desactívalo para volver a recibir actualizaciones.

<a id="cancel"></a>

## Controla la tarea

- Al leer un repositorio, analizar datos privados o preparar una copia verás un indicador, el paso actual y el tiempo transcurrido. Para salir de una revisión pendiente, cancela o pulsa Esc. Un resultado tardío no puede volver a abrir el panel ni sustituir una selección posterior.
- Las ventanas de revisión de CLI y MCP muestran el tiempo restante. Veil rechaza las solicitudes de contexto enmascarado tras 120 segundos sin aprobación o si el cliente MCP se desconecta.
- Cuando detengas un agente, espera a que termine el proceso antes de reutilizar la carpeta. Comprueba la conexión con Guard antes de iniciar otra ejecución protegida.

![Controla la tarea](../media/veil-progress-es.png)

<a id="release"></a>

## Notas de la versión

[Notas de la versión · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Mostrar espacios en blanco](#review-changes) · Tras revisar las ediciones, usa las flechas bajo la lista para cambiar de archivo y las que están sobre el código para cambiar de modificación.

![Mostrar espacios en blanco](../media/veil-whitespace-es.png)

[Accesibilidad](#accessibility) · Elige un perfil de visión del color o el modo monocromo. Activa las formas y aumenta el contraste. Cada app tiene sus propios ajustes.

![Accesibilidad](../media/veil-accessibility-es.png)

### Instalación


Abre el DMG firmado en un Mac con chip de Apple y macOS 14 o posterior. Las actualizaciones automáticas usan el DMG. El ZIP contiene la misma app para la instalación manual. Para verificar la imagen, descarga `SHA256SUMS` en la misma carpeta y ejecuta este comando allí.

![Veil → Buscar actualizaciones…](../media/veil-updates-es.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Ningún análisis garantiza el 100 % de privacidad. Lee el código enmascarado y la tarea antes de compartirlos.
