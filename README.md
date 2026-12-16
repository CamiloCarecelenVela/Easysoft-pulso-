# Sinapsis para EasySoft

Sinapsis es el prototipo de Badass AI Lab para EasySoft: una plataforma con AI, basada en neurociencia y neuropsicología, que ayuda a cuidar la energía, el liderazgo y el sentido de pertenencia de equipos tecnológicos. Se presentará en la reunión con EasySoft de enero de 2027.

Pulso es el primer módulo de Sinapsis y con él empieza la primera fase: el check-in semanal y el tablero del equipo.

Todos los datos del prototipo son ficticios: tres equipos inventados y cuatro semanas de respuestas simuladas.

## Qué incluye

| Vista | Para quién | Qué muestra |
| --- | --- | --- |
| Pulso | Gerencia y Talento Humano | Tablero anónimo de energía, carga y conexión por equipo, temas resumidos por la AI, alerta de desgaste y una recomendación para la semana |
| Coach del líder | Líderes técnicos | Chat que lee una situación con el modelo SCARF y devuelve qué está pasando, qué decir y un guion para la conversación |
| Sprint de conexión | Equipos | Dinámica de 20 o 30 minutos para cerrar el sprint, elegida según el estado del equipo, con la explicación de por qué funciona |
| Check-in semanal (parte de Pulso) | Cada persona | Las tres preguntas de un minuto que se responderían por Teams o WhatsApp, con una micro-práctica de vuelta |
| Privacidad | Todos | Qué ve cada rol, qué no ve nadie y cómo encaja con ISO 27001 y PCI DSS |

## Estructura

- `index.html`: toda la aplicación (HTML, CSS y JavaScript, sin dependencias ni paso de build).
- `netlify/functions/coach.mjs`: función de Netlify que conecta el Coach del líder con Claude.
- `netlify.toml`: configuración de publicación y la ruta `/api/coach`.

## Verlo en local

Abre `index.html` en el navegador, o sirve la carpeta:

```sh
python3 -m http.server 8000
```

Sin la función de Netlify, el coach usa respuestas de ejemplo preparadas (modo demostración).

## Publicar en Netlify

1. Conecta este repositorio a un sitio de Netlify. No necesita comando de build; la carpeta de publicación es la raíz.
2. Para que el coach responda con AI en vivo, agrega la variable de entorno `ANTHROPIC_API_KEY` en Netlify. Opcional: `COACH_MODEL` para elegir otro modelo de Claude (por defecto `claude-sonnet-5-5`).
3. Si la clave no está o falla la llamada, la página vuelve sola al modo demostración.

## Privacidad

El prototipo sigue estos principios, que también son parte de la propuesta: participación voluntaria, datos agregados por equipo, ningún equipo visible con menos de 5 respuestas, comentarios mostrados solo como temas y conversaciones del coach privadas. Sinapsis no diagnostica ni reemplaza el apoyo de un profesional de salud mental.
