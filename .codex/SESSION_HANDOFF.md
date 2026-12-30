# Revisión W53 - 2026-12-30

- Lucas pidió retomar Panini en la próxima revisión. El calendario interno inició la corrida 29 a las 12:00:14 ART tras el arranque oculto. Sin POST ni reenvíos. La API y SQLite en solo lectura confirmaron W27–W53 sin huecos USA. W53 incluyó ocho números, cuatro TPB y un Omnibus de tapa dura separado. Tres altas y cero pendientes. Histórico incremental terminado a las 12:03 con cuatro altas. Sin errores en ambas etapas. Integridad, historial previo, decisiones y enlaces propios verificados.
- Apagado solicitado y verificado a las 14:51 ART con el lanzador habitual oculto. Servidor, bot y navegador de Panini detenidos, puerto 8787 cerrado y archivos PID ausentes. SQLite íntegra. El estado persistido de W53 quedó en panini_update con running=true por la interrupción, sin proceso activo. Verificar los indicadores de actividad de la API en el próximo arranque.
- Telegram estaba habilitado, sin error registrado ni sugerencias que enviar. El flujo difiere el resumen hasta completar las fuentes españolas. No llegó al envío, no hay recibo y el respaldo aún no vencía. No repetir W53 ni reenviar avisos.
- Panini procesó 1.775 de 2.980 fichas. Hubo 47 coincidencias (46 ediciones nuevas), 1.542 sin cruce USA, 32 sin contenido utilizable, 152 tiempos de espera agotados y dos HTTP 404 de Hulk 10 y 11. El 11 ya tiene ficha vigente leída con igual ISBN y contenido. En la próxima revisión conciliar las 1.205 restantes y los fallos con el importador nativo, verificar Universo Marvel (no iniciado) y evitar repetir las fichas recuperadas. D-051 y D-052.

# Consulta de Submundo - 2026-12-28

- D-058. El lote de tres tomos no estaba disponible. Comparada la importación del nº 3 con el Omnibus local. Revalidar las ofertas y el porte del paquete embalado antes de comprar. Sin cambios en el inventario ni en el servidor.

# Consulta de reediciones - 2026-12-28

- D-057. Sin reedición de Spider-Man #24–34 anunciada en Marvel Must-Have en el avance 2027. Revisar las correspondencias por número si se publica otro índice. Servidor apagado y colección sin cambios.

# Consulta de ediciones y apagado - 2026-12-28

- Servidor y bot detenidos por solicitud expresa. Sin archivos PID ni respuesta HTTP en 8787. D-056. Revisadas las ediciones anteriores al Clon y Webspinners sin modificar el inventario. Para los índices de 2027 separar los doce números anteriores a Matanza Máxima de los nueve posteriores.

# Consulta arácnida - 2026-12-28

- D-055. Durante la consulta previa se verificaron la vista de Spider-Man de 1990 y el detalle de ediciones. Consulta de solo lectura. Al comparar Tangled Web usar los 22 números de la serie, incluidos #16–17, ausentes en el catálogo de apariciones. Los dos anuncios del avance aún no detallan el contenido USA.

# Consulta de tomos grandes - 2026-12-28

- D-054. Cotejados los 16 tomos y tres Marvel Gold de noviembre con el avance de Panini España. Los dos Marvel Héroes aún carecen de desglose USA en el avance. Conservar los pendientes hasta verificar los índices. Sin cambios de catálogo, colección ni servidor.

## Telegram · 13/12/2026

- [DONE][TEMAS-20261213] Spider Tracker usa 1350 para texto, documentos y respuestas en Codex - Logs, conservando los demás destinos. 0.1.27. Cobertura local 100% y pruebas de enrutamiento sin envíos de prueba.

# Consulta editorial - 2026-12-20

- D-053. Verificados ISBN y portada del tomo 1 en un lote de tres. Sin oferta individual con envío directo confirmado a Argentina. Las ofertas y los gastos de reenvío requieren nueva consulta antes de comprar. Sin cambios en la colección ni en el servidor.

# Criterio TPB y apagado local - 2026-12-16

- La automatización mantiene el calendario, proyecto y estado activo con el criterio D-052 verificado en su instrucción. Sentry: Lost in the Void TPB #1 queda fuera del resumen bajo el criterio nuevo. Su decisión en la aplicación sigue pendiente.
- Lucas pidió apagar Spider Tracker. API oficial confirmó que las cinco operaciones estaban inactivas. Lanzador habitual oculto detuvo el servidor y su bot de Telegram. Verificados ambos procesos ausentes, conexión rechazada en 8787 y archivos PID ausentes. La automatización conserva el siguiente arranque habitual.

# Revisión W51 - 2026-12-16

