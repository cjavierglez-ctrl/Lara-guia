# Lara Guía · prototipo

Guía turística por voz para el taxi (Taxi 90 Puerto de la Cruz). Web app instalable en el iPad que usa el GPS para contar cada parada al llegar, con botón manual de respaldo, y funciona sin cobertura una vez abierta con wifi.

## Qué hace ya
- Mapa propio de la ruta piloto Puerto de la Cruz → La Orotava → Teide (sin internet).
- «Empezar ruta» activa el GPS. La bienvenida (parada 0) se lanza a mano, tocándola, porque no siempre se sale del mismo sitio.
- Al entrar en el radio de una parada, Lara la cuenta sola (si «Automático al llegar» está marcado).
- Tocar una parada en la lista o en el mapa la cuenta a mano, al momento.
- Pausa y Callar mientras habla. Mantiene la pantalla encendida si el iPad lo permite.
- Voz del iPad por ahora; si se pone un audio grabado en la parada, usa ese.
- «Simular el recorrido» en Ajustes, para probar en casa sin moverse.

## Añadir o cambiar una parada
Desde el iPad: botón «✎ Editar paradas». Ahí se añade una parada donde estás, o pegando coordenadas de Google Maps, o tocando el mapa. También se cambia el orden, el texto, el radio y el estado. Los cambios se guardan en el iPad; «Copia de seguridad» descarga un archivo para pasarlos a la app base.

En el código:
Todo el contenido está en `data/ruta-teide.js`: coordenadas, radio en metros y texto por idioma. Después, subir `VERSION` en `sw.js` para que el iPad descargue lo nuevo.

## Instalar en el iPad
1. Abrir la dirección de la app en Safari, con wifi.
2. Compartir → «Añadir a pantalla de inicio».
3. Abrirla una vez desde el icono y permitir la ubicación. Desde ahí funciona sin cobertura.
4. Recomendado: Ajustes → Pantalla y brillo → Bloqueo automático → Nunca, durante la ruta.

## Pendiente
- Textos de la entrada a La Orotava y del Teide; coordenadas exactas de cada parada.
- Traducciones y audios grabados.
- Preguntas a Lara por voz («Lara, …»).
