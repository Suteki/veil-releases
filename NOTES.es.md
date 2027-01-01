# Veil 0.23.1.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · **Español** · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Guía de uso](https://suteki.github.io/veil-releases/0.23.1.1/es/)** · [README](README.es.md)

Veil prepara una copia de los archivos Swift y TypeScript que elijas de un commit de Git. Entrega la copia enmascarada al agente y revisa sus cambios con los nombres originales.

## Novedades de 0.23.1.1

El menú del globo permite elegir entre 15 idiomas. Esta versión añade francés, japonés, portugués de Brasil, chino simplificado, coreano, italiano, polaco, chino tradicional, turco, árabe y neerlandés. La interfaz en árabe se lee de derecha a izquierda. Los comandos y el código conservan su dirección original.

## Seguridad y privacidad

**Pruebas Swift** · 139 superadas · 5 omitidas

**Seguridad y privacidad** · 8/8 · `veil-privacy-0.23.1.1.zip`

Los informes firmados incluyen las cifras de Swift. La guía explica el alcance y la verificación.

## Decide qué compartir

- Analiza una carpeta o una rama local en busca de datos sensibles. Añade términos del proyecto y exporta un informe en PDF o TXT.
- Selecciona solo los archivos necesarios. Genera nuevos alias por sesión o un diccionario por agente. Compara el recuento estimado de tokens de Ultra con el original y el enmascaramiento estándar.
- Revisa el código y la tarea antes de enviarlos. Comprueba los cambios en el Mac y guárdalos por separado antes de elegir qué incluir en el commit.
- Usa Veil por sí solo o conecta AI Integrity Guard para crear instantáneas y deshacer cambios.

## Controla la tarea

- Al leer un repositorio, analizar datos privados o preparar una copia verás un indicador, el paso actual y el tiempo transcurrido. Para salir de una revisión pendiente, cancela o pulsa Esc. Un resultado tardío no puede volver a abrir el panel ni sustituir una selección posterior.
- Las ventanas de revisión de CLI y MCP muestran el tiempo restante. Veil rechaza las solicitudes de contexto enmascarado tras 120 segundos sin aprobación o si el cliente MCP se desconecta.
- Cuando detengas un agente, espera a que termine el proceso antes de reutilizar la carpeta. Comprueba la conexión con Guard antes de iniciar otra ejecución protegida.

## Prueba Veil

Usa los [siete archivos de Moonpost](examples/moonpost.zip) para revisar una rama, enmascarar un cálculo y comparar tres propuestas. La guía explica cómo conservar el diccionario, transferir una sesión y guardar una propuesta sin modificar el original.

## Idiomas

La interfaz, los avisos, los informes, las guías y las demostraciones de Moonpost están disponibles en los 15 idiomas. Usa los enlaces de la parte superior para cambiar de idioma.

## Instalación

Abre el DMG firmado en un Mac con chip de Apple y macOS 14 o posterior. Las actualizaciones automáticas usan el DMG. El ZIP contiene la misma app para la instalación manual. Para verificar la imagen, descarga `SHA256SUMS` en la misma carpeta y ejecuta este comando allí.

```sh
grep '  Veil-0.23.1.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Ningún análisis garantiza el 100 % de privacidad. Lee el código enmascarado y la tarea antes de compartirlos.
