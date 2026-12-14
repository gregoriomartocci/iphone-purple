# Actualización diaria del catálogo

Todo corre en la Mac, con dos servicios de launchd que arrancan solos al
prender la computadora.

## Qué hace cada uno

| Servicio                      | Qué hace                                                                | Cuándo                                              |
| ----------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------- |
| `com.iphonepurple.lector`     | El lector de WhatsApp. Si se cae, launchd lo vuelve a levantar.         | Siempre                                             |
| `com.iphonepurple.actualizar` | Arma el plan con las listas nuevas y publica lo que pasa los controles. | Cada 30 minutos y al prender la Mac, todos los días |

Corre seguido y no a una hora fija porque los proveedores mandan a cualquier
hora (Onpres, al mediodía) y un precio de ayer puede ser un equipo que ya no
está. Una corrida sin listas nuevas no interpreta nada, no cuesta nada y no
avisa. Si la Mac estuvo apagada, corre al prenderla: espera hasta diez minutos
a que el lector se conecte con WhatsApp.

## Qué publica y qué no

- Lee las listas de los últimos 3 días que todavía no se importaron.
- **No toma una lista que se está mandando**: espera a que el proveedor pase
  20 minutos sin mandar nada. Hay quien manda la lista en veinte mensajes, y
  tomar la mitad pondría en cero el resto.
- Si dos proveedores ofrecen el mismo equipo (modelo, capacidad, RAM, estado y
  original o réplica), gana el más barato.
- Precio: costo + margen del proveedor (8 %), en dólares redondeado hacia
  arriba; en pesos, por el dólar del día, redondeado a los diez mil.
- Una lista frenada por los controles (precios que saltan, una lista que se
  achica de golpe) **no se publica**: queda para revisarla en el panel.
- Un equipo con un costo imposible para su categoría (una notebook a USD 27)
  **se aparta**: no se publica y figura en los avisos. El resto de su lista sí.
- Lo que un proveedor deja de ofrecer queda en stock cero, nunca se borra.
- Fin de semana o sin listas nuevas: queda la última lista buena de cada uno.

## Dónde mirar

- Informe de cada corrida que publicó algo o falló: `informes-actualizacion/AAAA-MM-DD-HH-MM.txt`.
- Notificación de macOS en esas mismas corridas.
- El semáforo arriba de la pantalla de WhatsApp del panel.
- Log del lector: `~/Library/Logs/iphonepurple-lector.log`.

## Comandos

```sh
npm run catalogo:actualizar -- --plan   # arma el plan y lo muestra, sin publicar
npm run catalogo:actualizar             # arma y publica, como la corrida diaria
launchctl kickstart gui/$(id -u)/com.iphonepurple.actualizar   # correr ahora la diaria
launchctl print gui/$(id -u)/com.iphonepurple.lector           # estado del lector
```

## Límite

Si la Mac está apagada a esa hora, la corrida se hace cuando se prende. Si
está apagada todo el día, ese día no hay actualización. Moverlo a Railway
saca esa dependencia.