- D-051. El lanzador habitual inició el servidor oculto. El calendario interno arrancó la única corrida W51 a las 12:00:56 ART y el flujo terminó a las 15:42:43 ART. La API oficial confirmó las cinco operaciones inactivas al cierre. SQLite en solo lectura confirmó W27–W51 sin huecos y quick_check correcto.
- USA revisó 23 fichas, con 5 altas, una sugerencia pendiente (Sentry: Lost in the Void TPB #1) y cero fallos. El catálogo incremental agregó 7 números sin errores. Universo Marvel leyó 7 fichas, con 4 coincidencias y 3 sin correspondencia USA. Su cola quedó vacía.
- Panini intentó 2.917 fichas y registró 304 tiempos de espera agotados en el navegador. Dos fichas de control cargaron en sesiones nuevas. Tras el cierre se reintentaron las 304 con el lector, el parser y el importador habituales. Se leyeron todas: 300 sin correspondencia USA y 4 sin contenido USA utilizable. Total español de la semana tras el reintento: 4 coincidencias, 2.883 fichas sin correspondencia y 37 sin contenido USA utilizable. Cero fallos de descarga pendientes y decisiones de colección verificadas.
- El resumen nativo terminó con incidencias y el flujo no guarda recibo de apagado para ese caso. La sugerencia sí tiene recibo local. El respaldo de 16 semanas aún no vencía. Se conservó el historial de W51 y no se repitió el resumen. Recibo del reintento en data/weekly-2026-W51-panini-retry.jsonl, ignorado. USER_QUEUE sin pedidos pendientes.

# Disparador semanal en Codex - 2026-12-09

- D-051. «Spider Tracker · Revisión semanal de cómics» quedó activa como tarea local del proyecto, con chat nuevo los miércoles a las 12:00 ART. Próximo horario 16/12/2026 a las 12:00 ART. La tarea de Windows quedó deshabilitada y se archivaron su XML y marcador. La API habitual confirmó la programación interna y la deduplicación activas. La primera revisión de recuperación se ejecutó en este chat. La próxima ejecución programada aún no ocurrió.
- La tarea de Windows sí disparó W50 el 09/12 a las 12:00 ART. El flujo terminó a las 13:19 ART con 25 fichas USA, 6 altas, 2 sugerencias en ese momento, 4 altas en el catálogo incremental y 20 coincidencias en fuentes españolas. W27–W50 completas en SQLite y cero fichas USA con error pendiente. No se repitió la corrida ni su resumen.
- Universo Marvel tuvo 1.641 fichas pendientes de tandas anteriores. Se leyeron y aplicaron todas mediante el importador existente, con 350 coincidencias, 182 ediciones nuevas y 1.291 fichas sin coincidencia con el catálogo USA. La cola de descarga quedó vacía. En Panini el enlace anterior de Patrulla-X 25 devolvió 404 con Edge y el vigente devolvió 200, mismo identificador editorial y contenido. Se archivó sólo el registro obsoleto sin referencias, con respaldo y sin editar el resultado histórico. El índice independiente de Hombre Hormiga sigue con 404.
- Se cotejaron copia y base real con el respaldo, incluyendo integridad SQLite, enlaces de ediciones propias y campos de colección. Pasaron 12 casos de `npm run test:shutdown`, con 100 % de líneas, ramas y funciones en su alcance. La versión sigue en 0.1.26. Sin pedidos en USER_QUEUE.
- Codex Bot confirmó el acumulado de tres revisiones pendientes con enlaces a los tableros originales. La consulta posterior confirmó que las tres ya fueron respondidas. Recibos operativos y archivos de recuperación bajo `data/weekly-codex-20261209/`, ignorados por Git.

# Ediciones de Bendis hasta VvX - 2026-12-06

- D-050. New Avengers di Brian M. Bendis 3, Panini Italia, ISBN 9791221923308, equivale en historias a Los Nuevos Vengadores 14–17 y Los Vengadores 3 de Panini España. El cierre de la serie de 2005 se recoge en el tomo español 13.
- D-048 y D-049. El Omnibus 3 de Panini España es el último localizado en los anuncios consultados. Su índice difiere del 3 de Marvel USA y del 3 de Panini Italia y Francia. Se contrastaron los rangos y se verificaron ofertas argentinas por ISBN para los dos títulos de 2010 y el cierre de la serie de 2005. Los precios fueron una consulta puntual.
- Los Omnibus 2 y 3 españoles permiten reemplazar, respectivamente, los Must-Have 4–7 y 10–12. Para el tramo de New Avengers de Invasión Secreta basta la edición 9. Las dos ediciones rotuladas VvX de cada cabecera y la miniserie principal tienen números USA distintos. USER_QUEUE sin pedidos pendientes.

# Apariciones de Peter en los tomos de Bendis - 2026-12-06

- D-047. Peter aparece en los cinco números USA de Secretos y mentiras (#11–15), en los cuatro Must-Have equivalentes al Omnibus 2 y en los tomos 9–13. El tomo 5 tiene intervenciones puntuales en #21 y #24. El #3 de Illuminati muestra una simulación. USER_QUEUE sin pedidos pendientes.

# Comparación editorial de los Vengadores - 2026-12-06

- D-046. Comparados los índices de Panini y Universo Marvel. El Omnibus 1 cubre los Must-Have 1–3 y Desunidos. El 2 cubre 4–7 y añade The Confession. El 3 cubre 10–12, incluido material de Amazing Spider-Man #601. Invasión Secreta cubre el 9 y Poderosos Vengadores 3. El Must-Have 8 corresponde a la miniserie Illuminati incluida en el Omnibus de Poderosos Vengadores, aparte del especial del tomo 4. El Must-Have 13 cierra la serie de 2005 y 14–17 corresponden al relanzamiento de 2010.
- Consulta de índices. USER_QUEUE sin pedidos pendientes.

# Portadas de Vengadores en Tomos grandes v0.1.26 - 2026-12-05

- D-045. La guía muestra 42 fichas repartidas entre recopilaciones principales y «Otras ediciones». Las 40 portadas disponibles son de las ediciones exactas. Omnibus 3 de Nuevos Vengadores y Must-Have 17 conservan ISBN, ficha y fecha anunciada con tapa pendiente. Se incorporó el Omnibus de Poderosos Vengadores con sus dos apariciones de Peter.
- Edge verificó la aplicación habitual y el endpoint de Tomos grandes, con 40 portadas decodificadas, dos estados sin tapa, enlaces, teclado, búsqueda, vuelta a la pestaña y los nueve idiomas al 200%. Tamaños de 320, 390, 568 horizontal, 768 y 1440 px. El cotejo de Hallmark no detectó hallazgos nuevos. Metadatos de portadas y tres iconos verificados. USER_QUEUE sin pendientes.
- Gate local completo aprobado, con 128 pruebas JS y 31 fuentes al 100% de líneas, ramas y funciones. Python, C#, PowerShell, CMD, Bash y el contrato estático de AppleScript aprobados.

# Guía de Vengadores en Tomos grandes v0.1.25 - 2026-12-05

- D-044. Guía sobre el buscador de Tomos grandes. Cinco capítulos, 24 selecciones de lectura y 40 fichas enlazadas, con apariciones de Peter (Tierra-616) hasta Choque de Mundos y un apéndice de regresos. Incluye formatos alternativos, 16 ISBN verificados y fechas anunciadas para el 14 y 28 de enero de 2027.
- Revisión de Edge sobre el servidor HTTP de la app con base sintética. Tamaños de 320, 390, 568 horizontal, 768 y 1440 px. Los nueve idiomas a 320 px y al 200%, teclado, foco, cierre al volver y recarga verificados. Hallmark sin hallazgos nuevos respecto del CSS/HTML anterior. El renderizador de Hallmark requiere Puppeteer, ausente en esta instalación. Evidencia visual independiente en Edge.
- Gate local completo de cobertura aprobado y repetición JavaScript final con 128 pruebas y 31 fuentes al 100% de líneas, ramas y funciones. El servidor habitual estaba apagado. USER_QUEUE sin pendientes.

# Consulta de lectura de Spider-Man con los Vengadores - 2026-12-05

- D-043. Verificados el ingreso en New Avengers (2005) #3, las dos cabeceras de Bendis desde 2010, el regreso con Waid hasta Choque de Mundos y la nueva alineación de 2026. En Sin rendición aparecen cameos de Peter en #675 y #689. El equipo titular de Jason Aaron prescinde de Peter.
- Consulta bibliográfica. La versión de aplicación sigue en 0.1.24. USER_QUEUE sin pendientes.

# Tomos grandes v0.1.24 - 2026-12-01

- D-042. La API habitual y la grilla muestran los lomos rojos #52 y #55–57 con sus complementos identificados. El #600 solo figura en Asombroso #43. El #601 y Web (vol. 2) #9–12 muestran las dos ediciones propias al reunir las historias. Se verificaron las referencias de los anuales y la ficha única de Superior #32–33.
- Inventario privado aplicado con respaldo y prueba transaccional. Se actualizaron 78 fichas y 21 enlaces de tapa de Ovni Press. Las fotos y el listado por tomo se conservan fuera de Git. Las ediciones de Ultimate de Ovni y de 2024 se registraron según los títulos indicados. Algunos lomos tapados y variantes quedan pendientes de identificación. Los tres iconos existentes solo contienen metadatos de representación. Se conserva la carga de portadas desde sus fuentes.
- Verificado en navegador a 320, 390, 768 y 1440 px y al 200 % en los nueve idiomas a 320 px. Rango #642–646, tapa decodificada y foco visibles. Recarga final con la vista abierta y todas las solapas cerradas. Servidor PID 33576 con semana W48 y programación trimestral conservadas.
- Validación local completa aprobada para Python, C#, PowerShell, CMD, Bash y contrato estático de AppleScript. Revisión final JavaScript con 127 pruebas y 100 % de líneas, ramas y funciones en las 30 fuentes instrumentadas. USER_QUEUE sin pendientes.

# Grilla y correspondencias de Tomos grandes v0.1.23 - 2026-12-01

- D-041. Cada indicador tiene un lugar fijo y el resaltado deja visible la trama. Se conservan filtros, navegación y apertura con solapas cerradas. Verificado en el navegador a 1440, 768, 568, 390 y 320 px y al 200 % en los nueve idiomas a 320 px. Se comprobó el resaltado con mouse, el foco por teclado, las portadas de Amazing #568 y Vuelta a casa y el regreso con todas las solapas cerradas. Los iconos existentes carecen de EXIF y campos de texto.
- Las fichas con varias historias conservan las referencias y su numeración USA. Las marcas y correspondencias verificadas del inventario se guardan localmente con respaldos y recibos ignorados por Git. Las pruebas en copia preservaron las tablas protegidas y ediciones ajenas. La edición propia que incluye un número tiene prioridad Panini, luego Clarín y Salvat. El inventario puede mostrar los cruces asociados con esas ediciones. Las tapas se sirven desde sus fuentes de referencia.
- Se comprobó el servidor habitual después del reinicio y se conservó el estado semanal y trimestral. Gate local completo aprobado, incluidas 126 pruebas JavaScript y 30 fuentes al 100 % de líneas, ramas y funciones. Pasaron los controles Python, C#, PowerShell, CMD y Bash, además del contrato estático AppleScript. USER_QUEUE sin pendientes.

# Colección personal en Tomos grandes v0.1.22 - 2026-11-30

- D-040. La API local autenticada entrega la colección registrada con sus volúmenes exactos. La grilla muestra los rangos propios, la tapa y el enlace. Las ediciones propias sin vínculos aparecen al pie de la lista. Los datos personales se quedan en SQLite y en el recibo privado, sin incorporarse al repositorio.
- En la aplicación habitual se comprobó Amazing primero, el retorno con las solapas cerradas, el foco por teclado y una portada personal decodificada. Revisados 320, 768 y 1440 px, y 320 px al 200 % en los nueve idiomas. Sin nuevos activos locales. La grilla se dejó abierta en el navegador con todas sus solapas cerradas.
- Reinicio con los scripts habituales y verificación del estado semanal y trimestral. Gate local aprobado con 126 pruebas JavaScript al 100 % de líneas, ramas y funciones y controles de Python, C#, PowerShell, CMD y Bash. Contrato AppleScript estático en Windows. Los tres iconos existentes están libres de EXIF y campos de texto. USER_QUEUE sin pedidos pendientes.

# Reimpresiones de Amazing Annual v0.1.21 - 2026-11-30

- D-039. La grilla muestra los #6–9 y #12 en orden con ocho fichas bibliográficas y tapas de Marvel Gold. Los #22 y #23 muestran los Marvel Héroes primero, con el nombre del relato de seis páginas que se encuentra en el Omnibus correspondiente.
- Revisión en la aplicación habitual a 320, 768 y 1440 px, y a 320 px con tipografía al 200 % en los nueve idiomas. Doce portadas visibles decodificadas, grilla accesible por teclado y apertura inicial sin solapas abiertas. Sin nuevos archivos de imagen. Las portadas enlazan las fichas editoriales.
- Gate local aprobado con 124 pruebas JavaScript y 100 % de líneas, ramas y funciones, más Python, C#, PowerShell, CMD, Bash y contrato estático de AppleScript en Windows. USER_QUEUE sin pendientes.

# Consulta sobre Amazing Spider-Man Annual - 2026-11-30

- D-038 recoge las correspondencias de los #6–9 y #12 con los Marvel Gold y los extras acreditados del #12. En el #22, «Almas gemelas» está en La Guerra de la Evolución. En el #23, «Cataclismo» está en Atlantis Ataca.
- La API habitual y el mismo cálculo de la vista muestran 24/34 y #22–23 cubiertos por dos tomos cada uno. Consulta de solo lectura, versión 0.1.20. USER_QUEUE sin pendientes.

# Fondo de Tomos grandes v0.1.20 - 2026-11-30

- D-037. El panel y sus márgenes se ven azules de lado a lado al pie de la guía. Se ajustaron los colores en CSS. El fondo de Issues USA recupera el tratamiento general al cambiar de pestaña.
- Se revisó la posición de la captura original a 1871 × 730, escritorio y tablet, y vista compacta a 320 px y texto al 200 % en nueve idiomas. Comprobados foco con teclado, diez portadas Web decodificadas y solapas cerradas al recargar. El navegador quedó en el pie de la sección. Se acotó la consulta DOM a la zona pertinente tras un límite de tiempo de la lectura general. No hubo cambio de activos. Revisión de los tres iconos existentes sin EXIF ni texto privado.
- Gate local aprobado con 123 pruebas JavaScript y 30 archivos al 100 % de líneas, ramas y funciones, más Python, C#, PowerShell, Bash y lanzadores. Comprobación estática de AppleScript en Windows. Recibo privado `data/collected-020-full.log`. Servidor 3832 y estado semanal y trimestral verificados. USER_QUEUE sin pendientes.

# Tomos grandes por protagonista v0.1.19 - 2026-11-30

- D-036. La grilla habitual contiene 702 cabeceras únicas. Otras series y especiales incluye 621, con 51 grupos de protagonista y una solapa para 161 cruces o elencos. Verificado el orden por año y título. El retiro de la proyección mixta se limita a la interfaz. Siguen las 16 propuestas hasta Vuelta a casa y el contrato JSON de cobertura.
- En la aplicación habitual se validaron teclado, búsqueda por Felicia Hardy, cierre al regresar, 320–1440 px, nueve idiomas, texto al 200 % y portada de Spider-Woman decodificada. Vista dejada abierta con las solapas cerradas. Nodo 3832 y estado semanal y trimestral comprobados. Los tres iconos preexistentes solo tienen metadatos de representación. Sin activos nuevos.
- Aprobado el gate local completo de JS, Python, C#, PowerShell, Bash y lanzadores. Se repitió JS completo tras aclarar la identidad de Fred Myers, con 123 pruebas y 30 archivos al 100 % de líneas, ramas y funciones. AppleScript cuenta con comprobación estática en Windows. Recibos privados `data/protagonists-019-full.log` y `data/protagonists-019-node-final.log`. USER_QUEUE sin pendientes.

# Tomos grandes plegado, orden y fondo v0.1.18 - 2026-11-30

- D-035. Entrada por enlace y regreso desde otra pestaña con todas las solapas cerradas. El texto de búsqueda y el filtro permanecen al regresar. Las 702 cabeceras siguen disponibles y se ordenan por año dentro de su grupo. El Carnage de 2010 precede a Black Cat de 2020.
- El cálculo de tomos mixtos aclara su carácter estimado, el uso de tomos publicados como referencia y los números pendientes en los nueve idiomas. El panel texturado tiene relieve visible detrás de la grilla. Se revisaron los tres iconos PNG/ICO existentes: sin EXIF ni campos de texto privados. No hay activos nuevos.
- Navegador habitual verificado de 320 a 1440 px en los nueve idiomas, con texto al 200 %, foco, enlace del índice, búsqueda y diez portadas Web decodificadas. La pestaña quedó abierta con todas sus solapas cerradas. La verificación acotada de DOM completó la inspección cuando la primera lectura global excedió el tiempo. El servidor lee los archivos estáticos desde el disco. Node 3832 y estados W48 y trimestral intactos.
- Validación local completa con 123 pruebas JavaScript, 30 archivos al 100 % de líneas, ramas y funciones, Python, C#, PowerShell, CMD y Bash aprobados. Contrato AppleScript estático en Windows. Recibo privado en `data/collected-018-full-pass.log`. USER_QUEUE sin pendientes.

# Estimaciones, catálogo completo y fondo v0.1.17 - 2026-11-30

- App habitual en `/#tomos-spiderman` con 702 series disponibles al abrir, sin paginación. Solapas con las continuaciones en los títulos, Vol. 1 explícito y fondo texturado en CSS. Los 16 tomos del puente tienen 418 números pendientes y 11 anuales al corte. Team-Up clásico tiene tres propuestas adicionales y el índice sitúa Sensational (1996), Team-Up y los seis números Flashback de interés en el corte. D-034. USER_QUEUE sin pedidos nuevos.
- Edge verificó los 702 registros de la API contra la grilla, las 19 sinopsis, la navegación con teclado, el #−1 en cobertura y la vista local a 320–1440 px con los nueve idiomas y texto al 200%. Se comprobó la ficha del #−1 de Untold Tales en el índice impreso y una entrada semanal sintética conservó #-1, #0 y #1. Evidencia privada en `data/collected-browser-017/`.
- Control local completo aprobado con 123 pruebas JavaScript, 30 archivos al 100% de líneas, ramas y funciones y los controles de Python, C#, PowerShell, Bash y lanzadores. AppleScript se verificó de forma estática en Windows. Registro privado `data/collected-017-full-final.log`.
- Servidor habitual Node 3832 y bot 28436. Cinco operaciones inactivas, revisión W48 y próxima trimestral verificadas antes y después del reinicio.

# Amazing Annual #27 verificado v0.1.16 - 2026-11-30

- Team Up Reseñas muestra el índice impreso de Matanza Máxima cerca de 4:00. Amazing Annual #27 completo en ese tomo con cuatro historias en las páginas 321, 346, 354 y 362. La grilla de Amazing Annual muestra 24/34 y la ficha posee la portada y los cuatro títulos. D-033. CONTEXT recoge la preferencia de Lucas de usar Team Up Reseñas ante dudas editoriales.
- Edge verificó la aplicación habitual, la tapa decodificada y la ficha con los nueve idiomas, 320–1440 px y texto al 200%. El primer control trataba el desplazamiento interno del buscador como desborde. Se corrigió el control para comprobar los límites del campo y el cursor por teclado. Evidencias privadas en `data/collected-browser-016/` y `data/collected-015-proof/`.
- Gate local completo aprobado, con 123 pruebas JavaScript y 30 archivos al 100% de líneas, ramas y funciones. También pasaron Python, C#, PowerShell, Bash y los contratos de lanzadores. AppleScript se validó de forma estática. Recibo en `data/collected-016-full.log`.
- API habitual en 8787 con Node 33424 y bot 35780. W48, próxima trimestral y cinco operaciones inactivas verificados antes y después del reinicio. USER_QUEUE sin nuevos pendientes.

# Familias plegables y anuales repartidos v0.1.15 - 2026-11-30

- La ruta habitual `/#tomos-spiderman` agrupa las series en solapas plegables. Web Annual #7–8 se completa entre El nacimiento de Matanza y Triunfo y tragedia. Web Annual muestra 9/10. Se verificaron doce anuales completos repartidos en dos tomos, con fuentes y criterio en D-032. Amazing Annual #27 queda como parcial por el bloqueo de evidencia registrado en BACKLOG. Team-Up #100 conserva el Tomo 5 como pendiente de su Marvel Gold y muestra el nombre de las historias duplicadas en otras ediciones.
- La estima conserva 16 tomos. El primer tomo distingue Spectacular Annual #13 como publicado en DeMatteis y Buscema dentro del orden de lectura. La propuesta y el catálogo se verificaron en Edge a 320, 390, 568, 768 y 1440 px, con los nueve idiomas, teclado, búsqueda, texto al 200% y diez imágenes decodificadas en Web Annual. Evidencia privada en `data/collected-browser-015/`.
- Gate local completo aprobado con 123 pruebas JavaScript y 30 fuentes al 100% de líneas, ramas y funciones, más Python, C#, PowerShell, Bash y contratos de lanzadores. AppleScript se verificó de forma estática en Windows.
- API habitual en 8787 con Node 34720 y bot 31432. Operaciones inactivas y revisión W48 y trimestral intactas tras el reinicio. USER_QUEUE sin pedidos pendientes.

# Anuales en el itinerario hasta Vuelta a casa v0.1.14 - 2026-11-29

- El plan al pie conserva los 16 tomos y registra 11 anuales pendientes dentro de los 409 números por recopilar. Los anuales aparecen con los números regulares y su posición en el orden de lectura. Los de Untold Tales 1996 y 1997 y Amazing 1997 se verificaron en el índice impreso de Las historias jamás contadas y se acreditan como cubiertos en el tomo 16. D-031.
- 123 pruebas JavaScript, 30 fuentes al 100% de líneas, ramas y funciones. Edge verificó seis posiciones de lectura, la portada de Untold Tales decodificada, foco y teclado, búsqueda, nueve idiomas, 320–1440 px y texto al 200%. Recibos privados en `data/collected-014-full.log` y `data/collected-browser-014/`.
- API habitual en 8787 con Node 12704 y bot 14368. W48 y la próxima trimestral verificados antes y después del reinicio, cinco operaciones inactivas. USER_QUEUE sin pedidos pendientes.

# Anuales y estimación al pie v0.1.13 - 2026-11-29

- Tomos grandes muestra los anuales por familia con contador separado y filtro propio. Team-Up Marvel Gold cubre #1–64 al corte, tiene #65–90 anunciado y propone #91–115 para el tomo 5. #96 y #101 se enlazan como otras reediciones, #100 como material parcial. La Edición definitiva de Stern/Romita Jr. se usa en #224–251 y Annual #16–17. Marvel Héroes tiene prioridad para #329–350 y otros solapamientos. D-030.
- Al pie hay 16 tomos propuestos hasta antes del inicio de Straczynski en Amazing (1999) #30. Cada uno conserva el desglose por cabecera, el orden de lectura y la referencia a material ya publicado. Se agregaron los anuales relevantes de 1996–1998 en la secuencia. La vista habitual registró 409 números por recopilar al corte. Se mantuvieron como parciales los anuales con historias aún sin cotejar.
- Gate local completo aprobado, 122 pruebas JS, 30 fuentes al 100% de líneas, funciones y ramas y los contratos existentes. El primer gate detectó una rama del matcher sin probar para un anual sin cabecera. Se cubrió con un caso sintético. Edge verificó las dos fichas de Stern, cuatro tapas decodificadas, Team-Up 5 con sus referencias, el filtro de anuales y el plan al pie en 33 combinaciones de vista, teclado, búsqueda, nueve idiomas, 320–1440 px y texto al 200%. Un selector relativo de la prueba de navegador se corrigió antes de verificar las cuatro portadas. Recibos privados en `data/collected-013-full.log` y `data/collected-browser-013/`.
- Node 11000 y bot 29592 en la app habitual. W48, próxima revisión trimestral y operaciones inactivas verificados antes y después. USER_QUEUE sin pedidos pendientes.

# Spider-Man Unlimited (1993) #1–2 v0.1.12 - 2026-11-29

- D-029 documenta los índices impresos y la cobertura de todas las historias de #1–2 con dos tomos. La grilla muestra las dos tapas, los contenidos por número y solo #3–22 con «Falta publicar». El detalle está en la base de ediciones curadas y llega por el catálogo habitual. USER_QUEUE sin pedidos pendientes.
- API habitual en 8787 activa con Node 18204 y bot 23024. Se verificaron W48 y la próxima revisión trimestral antes y después de reiniciar. Cinco operaciones inactivas. No se disparó la revisión semanal.
- Gate local completo aprobado. 120 pruebas JS y 30 fuentes al 100% de líneas, ramas y funciones, más Python, C#, PowerShell, Bash y contratos de lanzadores. Validación de la grilla con portadas decodificadas, teclado, búsqueda, 320–1440 px, horizontal, nueve idiomas y texto al 200%. Evidencias privadas en `data/collected-012-full.log` y `data/collected-browser-012/`.

# Puente 1993–2001 y tramos de publicación v0.1.11 - 2026-11-29

- De Web a Straczynski activo en `/#tomos-spiderman`. 16 bloques y 423 números de lectura, con 16 bloques pendientes al corte. Incluye Web #104–129, las cuatro cabeceras principales posteriores al Clon, los cruces escogidos y Amazing/Peter Parker #1–29 del relanzamiento. Límites, referencias, Team-Up y Unlimited en D-028.
- Revisión de Panini y de índices verificó #96 y #101 de Team-Up y los fragmentos de #100. El catálogo local devuelve 702 volúmenes USA y 85 fichas de tomos. El servidor y bot habituales reiniciaron (PID 30168 y 27388). W48 y la siguiente revisión trimestral se comprobaron iguales antes y después. Cinco operaciones inactivas, sin correr una importación. USER_QUEUE sin nuevos pendientes.
- Gate local completo aprobado, con 119 pruebas JS y 30 fuentes al 100%. Validación final del navegador comprobó Pursuit en orden, Web y Team-Up con fichas distintas por hueco, tres portadas recuperadas, dos referencias de Unlimited, exclusión de Amazing y estimaciones posteriores de Web/Team-Up. Teclado, búsqueda, tamaños 320–1440, horizontal y 200% DE/RU/JA/ZH sin desborde. Primera selección automatizada de tarjeta falló por un selector relativo. Se verificó la ficha en el árbol de accesibilidad y se actualizó el selector. Recibos en `data/collected-011-full-final.log`, `data/collected-011-node-final.log` y `data/collected-browser-011/`.

# Saga del Clon y grilla por número USA v0.1.10 - 2026-11-29

- La app habitual sirve la versión actual de la interfaz en `/#tomos-spiderman`. Cambios en archivos estáticos, sin necesidad de reiniciar Node, Telegram ni la revisión semanal. USER_QUEUE sin nuevos pendientes.
- Seis tomos estimados con 158 números USA, cruces seleccionados, índice por serie y orden de lectura. Los cinco reemplazos Scarlet están en el tomo 4 y las cifras se calculan a partir del catálogo vigente. Se cotejó la transición de 1995 y el final de la saga con índices de las ediciones Marvel. D-027.
- Gate completo aprobado y gate JavaScript final repetido en la versión entregada: 118 pruebas, 29 fuentes y líneas/ramas/funciones al 100%. Playwright/Edge en la app habitual confirmó 14 portadas de Web decodificadas, secuencia de Mudanza, Rosa #71–100 en la grilla, orden de Scarlet, foco y teclado, búsqueda, 320–1440 px, formato horizontal y texto al 200% en DE/RU/JA/ZH. El primer control de foco simulado no activaba `:focus-visible`; la navegación real con Tab y Enter lo comprobó. Recibos privados en `data/collected-010-full.log`, `data/collected-010-final-node.log` y `data/collected-browser-010/`.

# Cobertura semanal de tomos grandes v0.1.9 - 2026-11-29

- En la ruta habitual `/#tomos-spiderman` se muestran 702 entradas USA del catálogo disponible y 83 tomos con URL de portada verificada. Los siete volúmenes de Amazing tienen numeración propia. Las sucesiones editoriales verificadas incluyen Team-Up, Web, Web of Scarlet y Sensational. Los cinco reemplazos de 1995 tienen filtro conjunto y conservan su familia editorial. Se calcularon siete combinaciones potenciales de faltantes en tomos compartidos. El índice general de guías de Panini devuelve 403/Queue-it y limita el inventario oficial verificable. Los enlaces quedan en el apartado de metodología.
- El endpoint protegido lee el catálogo USA y los productos guardados por la revisión semanal. La corrección por chat se comprobó con una ficha sintética local que prevalece sobre la automática. La prueba integrada inyectó un tomo en la importación semanal y confirmó cobertura después de otra ficha vacía. No se forzó una importación real.
- Gate completo local aprobado: 116 pruebas JavaScript, 28 fuentes, líneas/ramas/funciones al 100%. Python, C#, PowerShell, Bash y contratos de lanzadores aprobados. Playwright conectó a la app habitual, comprobó 11 tapas de Web decodificadas al hacer scroll, los siete volúmenes de Amazing, los reemplazos, proyecciones, teclado, 320–1440 px, ventana horizontal y texto al 200% en DE/RU/JA/ZH. Se corrigió un botón de paginación visible cuando estaba oculto y se revalidó. Evidencia privada en `data/collected-019-full.log` y `data/collected-browser-019/`.
- Servidor y bot habituales reiniciados con PID verificados. La W48 ya estaba ejecutada, las cinco operaciones se confirmaron inactivas y se preservaron W48 y el próximo mantenimiento trimestral. No se reinició la revisión semanal. La API y el navegador habitual usan el código 0.1.9. USER_QUEUE sin pedidos nuevos. Procedimiento de corrección por chat en CONTEXT, README y D-026.

# Tomos grandes v0.1.8 - 2026-11-29

- Entrega: pestaña Tomos grandes `/#tomos-spiderman`, visible en el navegador integrado de Codex con Web desplegado y con 40 fichas en cinco series clásicas. Web 104/129, faltan #104–111 y #113–129, estimación de 1–2 tomos. El nombre de La Rosa del 26 de noviembre incluye #71–100 y Annual #9. Team-Up 4 de diciembre sigue anunciado al corte del 29 de noviembre.
- El servidor habitual estaba activo al iniciar y sirve los archivos estáticos actualizados. Los datos editoriales importados se consultaron con SQLite `mode=ro` y `query_only`. La apertura de URL por shell fue rechazada. El navegador integrado mostró la ruta exacta, la pestaña seleccionada y el contenido; quedó marcado para revisión del usuario. La sesión temporal Edge quedó cerrada.
- Validación: 112 pruebas JS y 26/26 fuentes con 100% en líneas, ramas y funciones. Gate completo con Python, C#, PowerShell, Bash y contratos de launchers. Playwright/Edge inspeccionó 320, 390, 768 y 1440 px, orientación horizontal representativa, texto al 200% en alemán, ruso, japonés y chino, teclado, recarga, selectores, enlaces y listas completas. Se corrigió el desbordamiento de la cabecera a 320 px y 200%. Los iconos versionados PNG/ICO decodifican y tienen solo metadatos técnicos. Recibos locales en `data/collected-browser/` y `data/collected-full-coverage.log`.
- El índice oficial de guías devuelve 403 al lector web y Queue-it al navegador anónimo. Las asociaciones se validaron con fichas Panini importadas, catálogos editoriales, SD Distribuciones y las correspondencias puntualizadas en el inventario. La sección usa un corte estático, actualizable en el archivo de datos. D-025. USER_QUEUE sin nuevos pedidos. Sigue la revisión visual de Lucas cuando envíe comentarios.

# Servidor apagado verificado - 2026-11-06

- DONE: Lucas solicita cerrar servidor si quedo prendido. Ya estaba apagado: procesos14736/1864 ausentes, netstat sin listener8787 y conexion TcpClient rechazada. Eliminados exclusivamente data/server.pid y data/telegram-bot.pid obsoletos con valores exactos14736/1864; ninguno reaparecio. Este estado reemplaza los PIDs activos historicos de abajo. No se inicio la app ni se modificaron fuentes/datos/configuracion/tarea semanal; version0.1.7 conservada.
- Recuperacion actual: Get-CimInstance y Get-NetTCPConnection no pueden conectar CIM por recursos insuficientes del sistema. server-stop.ps1 devolvio1 antes de limpiar PID por ese fallo; no afirmar exito de ese launcher. Get-Process/name/start time + netstat.exe -ano -p tcp + TcpClient independientes permitieron verificar apagado y retirar solo los registros obsoletos; recibo/logs privados data/manual-stop-20261106*. No cambios de permisos ni bucles CIM. USER_QUEUE sin nuevos pendientes; cierre solo operacional/documental y sin observar CI remota.

# Correspondencias W45 revisadas - 2026-11-05

- DONE: revisadas las11fichas pendientes del recibo source-review-017;48originales contrastados con11.498issues locales,0candidatos/0vinculos creados. Todas siguen pending_match: sus originales exactos faltan en el catalogo. No confundir nombres parecidos ni inferir ausencia de personajes seguidos. Informe publicable CORRESPONDENCIAS_W45_20261105.md con tabla11/11 y fuentes oficiales; D-023. Main68a0a90 limpio al iniciar; esta entrega solo documental no incrementa0.1.7.
- Validacion privada reproducible data/correspondence-review-20261105/audit.py/audit-receipt.json, inventario exacto cohort.json; SQLite mode=ro/query_only/transaccion/total_changes0. No cambios de datos, notas, compras, fuentes productivas, interfaz, procesos, configuracion, scheduler, Telegram o apagado. No repetir la reparacion de45; su recibo anterior sigue confirmado.
- USER_QUEUE sin nuevos pendientes ni procesados incompletos. Revision completada dentro del alcance; no queda ninguna vinculacion ejecutable sin originales correctos. SeguimientoP2 del matcher: reconoce Wolverine como subcadena de The Last Wolverine, sin generar vinculos en este cohorte. Bloqueos externos/plataforma previos conservados. Informe/memoria publicados en origin/main43174db1244692a461ab74f4544f6150441e796a y SHA remoto verificado; este recibo final es solo documental. GitHub PUBLIC/Secret Scanning/Push Protection enabled y autor noreply verificados;0PRabiertos. Sin consultas ni espera de CI remota.

# Revision W45 v0.1.7 publicada y activa - 2026-11-05

- DONE: fuente validada/activa/publicada en origin/main3ea83acdea78c53e9176fc75f8a1fa9ee46711de, SHA remoto exacto verificado; sigue solo este recibo documental. Main20d6862 limpio al iniciar. Reintentos del navegador ahora cubren timeout/red/HTTP429/5xx hasta3intentos y causa segura;404/403/certificados siguen errores definitivos. Version package/lock/README0.1.7. No cambios en public/ (5archivos identicos), launcher nativo, scheduler, configuracion o criterio de apagado.
- Recuperacion real confirmada en data/source-review-017/repair-receipt.json:45/45descargas,34matched11pending_match;0errores Panini. Backup before-repair.sqlite con integrity/hash verificados y ensayo previo.12tablas protegidas identicas por hash; todas las notas/compras/campos de usuario de ediciones existentes y otros productos preservados. No repetir reparacion ni borrar sus recibos. Datos/backups/HTML/evidencias privados ignorados; evidencia de contencion adicional excluida localmente en .git/info/exclude.
- Estado vivo confirmado: Node14736/bot1864,APIoficial disponible0.1.7,cincooperaciones inactivas,21syncRuns y W45sin cambios. USA19procesados7agregados11rechazados1previamente rechazado,ceroerrores; catalogo12importados/ceroerrores. Estados historicos conservan46incidencias; no nueva sync ni resumenTelegram,ningun recibo de apagado retroactivo. XML/habilitacion de tarea semanal byte-identicos.
- Bloqueo externo: panini.html de UM publica mletpbhomhorhomgigp_v1.html pero responde404real. No sustitucion verificada; conservarlo/reintentar por rotacion y no ocultar incidencia. BACKLOG tiene bloqueo exacto. USER_QUEUE sin nuevos pedidos y todos los procesados historicos DONE.
- Gate completo local exit0:108pruebas JS24fuentes11701lineas3777ramas815funciones100%; Python8pruebas146sentencias34ramas100%; C#244lineas214sentencias38ramas19metodos100%; PowerShell10pruebas489comandos100%; Bash7pruebas266comandos6funciones100%,seisCMD/contratoAppleScript. Limitacion nativa macOS/hostLinux previa conservada. REDfuenteanterior1/GREENactual0 de6pruebas del lector. Evidencia coverage-full.log/data/coverage/summary.json. No monitorear CI remota.
- Helper operacional fallo al leer ExitCode nulo aunque stop fue correcto; fix local Handle/WaitForExit/Refresh. Comillas de python -c alteraron otra comprobacion previa a datos; usar archivo .py. finally restauro app; API/bot/estados verificados antes/despues de recuperar datos con SQLite backup/locks. Launcher inicio devolvio1 por readiness corto; no fue una caida de la app. D-022/CONTEXT conservan recuperacion verificada, sin reejecutar operaciones confirmadas.
- Seguridad GitHub: PUBLIC/Secret Scanning/Push Protection habilitados, autor local noreply verificado; sin cambios a cuenta/remoto/protecciones. Cero PR abiertos en consulta de entrega. API de ediciones espanolas devuelve su contrato habitual despues de reparar; no inspeccion visual responsive nueva porque no hay entrega frontend. No nuevas dependencias/activos/binarios, ni CI remota observada. Proximo trabajo ejecutable de USER_QUEUE: ninguno; bloqueos externos/plataforma previos conservados.

# Fuentes espanolas0.1.6 recuperadas - 2026-10-28

- Fuente validada, activa e integrada en main: `4c815ee807ee239330c18625e2d81a7d4ae0c74b`; publicacion normal en origin/main junto con este recibo documental, sin observar CI remota.

- DONE: Panini tiene fallback normal con Edge instalado/playwright-core1.64.1 fijado ante Queue-it/403. Sesion anonima temporal propia, sandbox activo, sin perfiles personales ni descarga de navegador; se comparte durante el import y se cierra en todos los casos. Lectura viva confirmada de36 productos/7626total y ficha real Spiderman33 con ISBN/contenido USA. No se importo todo el catalogo de7626 ni se afirma que lo este.
- Universo Marvel: los siete404 provenian de anchors comentados no publicados. Descubrimiento ahora ignora comentarios; descarga transitoria reintenta3 veces,404 real sigue como error y fallos de indices son visibles. Retiradas584 referencias comentadas sin producto (104pending480completed); respaldo previo consistente/integridad/hash y filas retiradas retenidos localmente. Ficha um-impxp1015 recuperada y cola marcada correctamente; su producto queda pending_match (descarga valida, sin cruce USA automatico). Panini Spiderman33 quedo matched por la deduplicacion habitual.
- Operacion confirmada en data/source-repair-016/repair-receipt.json y activation.json: Node6776/bot27088/version0.1.6, procesos anteriores24184/22176 detenidos. Estado semanal/hashes config/fuentes y20 sync_runs conservados, sin resumen Telegram de prueba ni nueva syncUSA/recibo de apagado. ColaUM actual7482completed/2520pending/0error; notas/compra/coleccion de todas las ediciones previas preservadas y claves de productos sin duplicados. Backup before-repair.sqlite privado e ignorado, no subir.
- Gate local completo exit0:106 pruebas JS,24fuentes,11684lineas/3760ramas/813funciones100%; Python146sentencias34ramas100%; C#244lineas214sentencias38ramas19metodos100%; PowerShell489comandos100%; Bash266comandos6funciones100% y seis CMD/contrato AppleScript. Evidencia data/source-repair-016/coverage-final.log y data/coverage/summary.json. Persisten limites nativos macOS/hostLinux ya registrados, sin porcentajes inventados.
- Preservacion: public/ sin cambios respecto de la interfaz aprobada. UI/API real y navegacion de catalogo, ediciones espanolas, seguimiento y dialogo de configuracion verificadas en navegador de escritorio, ademas de suite JSDOM completa; no se cambiaron preferencias ni ejecutaron botones de importacion/Telegram desde la UI. No se afirma cobertura responsive adicional ni prueba nativa de otros sistemas. panini_import_status y weekly_update_status siguen como historial de la corrida12:06; la reparacion puntual no reescribe esa corrida ni marca el catalogo completo como importado.
- Cierre de fuente/memoria en main tras validacion; autor noreply, Secret Scanning y Push Protection habilitados verificados, cero PR abiertos en consulta actual. USER_QUEUE sin pendientes nuevos y todos sus historicos DONE. No esperar/observar CI remota tras push. Evidencia operativa y sesiones HTML publicas solo bajo data/source-repair-016; no versionar cookies/DB/reportes.

# Resumen semanal0.1.5 aplicado - 2026-10-28

- DONE: corregido el caso W44 diagnosticado en8aacb10. Finalizada/con incidencias/fallo fatal se distinguen; errores USA, catalogo y fuentes espanolas identificados, Panini visible y causas agrupadas con cantidades/limites. Gate de apagado24h intacto. package/lock/README0.1.5 y contrato de version consistente.
- Validacion local completa exit0: JS98 pruebas/23fuentes,11592lineas/3703ramas/804funciones100%; Python8 pruebas/146sentencias34ramas100%; C#244lineas214sentencias38ramas19metodos100%; PowerShell10 pruebas/489comandos100%; seis CMD y Bash7 pruebas/266comandos6funciones100%. AppleScript conserva solo contrato estatico; sus limites nativos y host Linux desconocido siguen bloqueados por separado. Evidencia local data/weekly-summary-015-coverage-complete.log y data/coverage/summary.json; no monitorear CI remota.
- Activacion habitual confirmada: Node24184/bot22176 iniciados14:26ART reemplazan20508/29544, ambos anteriores ausentes. Preflight fresco sin las cinco operaciones y trimestral no due, scripts habituales ocultos, UI/API HTTP200. Recibo local data/weekly-summary-015-activation.json status=confirmed verifica hashes de fuente/config, estado de las cuatro etapas, marcaW44, syncRuns20/ultimo20 y ausencia de nuevo recibo de apagado. No se repitio sync ni se reenvio/edito el Telegram historico; tarea y configuracion conservadas.
- Recuperacion de validacion: puerto8787 fijo chocaba con la app activa. Control POSIX ahora respeta PORT (default8787 probado), test usa puerto efimero, runtime Git usr/bin/bash directo/PATH explicito y presupuesto60s; CMD60s con error de proceso explicito. Inventario sigue completo; dos comandos/hash actualizados sin exclusiones. Timeouts y EADDRINUSE iniciales conservados en logs anteriores bajo data/weekly-summary-015-*.log.
- Recuperacion operacional: urllib tuvo timeouts y /system/metrics excedio4s; cURL nativo sin proxy y dashboard dan los cinco flags sin imprimir/persistir token (headers por stdin). El helper local de activacion quedo esperando descendientes por Start-Process -Wait: corregido a WaitForExit del launcher; se detuvo solo ese helper38580, servidor/bot siguieron activos y se completo la verificacion independiente. En futuros reinicios esperar solo el launcher, no su servidor de larga duracion.
- Fuente validada/activa e integrada en main: `5f72e8346eebf333b9da51ff382648b289876b7f`. Publicacion normal en origin/main junto con este recibo documental; autor noreply y Secret Scanning/Push Protection verificados, cero PR abiertos en consulta actual. No quedan tareas de USER_QUEUE; mejora solicitada terminada. CI remota no monitoreada; no repetir gates por este recibo documental.

# Diagnostico del aviso semanal 2026-W44 - 2026-10-28

- DONE, causa confirmada: corrida20/2026-W44 scheduled iniciada15:00:14UTC y pipeline terminado15:06:57UTC (12:00-12:06ART). sync_runs.status=completed; USA34 procesados/6 agregados/25 rechazados/3 pendientes/0 errores y catalogo12 importados/0 errores; backup enviado. Lecturas SQLite con URI mode=ro/PRAGMA query_only, sin cargar fuentes con efectos.
- Panini registro sala de espera; Universo Marvel7 HTTP404 y1 timeout. Etapa espanola492 productos/103 coincidencias/8 errores y completed_with_warnings. WeeklyShutdown.confirm calcula failed=true por estas incidencias, pero pasa solo weeklyReview a Telegram.sendSummary, por eso el cuerpo muestra Errores0 y omite las incidencias espanolas. No hay weekly_shutdown_receipt; esta corrida no armo apagado24h.
- Datos USA guardados, sin errores en cola semanal pendientes. La consulta solo pide explicacion; mejora del resumen registradaP2, sin cambios de producto/version0.1.4, sync, Telegram ni scheduler. Aserciones de consistencia reales solo lectura aprobadas; npm run test:shutdown9/9,100% lineas/ramas/funciones de weekly-shutdown.js, copia sintetica y guardas JS/Python aprobadas.
- Cierre solo documental en main. Autor noreply, Secret Scanning y Push Protection habilitados verificados por lectura; sin cambios de protecciones ni consultas de CI remota. Evidencia sintetica local retenida bajo data/weekly-diagnosis-2026W44-evidence, fuera de Git; no versionar reportes/runtime.
- Arbol main limpio inicialmente, HEAD7d7df49. Hay actividad SQLite/WAL y un proceso Python del proyecto; el estado sin procesos de la adopcion ya no representa el presente. USER_QUEUE sin pendientes nuevos y todos los procesados con DONE; bloqueos de plataforma previos conservados.

# Instalacion habitual Windows0.1.4 completada - 2026-10-23 19:53UTC

- DONE: fuente validada15ca12106157c9cc54c303791dfa515c892c9c2b aplicada al directorio habitual y EXE0.1.4.0/45056bytes instalado por File.Replace. SHA9f190824e7a6654ae38bab3ba022257022af7f3d6997ebd89abb03767336d4a0; acceso/CMD habitual conservado, sin ejecutar el binario ni iniciar servidor/bot como prueba.
- Lucas autorizo expresamente pausa de la unica tarea semanal, respaldo/adopcion y restauracion de su habilitacion y horario, con conocimiento de posible ejecucion pendiente. Inspeccion normal fuera del sandbox paso; mutex del panel, tarea Disabled y cero procesos/listener acreditaron exclusion. Finalmente tarea Ready/Enabled=true, XML byte-identico al anterior, mismo calendario y sin nueva ejecucion observada.
- 42archivos de datos/configuracion/PID/backups identicos antes/despues de instalar y de reactivar. Copias cifradas DPAPI CurrentUser con descifrado/hash verificados, sin conectar SQLite, checkpoint o migracion. EXE anterior y fuentes originales respaldados; rollback sintetico y rollback real controlado comprobados.
- Primer intento19:48-19:49 fallo en el verificador del instalador: ConvertFrom-Json no admite la clave vacia del paquete raiz de npm sin -AsHashtable. Fuente/EXE se revirtieron, la tarea se restauro y datos siguieron iguales. RED/GREEN sintetico y lock real validaron la correccion; reanudacion19:52-19:53 acepto solo el rollback exacto registrado y dejo fuente/index limpios, sin reescribir historia.
- Recibos privados ADOPTION_RECEIPT.json y manifests/definiciones en los dos backups de adopcion fechados194850661Z y195214725Z; respaldos necesarios y evidencia retenidos, sin borrar temporales. Detalle publicable: ADOPTION_20261023.md. No copiar secretos, DB, XML privado o rutas personales al repositorio.
- Codigo productivo y gates no cambiaron respecto del SHAfb58117b314aef56a5a8d92c318ef26989ae117c: gate completo local100% instrumentable y CI40006945072 SUCCESS. Cierre actual solo documental; no repetir suites/CI ni publicacion de codigo. Todos los pedidos procesados de USER_QUEUE DONE; solo bloqueos de plataforma previos ajenos a esta instalacion.
- Sin procesos de Comics activos ni ejecucion de produccion al cierre de la adopcion; no cerrar procesos ajenos, tocar R02/Defender/VPS o repetir sync/notificaciones. La incidencia antigua de aislamiento conserva consecuencias externas indeterminables; los hashes de esta ventana no las revierten ni certifican retroactivamente.

# Historico anterior a adopcion - integracion 0.1.4 del2026-10-23

- Base local/remota8df19a44 limpia y propietario anterior terminado/sin cargar al iniciar. Integracion en copia temporal independiente; no se modifica el arbol habitual ni su EXE.
- Delta: timer forzado del bridge captura errores y conserva hijo/reintento; arnes JS/Python general antes de imports y todas las entradas npm aisladas. Fuente/paquete/README0.1.4, fuente C# y apagado semanal/POSIX/cambios recientes del usuario preservados.
- Gate completo exit0 desde checkout normal exportado sin .git/.env: JS23fuentes11570lineas/3684ramas/804funciones; Python146sentencias/34ramas; C#244lineas/214secuencias/38ramas/19metodos; PowerShell489comandos y Bash266comandos/6funciones, todos100%. CMD6/AppleScript contrato y WinForms/arboles sinteticos aprobados; macOS nativo pendiente. Detalle: ISOLATION_20261023.md.
- Mutation ESRCH invertida: caso focal falla acotado5s; codigo final pasa. Probes previos a imports y seis mutaciones de efectos bloqueados; privacidad de archivos seleccionados/diff LF aprobados. Sin DB/config habituales, red externa de aplicacion, Telegram/scraping ni procesos ajenos.
- StagingEXE0.1.4.0,45056bytes,SHA9f190824e7a6654ae38bab3ba022257022af7f3d6997ebd89abb03767336d4a0; nunca ejecutado. Adopcion local BLOQUEADA hasta exclusion vigente confirmada de escritores/disparadores; consulta Scheduler previa denegada no se reintenta ni elude. Pedido de confirmacion de ventana pendiente; ninguna reactivacion automatica.
- Fuente publicada por push normal en main: fb58117b314aef56a5a8d92c318ef26989ae117c, SHA remoto exacto verificado. CI40006945072 completado SUCCESS para ese SHA; JS/Python/C#/PowerShell/CMD aprobados, POSIX/WinForms remotos opcionales no disparados (ambos aprobados localmente). Recibos de run/jobs conservados; https://github.com/ldebortoli/spider-comic-tracker/actions/runs/40006945072. Sigue cierre documental sin cambio de fuentes ni necesidad de nuevas suites/CI.
- El directorio habitual continua en8df19a44 limpio; EXE44544bytes/version0.0.0.0/SHA3073345d1f27d52f88405940785df91eeb3f714d357db9276ffbb8140b93c65a, revalidado solo por lectura. No fetch/pull/adopcion sobre el arbol operativo. Confirmacion de exclusion sigue pendiente, no inferirla por el paso del tiempo.
- Todos los USER_QUEUE procesados historicos DONE, sin duplicados. Evidencia local de esta integracion y temporales propios retenidos/identificados para limpieza recuperable posterior; no borrar aun. No quedan sesiones de validacion propias activas al completar los comandos; ninguna accion sobre R02/Defender/VPS.

# Entrega 2026-10-23 ART - prueba CMD corregida y CI aprobado

## Resultado actual

- DONE: comparacion de rutas corregida en bd5b174 y limpieza acotada de fixture en 544ef36, ambos con push normal verificado en main. Gate local completo aprobado y gate nativo revalidado despues del segundo ajuste; TEMP8.3 y cwd retenido por2s pasan. Autorizacion explicita de Lucas cumplida; sin modificar apagado programado ni datos reales.
- CI39983176683 completado SUCCESS para 544ef3654b203480e185b5367427fe9e766ff077: JS/Python y bloque C#/PowerShell/CMD aprobados. Verificado por API el SHA, conclusion final y pasos. Suites adicionales manuales no disparadas. Enlace: https://github.com/ldebortoli/spider-comic-tracker/actions/runs/39983176683. Sigue commit solo documental, excluido por el filtro de rutas del workflow.
- CI anterior 39974350191 fallo unicamente en tests/native/wrappers.test.js: compara literalmente TEMP con alias 8.3 frente al cwd expandido de .NET. JS/Python/C#/PowerShell ya pasaron al 100% en ese run. Normalizar identidad de ambos directorios sin debilitar el contrato.
- Sin cambios de aplicacion: version 0.1.3 conservada para esta entrega de pruebas/memoria. No queda trabajo ejecutable del pedido ni de USER_QUEUE. La politica de no mirar CI salvo pedido actual vuelve a aplicar para futuras entregas.
- `npm run test:coverage` completo pasa: JS11566/11566 lineas,3686/3686 ramas,803/803 funciones; Python146 sentencias/34 ramas; C#244 lineas/214 secuencias/38 ramas explicitas/19 metodos; PowerShell489 comandos; Bash266 comandos/6 funciones, todos100%. Se mantienen los contratos CMD y la limitacion AppleScript ya documentada.
- Prueba CMD con TEMP/TMP 8.3 falla antes de la correccion y pasa despues para los seis wrappers. Inyeccion de cwd incorrecto sigue fallando como corresponde. Archivos reales y XML de la tarea semanal coinciden con el snapshot anterior. Sin cambios de fuentes productivos, dependencias, version o workflow.
- Limpieza auxiliar completada con autorizacion explicita posterior de Lucas: se verifico la carpeta 8.3 exacta y su unico fixture.txt sintetico, se elimino ese archivo y el directorio vacio sin recursion, y se confirmo su ausencia. Hashes de archivos reales y XML de tarea semanal identicos antes/despues. La ruta y snapshot local estan en data/coverage-cleanup-before.json ignorado. El bloqueo automatico anterior queda resuelto; no se limpiaron otras carpetas ni se modifico el apagado programado. Cierre solo documental, sin cambios de version ni nueva ejecucion de CI.

# Entrega anterior 2026-10-23 ART - cobertura 0.1.3 publicada

## Estado para retomar

- Rama actual/primaria main. Version package/lock/README0.1.3. Codigo publicado en origin/main: f762daad68350b1cd0d38b78d85e645b8a9be28a, SHA remoto verificado. Incluye los anteriores commits locales 0d5d112,04210b3 y9229136. Sin reescribir historial. Sigue un commit documental de cierre de esta entrega.
- Pedido directo resuelto: cobertura100% de todos los motores instrumentables y publicacion. Sin tareas de cola pendientes; todas las USER_QUEUE procesadas tienen DONE.
- Metricas: JS23archivos,11566/11566 lineas,3686/3686 ramas,803/803 funciones; Python146 sentencias/34 ramas; C#244 lineas/214 secuencias/38 ramas explicitas/19 metodos; PowerShell489 comandos; Bash266 comandos/6 funciones. Todos100%. Alcance/gates/excepciones exactas: COVERAGE_20261023.md y D-015.
- Seis CMD ejecutados completos y AppleScript contrato estatico. No porcentaje ficticio en esos lenguajes; la compilacion/UI AppleScript nativa requiere macOS. El host de adopcion del timer Linux sigue desconocido. Bloqueos de plataforma independientes registrados en BACKLOG; no bloquean codigo instrumentable ya validado.
- Autoshutdown: resumen Telegram al terminar USA/catalogo/fuentes espanolas, recibo persistente y chequeo interno cada minuto; apaga servidor/bot a las24h si no hay operaciones activas. Un error al detener el bot conserva el scheduler para el proximo intento. No nuevas automatizaciones AI ni tareas Windows.

## Validacion y seguridad

- Gate completo `npm run test:coverage` y `test:windows` pasan en checkout limpio del indice con core.autocrlf=true y .gitattributesLF. Nueva correccion del scheduler reprobo primero y paso despues; se revalidaron HTTP y JScompleto desde la copia limpia. Fuentes/metricas de los demas motores no cambiaron.
- Copia limpia detecto autoload Get-FileHash en el harness: reemplazado por SHA256 de .NET y vuelto a validar. No rebajar umbrales ni usar hash inventado.
- Revision independiente sin hallazgos accionables. No se tocaron DB/.env/Telegram habituales; fixtures sinteticos, recibos y logs ignorados en data/. Sin listener8787 o fixtures administradas restantes al cerrar.
- GitHub PUBLIC, Secret Scanning/Push Protection enabled, autor Git noreply local confirmado. No ajustes de cuenta/remotos/protecciones. CI por push/PR solo rapida; POSIX lento e integracion extra manual con workflow_dispatch/full. Ninguna consulta o espera de CI remota tras el push.
- Sin nueva UI ni uso de la captura Windows incompatible. Fuente de controles validada, bin/ habitual no reemplazado; no despliegues ni servicios pagos.

## Riesgo previo conservado

- La entrega anterior 0.1.1 importo inicialmente un baseline con arranque automatico: abrio DB habitual y tuvo WAL/bot el 2026-10-23 01:50UTC. No se puede certificar ausencia de sync/intentos de notificacion de esa entrega anterior. Import corregido sin efectos; esta entrega usa exclusivamente dependencias/DB/cwd sinteticos. Evidencia y rollback: SECURITY_REVIEW_20261023.md.

## Proximos pasos

- No queda trabajo ejecutable de la solicitud ni de USER_QUEUE. Una prueba nativa Linux/macOS requiere su entorno/host; no gastar llamadas a mecanismos Windows conocidos incompatibles ni esperar CI por iniciativa propia.
