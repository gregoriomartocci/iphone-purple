# Actualización diaria del catálogo

Todo corre en la Mac, con dos servicios de launchd que arrancan solos al
prender la computadora.

## Qué hace cada uno

| Servicio                      | Qué hace                                                                | Cuándo                             |
| ----------------------------- | ----------------------------------------------------------------------- | ---------------------------------- |
| `com.iphonepurple.lector`     | El lector de WhatsApp. Si se cae, launchd lo vuelve a levantar.         | Siempre                            |
| `com.iphonepurple.actualizar` | Arma el plan con las listas nuevas y publica lo que pasa los controles. | Lunes a sábado, 12:30 de Argentina |

La hora sale de medir cuándo publica cada proveedor (desde octubre, días
hábiles): iCell 9:53, Fany 10:00, TechDog 10:15 y Provetech 11:18. A las
12:30 ya mandaron casi siempre. La Mac está en hora del Este (UTC-5), así que
en el plist figura 10:30; si se cambia la zona horaria de la Mac, hay que
ajustarlo.

## Qué publica y qué no

- Lee las listas de los últimos 2 días que todavía no se importaron.
- Si dos proveedores ofrecen el mismo equipo (modelo, capacidad, RAM, estado y
  original o réplica), gana el más barato.
- Precio: costo + margen del proveedor (10 %), en dólares redondeado hacia
  arriba; en pesos, por el dólar del día, redondeado a los diez mil.
- Una lista frenada por los controles (precios que saltan, una lista que se
  achica de golpe) **no se publica**: queda para revisarla en el panel.
- Lo que un proveedor deja de ofrecer queda en stock cero, nunca se borra.

## Dónde mirar

- Informe de cada corrida: `informes-actualizacion/AAAA-MM-DD-HH-MM.txt`.
- Notificación de macOS al terminar, con el resumen.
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
