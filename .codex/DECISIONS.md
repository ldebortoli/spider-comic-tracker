# Decisiones tecnicas

No borrar decisiones anteriores. Si una decision cambia, agregar una nueva entrada que indique cual reemplaza.

## D-001 - Memoria persistente del proyecto

- Estado: vigente.
- Fecha: 2026-07-10.
- Decision: usar `.codex/` como fuente de verdad entre sesiones, modelos y agentes.
- Motivo: continuidad independiente del historial del chat.

## D-002 - Instancia unica del panel

- Estado: vigente.
- Fecha: 2026-07-10.
- Decision: el panel C# y el panel PowerShell comparten el mutex Windows `Local\SpiderTrackerServerControl`.
- Motivo: impedir ventanas duplicadas aunque se usen lanzadores distintos, sin afectar el proceso Node del servidor.

## D-003 - El panel es propietario del servidor

- Estado: vigente.
- Fecha: 2026-07-11.
- Decision: cerrar la ventana de control ejecuta `Stop-TrackerFromPanel` antes de liberar el panel; si el apagado falla, se cancela el cierre y se muestra el error.
- Motivo: una UI creada para controlar el ciclo de vida del servidor no debe dejar el proceso Node ejecutandose sin su panel.

## D-004 - Los enemigos son metadata de filtrado, no fuente de descubrimiento

- Estado: vigente.
- Fecha: 2026-07-11.
- Decision: el catalogo y el seguimiento semanal guardan antagonistas para filtrar por enemigo, pero las importaciones nuevas siguen descubriendo comics exclusivamente desde los personajes/listas seguidos.
- Motivo: evita ampliar el alcance por enemigos y mantiene estable la cobertura definida por el usuario.

## D-005 - Las opciones de enemigos dependen solo del alcance de personajes

- Estado: vigente.
- Fecha: 2026-07-11.
- Decision: construir el dropdown completo por personaje y universo, agruparlo desde 10 apariciones y cachearlo durante cinco minutos; los demas filtros no vuelven a descargar ni renderizar sus miles de opciones.
- Motivo: el listado de enemigos es una faceta del alcance elegido y reconstruirlo ante cada cambio de texto, fecha, orden o coleccion bloqueaba innecesariamente la interfaz.

## D-006 - La revision semanal recupera semanas faltantes

- Estado: vigente.
- Fecha: 2026-07-11.
- Decision: antes de revisar novedades, buscar la ultima `sync_run` completada y procesar en orden cada semana ISO posterior hasta la actual; una corrida fallida no mueve el punto de corte. Si no existe una corrida completada previa, comenzar en la semana vigente.
- Motivo: una PC apagada o un servidor detenido durante varias semanas no debe producir huecos en el seguimiento.

## D-007 - El selector de enemigos se pagina sin perder la cache

- Estado: vigente; complementa D-005.
- Fecha: 2026-07-11.
- Decision: conservar en el servidor durante cinco minutos el catalogo completo de enemigos por alcance, pero entregar y renderizar paginas de hasta 50. Priorizar primero 100 apariciones o mas, luego entre 10 y 99 y finalmente menos de 10; cargar paginas adicionales al acercarse al final del scroll y permitir buscar dentro del mismo catalogo.
- Motivo: evita transferir y crear de una vez mas de ocho mil opciones, mantiene rapido el primer despliegue y conserva una forma practica de encontrar enemigos poco frecuentes.

## D-008 - Conteo y filtro de enemigos comparten identidad normalizada

- Estado: vigente; complementa D-004 y D-007.
- Fecha: 2026-07-11.
- Decision: agrupar y filtrar enemigos por su nombre normalizado, aunque las fichas fuente difieran en comillas, puntos, espacios o mayusculas. Mostrar el nombre limpio, quitando solo comillas que envuelven el nombre completo, y conservar comillas internas con significado. El selector se ordena por cantidad descendente por defecto y permite cambiar a orden alfabetico.
- Motivo: el selector ya sumaba variantes equivalentes, pero la consulta exacta devolvia solo la variante elegida y producia discrepancias como 106 apariciones contabilizadas frente a un unico resultado.

## D-009 - Los errores semanales por ficha tienen cola persistente

- Estado: vigente; complementa D-006.
- Fecha: 2026-07-15.
- Decision: reintentar hasta tres veces el HTML `action=render` de Marvel Fandom y usar la API `action=parse` como alternativa. Todo error individual se guarda en `weekly_fetch_failures` con semana original, cantidad de intentos y último mensaje. Las revisiones posteriores procesan primero esa cola, preservan la semana original del cómic y marcan la entrada como resuelta al completar todo el flujo.
- Motivo: una corrida semanal puede completarse aunque Cloudflare bloquee fichas aisladas; sin una cola separada, avanzar el corte semanal dejaba esos títulos sin una nueva oportunidad automática.

## D-010 - Encender desde un panel abre la aplicación al quedar disponible

- Estado: vigente.
- Fecha: 2026-07-19.
- Decision: la acción gráfica **Encender** inicia el servidor, mantiene el estado `INICIANDO` hasta que el puerto local responde y recién entonces abre `http://localhost:8787` en el navegador predeterminado. Los arranques no interactivos y programados siguen sin abrir ventanas.
- Motivo: evita mostrar una página de error durante el arranque y no interrumpe al usuario cuando una tarea automática solo necesita despertar el servidor.

## D-011 - Proteccion preventiva de secretos en GitHub

- Estado: vigente.
- Fecha: 2026-08-20.
- Decision: mantener habilitados Secret Scanning y Push Protection en `ldebortoli/spider-comic-tracker`; la preferencia global de Push Protection del usuario no se modifica desde este proyecto.
- Motivo: detectar credenciales conocidas ya publicadas y bloquear futuros pushes que contengan secretos, sin ampliar cambios a otros repositorios.

## D-012 - Validacion local y CI remota solo a pedido

- Estado: vigente. Fecha: 2026-10-23.
- Decision: validar localmente y hacer push cuando corresponda. No esperar, mirar, sondear ni monitorear GitHub Actions u otra CI remota despues del push salvo pedido explicito en la solicitud actual. Un resultado ya disponible puede informarse sin esperarlo.
- Motivo: pedido autentico de USER_QUEUE; sin cambios a workflows, cuentas ni protecciones.

## D-013 - Sesion HTTP local por proceso (candidato 0.1.1)

- Fecha: 2026-10-23. Estado: implementado en candidato; adopcion pendiente del gate registrado.
- Decision: loopback IPv4, Host/Origin exactos y Fetch Metadata; token aleatorio por proceso en header para API, bootstrap del mismo origen para UI y entorno del hijo para bridge. Cuerpo JSON streaming de 64 KiB y errores inesperados genericos. Sin cambios de cuentas, credenciales Telegram o esquema DB.
- Motivo: endurecer control HTTP local conservando integraciones. No es aislamiento de procesos hostiles del mismo usuario. Importar server.js no arranca servicios; pruebas siempre con dependencias/cwd sinteticos.


## D-014 - Apagar 24 horas despues del envio semanal confirmado

- Fecha: 2026-10-23. Estado: implementado y validado localmente en 0.1.2; publicacion bloqueada por el gate global heredado.
- Pedido directo de Lucas: si no existia mecanismo equivalente, comprobar al dia siguiente del envio semanal completo y apagar si seguia encendido. Auditoria real: solo tarea Windows de encendido; ninguna automatizacion Codex coincidente.
- Decision: reutilizar el temporizador interno de un minuto. Mover el resumen agregado al final de los tres pasos; persistir el recibo Telegram (chat/mensaje/confirmacion/vencimiento/corrida), sin secretos. Interpretar dia siguiente como 24 horas desde la confirmacion.
- No armar por warnings, fallos de fichas/catalogos/backups ni acuses incompletos. Diferir mientras cualquiera de las cinco operaciones largas esta activa. Una corrida mas nueva invalida el recibo anterior; uno consumido no apaga un arranque posterior. Un recibo pendiente conserva el plazo si se reinicia antes de consumirse.
- Reutilizar el cierre existente de HTTP, bot y SQLite. Sin tareas AI, nuevos procesos de monitorizacion ni inicio del servidor para apagarlo. No inferir confirmaciones historicas ni enviar mensajes Telegram reales durante la validacion.


## D-015 - Cobertura de todo el codigo instrumentable y contratos de lanzadores

- Fecha: 2026-10-23. Pedido directo: resolver el bloqueo global sin rebajar el 100% y publicar en GitHub.
- Decision: Node V8 + inventario/LCOV exacto para los 23 archivos JS completos de src/public/scripts; coverage.py para Python; Pester 5.7.1 para los diez scripts PowerShell; AltCover 9.0.145 para cada punto/metodo del fuente C# completo; DEBUG de Bash con inventario estatico de comandos y hashes para los cinco .sh.
- Toda metrica expuesta debe tener todos los contadores cubiertos; se rechazan archivos ausentes y redondeo engañoso. No excluir codigo alcanzable que esos motores puedan instrumentar. Los dobles solo sustituyen fronteras externas, sin reescribir ni recortar los fuentes medidos.
- Excepciones tecnicas explicitas de instrumentacion: CMD carece de motor de cobertura y tiene seis wrappers sin ramas, ejecutados completos byte por byte con verificacion estructural/cwd/argumentos. AppleScript no tiene runtime/compilador ni motor de cobertura utilizable en este Windows: contrato estatico separado, porcentaje null, compilacion/UI nativa macOS pendiente. No atribuir cobertura ejecutable a esa plantilla ni a una frontera simulada de osacompile.
- C# se decide con los registros OpenCover SequencePoint/BranchPoint/Method reales. AltCover suma ramas ficticias a metodos sin bifurcaciones en sus porcentajes resumidos; no se borra ni modifica el reporte para elevarlo. Integracion real de WinForms/procesos sinteticos sigue separada.
- Solo se retiraron guardas privadas demostrablemente imposibles segun sus llamadores: HTML sin lineas vacias, resultados de agregacion SQL siempre presentes, arrays internos garantizados y partes Intl requeridas. Adicionalmente se corrigieron tres fallos reproducidos: campos wiki vacios absorbían el siguiente campo, cierre PowerShell usaba ErrorRecord.Cancel y Linux no citaba rutas con espacios.
- CI Windows rapida por push/PR con cache/timeout/concurrency; POSIX lento e integracion real adicional solo manual. Validar local y subir sin esperar CI. No servicios nuevos ni pagos.

- Seguimiento D-015 en la misma entrega: una regresion adicional demostro que el cierre HTTP cancelaba el scheduler antes de detener Telegram. Si fallaba esa detencion no quedaba proximo intento. Se mueve la cancelacion del intervalo despues del stop exitoso; prueba con reloj simulado verifica que sigue activo tras fallo y se cancela tras exito. Umbrales HTTP100% conservados.
- La copia limpia encontro una dependencia del autoload Get-FileHash del harness. El calculo de hashes ahora usa SHA256 de .NET, tanto en bootstrap como en verificacion de fuentes, sin depender de modulos o scopes de Pester.

- Cierre verificado de D-015: integrado por fast-forward y publicado en origin/main como f762daa el 2026-10-23. Se completaron checkout limpio con core.autocrlf=true/LF, gate local completo y WinForms/procesos reales sinteticos. Tras la correccion final del scheduler, gate HTTP y todo JS volvieron a pasar al 100% desde la copia limpia. Sin modificar protecciones ni observar CI remota.

## D-016 - Identidad de directorios Windows en el contrato CMD

- Fecha: 2026-10-23. Lucas autoriza corregir la prueba, ejecutar validaciones, commit/push normal a main y verificar CI esta vez. Conservar apagado programado y datos reales.
- Causa reproducida del run 39974350191: TEMP puede usar un alias 8.3 y Directory.GetCurrentDirectory expandirlo. La igualdad literal de cwd y raiz falla aunque designen el mismo directorio.
- Decision: comparar fs.realpathSync.native en ambos lados de la asercion existente. Conserva igualdad exacta de la identidad resuelta; no quitar el chequeo de cwd, ni relajar argumentos, inventario o bytes de los seis lanzadores.
- Reproduccion local con TEMP/TMP 8.3: prueba original falla; misma prueba corregida pasa. Solo pruebas/memoria, sin incremento de version de aplicacion (continua 0.1.3), cambios de scheduler, tareas, datos o dependencias.
- Validacion previa al push: gate local completo al100% y seis wrappers aprobados; inyectar un cwd distinto conserva el fallo esperado. Snapshot de once archivos locales reales y XML de la tarea semanal sin diferencias; protecciones GitHub habilitadas y autor noreply verificados. CI remoto pendiente de verificar tras publicar.
- Seguimiento: bd5b174 resuelve la identidad de rutas. CI39982102869 paso JS/Python/C#/PowerShell al100% y revelo EPERM al eliminar la fixture del panel asincrono. Un proceso Node sintetico que retiene ese cwd por2s reproduce el mismo error de limpieza; demorar solo la salida de .NET no lo reprodujo en el escritorio local.
- Decision complementaria: limpieza asincrona fs.promises.rm con maxRetries10/retryDelay100ms. Reintentos acotados solo para liberar la fixture propia; no capturar ni ignorar fallos persistentes. No cambiar lanzadores/producto ni agregar esperas a su flujo real.
- La reproduccion con cwd retenido falla antes del ajuste de limpieza y pasa despues; TEMP8.3 y gate nativo completo vuelven a pasar (C#/PowerShell100% y seis CMD). El resto del fuente y suites no cambio desde el gate local completo aprobado; se conserva esa evidencia sin repetir el POSIX lento innecesariamente.
- Cierre: bd5b174 y544ef36 publicados por push normal, SHA de main verificado. CI39983176683 completado SUCCESS para 544ef3654b203480e185b5367427fe9e766ff077: todos los gates rapidos aprobados, suites opcionales lentas sin disparar. Consulta/espera de CI autorizada solo para esta solicitud; la politica D-012 sigue vigente. Resultado: https://github.com/ldebortoli/spider-comic-tracker/actions/runs/39983176683.
- Seguimiento de limpieza: Lucas autoriza expresamente borrar la carpeta temporal previamente bloqueada. Se exige identidad exacta, ausencia de reparse points y un unico fixture.txt con contenido sintetico conocido; se borra el marcador y el directorio vacio sin recursion. Verificada su ausencia y la igualdad antes/despues de hashes de datos reales y XML de tarea semanal. Sin ampliar limpieza, tocar configuracion/apagado/datos, incrementar version o repetir suites/CI por un cierre solo local/documental.

## D-017 - Contencion previa a imports y cierre forzado reintentable

- Fecha: 2026-10-23. Continuacion autorizada de auditoria, merge de correcciones y push normal. Base local/remota 8df19a44 limpia, propietario anterior terminal; conservar sus cambios de apagado, POSIX, rutas8.3 y cleanup EPERM.
- Decision: todas las entradas npm de prueba exportan solo codigo/dependencias antes de cargar aplicacion. Preload JS y guard Python fuerzan configuracion sintetica; bloquean efectos de importacion, accesos a rutas reales, conexiones externas, procesos y SQLite de aplicacion. Fixtures y herramientas nativas existentes conservan sus contratos; no sustituye un sandbox del SO frente a codigo hostil.
- Bridge: capturar el error del timer forzado dentro de su promesa. Tolerar ESRCH; rechazar otros errores sin perder this.process, permitiendo reintento. La regresion debe fallar contra la implementacion anterior y pasar contra la corregida.
- Publicar fuente desde copia temporal sin modificar la instalacion activa. Adopcion del arbol operativo y sustitucion atomica del EXE requieren exclusion vigente verificable. No eludir la inspeccion Scheduler anteriormente denegada, ni cerrar procesos ajenos, iniciar servicios, abrir/copiar DB/config reales o reactivar disparadores para probar.
- El incidente anterior conserva efectos externos indeterminables. No restaurar ni reparar datos. Retener evidencia, backups y temporales propios identificados para posible limpieza recuperable posterior; no borrarlos en esta entrega.
- Cierre de fuente: fb58117b314aef56a5a8d92c318ef26989ae117c publicado por push normal en main, SHA remoto comprobado y CI40006945072 SUCCESS exacto. Gate local completo100% y WinForms/arboles sinteticos pasan; mutacion ESRCH RED1/GREEN0. La consulta CI esta autorizada por esta continuacion; D-012 permanece vigente para entregas posteriores. Adopcion local separada sigue bloqueada por exclusion no confirmada; EXE habitual antiguo conserva su SHA, sin arrancarlo ni usar datos reales.


## D-018 - Adopcion Windows con pausa y restauracion exactas del disparador

- Fecha:2026-10-23. Aprobacion especifica de Lucas para pausar temporalmente Spider Tracker - Actualizacion semanal, instalar0.1.4 con respaldo y restaurar la habilitacion y mismo calendario, aun si falla la adopcion. Conoce la posibilidad de arranque pendiente al reactivar; nunca Start-ScheduledTask ni ejecucion habitual como smoke.
- Las negativas CIM/COM historicas fueron fallos de acceso durante ejecucion, sin rechazo de revision automatica registrado. Nueva inspeccion autorizada por la via normal fuera del sandbox funciono; no se cambiaron ACL/permisos ni usaron vias alternativas. Una sola tarea coincidente, sin procesos/listener del proyecto.
- Exclusion: mantener cerrados arranques manuales, adquirir mutex compartido del panel, respaldar/exportar tarea, deshabilitar solo esa tarea y volver a inspeccionar. Restaurar en finally el Enabled original incluso ante fallo; verificar XML/calendario, no modificar ni registrar otras tareas. XML antes/final byte-identico, estado Ready/habilitado al cerrar.
- Respaldo de codigo/EXE y archivos de datos/config/PID/backups en reposo; datos cifrados con DPAPI CurrentUser y roundtrip/hash de cada copia, sin SQLite. Adoptar solo18archivos fuente ya publicados y EXE validado mediante File.Replace con backup. 42archivos protegidos conservan bytes incluso tras reactivar.
- El verificador del primer intento encontro el caso npm packages[""]: usar ConvertFrom-Json -AsHashtable. Error reproducido RED/GREEN; rollback real restauro codigo/EXE anteriores y tarea/datos. Continuar solo tras verificar index, worktree y hashes exactos del rollback registrado, sin reset/force ni historia reescrita. Segundo intento aprobado19:53UTC; respaldo/rollback siguen disponibles, no restaurar datos automaticamente.
- Producto sin nuevos cambios: paquete0.1.4, EXE0.1.4.0/SHA9f190824e7a6654ae38bab3ba022257022af7f3d6997ebd89abb03767336d4a0. Coverage/CI de fuentefb58117 se conservan; cierre de instalacion solo documental sin nueva CI. Las limitaciones macOS/Linux y el incidente anterior siguen documentados, sin impedir esta adopcion Windows ya validada.

## D-019 - Alcance del diagnostico semanal 2026-W44

- Fecha:2026-10-28. Consulta de Lucas: por que el resumen dice fallo con cero errores. Diagnosticar con SQLite URI mode=ro/PRAGMA query_only, sin importar la aplicacion operativa, repetir sync, enviar Telegram ni intervenir procesos/scheduler.
- Evidencia: sync_runs20 y weekly_update_status completados; USA34 procesados/6 agregados/25 rechazados/3 pendientes/0 errores, catalogo12 importados/0 errores y backup enviado. Fuentes espanolas: Panini activo sala de espera; Universo Marvel7 HTTP404 y1 timeout,492 productos procesados/103 coincidencias. paniniUpdate.errors8/status completed_with_warnings.
- Semantica actual: WeeklyShutdown.confirm exige que todas las etapas finalicen sin errores/advertencias y envia failed=true si alguna falla esa condicion. Telegram.sendSummary imprime solo weeklyReview.errors y no recibe el detalle de Panini; de ahi titulo de fallo junto a Errores0. No existe weekly_shutdown_receipt de esta corrida y no se arma su apagado a24h.
- La consulta se limita a explicar el incidente. Registrar la mejora del mensaje como seguimiento de producto; no cambiar version, codigo ni datos durante este diagnostico.

## D-020 - Resumen semanal por etapa en0.1.5

- Fecha:2026-10-28. Lucas solicita corregir el resumen; reemplaza el alcance solo diagnostico de D-019. Mantener tres resultados visibles: finalizada, finalizada con incidencias y fallo fatal. Una etapa espanola no disponible sigue siendo una incidencia del pipeline completado; la interrupcion real conserva el titulo de fallo.
- Pasar los conteos/detalles de catalogo y fuentes espanolas al resumen, conservar el aviso oficial de Panini y agrupar causas repetidas de cada etapa con su cantidad. El contador USA se identifica como tal. Los detalles se limitan en longitud y motivos visibles, indicando los motivos adicionales.
- La elegibilidad del recibo/apagado24h conserva exactamente sus condiciones previas: ningun error, warning ni backup fallido y recibo Telegram valido. Cambiar el titulo no convierte incidencias en permiso de apagado.
- Regresion W44 con transportes/estado sinteticos: antes falla esperando el titulo correcto, despues pasa. No repetir la corrida ni editar/enviar Telegram historico, sin migraciones de DB, cambios al scheduler o nuevos servicios. Version sincronizada package/lock/README0.1.5 y contrato de version ampliado al lockfile.
- Recuperacion del gate: POSIX usaba8787 fijo y colisiono con la app activa (EADDRINUSE); Git Bash ademas excedio15s en tres invocaciones. Usar en el control el PORT ya admitido por Node (default8787 preservado y probado), reservar un puerto efimero para la prueba y ampliar solo el plazo acotado de subprocess a60s. Mantener todos los resultados/asserts, fuentes medidas, umbrales e inventario completo; actualizar los dos comandos cambiados y su hash.
- Cierre de la recuperacion: usar Git usr/bin/bash directo y su PATH para evitar el launcher intermedio observado; presupuesto CMD60s y error explicito de subprocess tras timeout5s en maquina ocupada. Gate completo vuelve a aprobar todos los motores100% y contratos, sin exclusiones nuevas. Activar la correccion mediante reinicio habitual oculto solo tras preflight de inactividad/identidad, conservando configuracion y estado semanal; no disparar otra sync ni usar Telegram real como prueba.
- Activacion verificada: servidor/bot anteriores detenidos, nuevos24184/22176 y HTTP200; hashes de fuente/config/estados y sync20 conservados, sin nuevo recibo/apagado. El helper operacional local esperaba todo el arbol por Start-Process -Wait; debe usar WaitForExit solo del launcher. Se termino unicamente ese helper bloqueado, conservando servidor/bot y verificando por ruta independiente. Recibo local confirmed retenido; ningun cambio adicional de producto ni version por reparar el procedimiento local.

## D-021 - Lectura normal de Panini y enlaces publicados de Universo Marvel0.1.6

- Fecha:2026-10-28. Pedido directo: intentar corregir los errores reales de ambas fuentes. Los siete404 eran anchors desactivados dentro de comentarios HTML, no fichas publicadas. El timeout impxp1015 ya responde200. Ignorar comentarios solo en descubrimiento, conservar delimitadores de contenido de las fichas y reintentar descargas transitorias hasta tres veces; los404 reales permanecen errores reintentables y los fallos de indices se incluyen en el resultado.
- Retirar de la cola antigua solo titulos con artefacto de comentario `-->` sin producto importado asociado. No tocar productos/ediciones/notas/compras; si se publica posteriormente el enlace se redescubre. Inventario previo local584 referencias,104 pendientes480 completadas; recibo privado bajo data/source-repair-016.
- Panini redirige HTTP directo a Queue-it y requiere JavaScript. Flujo anonimo HTTP con cookies nuevas no cargo el catalogo, pero navegador normal y Edge headless anonimo funcionaron sin desafio. Usar playwright-core1.64.1 fijado con Edge ya instalado, sandbox activado y contexto temporal propio compartido solo durante la importacion; sin descargar navegador, perfiles/cookies personales, flags evasivos ni resolver desafios. Cerrar paginas y navegador incluso con fallos; mantener errores honestos si el acceso normal no resulta.
- HTTP sigue como primera ruta; Queue-it/403 activan navegador y la sesion se reutiliza. Evitar cuatro reintentos rapidos ante ese requisito o un404 definitivo. UI/apagado/scheduler preservados; bump unico0.1.6 package/lock/README, sin recompilar el panel nativo que no cambio.
- RED reprodujo descubrimiento de enlaces comentados, timeout sin reintento y falta de alternativa de Panini. Probes vivos con el codigo nuevo: catalogo36 productos/7626total, ficha real Spiderman33/ISBN/contiene, indices sin los siete placeholders y ficha UM recuperada. Pruebas automatizadas siempre sinteticas y con guardas, separadas de estas lecturas operativas publicas.
- Cierre operativo: backup SQLite consistente privado verificado antes de retirar584 referencias derivadas sin productos, importar/deduplicar ficha Panini real y recuperarUM. Sin cambios en notas/compra/coleccion ni syncRuns20/config/historiaW44; estados historicos de importacion no se reescriben. Gate completo106 pruebas JS y todos los motores instrumentables100%; activacion0.1.6 Node6776/bot27088 y UI real conservada. Mantener los recibos privados y no repetir operaciones confirmadas por iniciativa propia.

## D-022 - Reintentos acotados de lectura Panini0.1.7

- Fecha:2026-11-05. Lucas pide revisar/corregir las incidencias W45. Evidencia:7379fichas Panini,7334correctas45fallidas; las45 se descargan ahora con el navegador normal. El error historico solo conserva el mensaje generico: no permite atribuir retrospectivamente cada fallo a timeout/red/HTTP.
- Defecto reproducible: la alternativa de navegador de D-021 no reintentaba fallos transitorios. Hasta3 intentos con600/1200ms, pagina nueva/cierre por intento y el mismo contexto anonimo. Solo TimeoutError, cortes de conexion identificados y HTTP429/5xx; no reintentar404/403, certificados, redireccion ajena o errores de inicio. Validar HTTP antes del selector y devolver causa resumida sin detalles privados.
- RED/GREEN aislado con fuente anterior/actual: recuperacion de timeout/red/503 falla antes y pasa despues; pruebas de agotamiento/404/403/certificados/cierre conservan fallos honestos. Mantener la cobertura100%, inventario completo y version package/lock/README0.1.7.
- El404 del indice UM mletpbhomhorhomgigp_v1.html se confirma en la fuente y sigue publicado en panini.html. No inventar sustitucion, eliminarlo del descubrimiento ni declararlo resuelto. Conservar su reintento por rotacion y el aviso de error si persiste.
- Recuperar solo las45 fichas fallidas mediante el importador/deduplicacion habitual, con backup consistente y recibo local reanudable. Preservar todos los campos de usuario de ediciones existentes, filas USA, sync21, configuracion, calendario, estados historicos y ausencia de nuevo recibo de apagado. No repetir la corrida completa ni enviar resumen Telegram; reiniciar solo procesos propios tras preflight inactivo. public/ permanece byte-identico: no hay cambio de interfaz ni entrega frontend.
- Resultado verificado:45recuperadas34matched11pending_match;0errores actuales Panini. Copia de ensayo y base habitual pasan integridad/foreign_keys,12tablas protegidas byte-equivalentes por hash y campos de usuario/otros productos conservados. Backup consistente y recibo confirmado locales. Fuente0.1.7 activa en Node14736/bot1864; API oficial/configuracion/sync21/apagado/tareaWindows intactos.
- Recuperacion del helper local: stop real finalizo bien pero ExitCode nulo de Start-Process genero un falso fallo. Apertura de Handle previa a WaitForExit + Refresh corrige la lectura. Una comprobacion python -c perdio comillas en Windows PowerShell; trasladada a archivo .py y verificada. finally restauro la app antes de la reparacion; preflight fresco y SQLite backup/locks permitieron recuperar el cohorte con la app inactiva de operaciones largas. Inicio del launcher devolvio1 por su plazo de readiness, pero API/bot quedaron confirmados. Sin cambios a launchers del producto por estas incidencias del helper, ni afirmar exitoso un retorno que no lo fue.
- Cierre: fuente3ea83acdea78c53e9176fc75f8a1fa9ee46711de publicada por push normal en main, SHA remoto comprobado. Suite completa local100%, reparacion/activacion verificadas y API de ediciones preservada.404UMexterno pendiente, no presentado como resuelto; sin nuevos PR ni monitoreo CI remoto. Un solo incremento de version0.1.7 para toda esta entrega.

## D-023 - Revision de las11 correspondencias sin ampliar el catalogo

- Fecha:2026-11-05. Lucas pide revisar/vincular las11fichas pending_match de la recuperacion W45. Alcance congelado por source_key desde el recibo confirmado; revision de contenido Panini/editorial/autores, variantes de nombre/volumen y fuentes editoriales oficiales.
- Resultado reproducible:48numeros originales buscados en11.498issues USA,0candidatos validos; las11fichas siguen pendientes. No vincular series parecidas (The Last Wolverine/Wolverine, Strange/Doctor Strange, Inferno/Marvel Super Hero Adventures: Inferno) ni el numero adyacente Thor148 fuera del tomo149–155. La Espada Salvaje de Conan10 es de Titan Comics.
- No agregar originales al catalogo solo para completar un porcentaje: su ausencia local no prueba ausencia de personajes seguidos y no autoriza ampliar el alcance. Una vinculacion futura requiere original correcto cargado y alcance confirmado. Registrar resultado y limites en CORRESPONDENCIAS_W45_20261105.md; no cambiar datos, aplicacion o version0.1.7 por una revision documental.
- Validacion: URI SQLite mode=ro/query_only/transaccion,11identidades exactas,48objetivos,0candidatos y total_changes0. No reejecutar suites del programa sin cambios a su fuente; se conserva la evidencia completa anterior100%. Sin reinicio/sync/Telegram/CI remoto. Fuente de la revision auditable y recibo privado quedan en data/correspondence-review-20261105, ignorado.

## D-024 - Apagado verificado sin CIM disponible

- Fecha:2026-11-06. Pedido de cerrar servidor si sigue activo. CIM y Get-NetTCPConnection fallaron por recursos insuficientes; los PID registrados14736/1864 ya no existian. No repetir CIM ni inferir servidor activo por sus archivos PID.
- Alternativa verificada: Get-Process para existencia/identidad, netstat.exe para listener8787 y TcpClient loopback para cierre efectivo. Solo tras confirmar procesos ausentes/puerto cerrado y contenido exacto de ambos registros se retiran esos PID obsoletos. No se mata ningun proceso ajeno ni se modifica el calendario, datos, permisos o producto0.1.7. Conservar esta recuperacion operacional para incidencias equivalentes; no confundir el exit1 del launcher con una verificacion exitosa de su ejecucion.

## D-025 - Cobertura USA de tomos grandes

- Fecha: 2026-11-29. La v0.1.8 agrega los cinco tramos clásicos originales de Web, Amazing, Spectacular, Marvel Team-Up y Spider-Man/Peter Parker (1990). Cada asociación indica el tomo de Panini España y su ficha o catálogo editorial. Un número completo repetido solo suma una vez.
- Los números regulares enteros forman el total. Anuales, especiales y fragmentos quedan fuera. Un tomo con fecha posterior al corte sigue como anunciado. La estimación usa 18–26 números regulares por tomo, resta el contenido ya anunciado y se calcula por cabecera porque un tomo puede cubrir varias.
- Los datos revisados y la fecha de corte son estáticos y versionados. Actualizarlos juntos al confirmar un nuevo tomo. El índice de guías de Panini devuelve 403 al lector web y solo muestra Queue-it por HTTP/Edge anónimo. Se conserva el enlace al índice y se usa el contenido de las fichas Panini ya importadas, sus catálogos de novedades y, para El nombre de La Rosa, la ficha de SD Distribuciones como comprobación independiente.

## D-026 - Cobertura semanal, grilla y continuaciones editoriales

- Fecha: 2026-11-29. Reemplaza el corte estático de D-025 en la vista conectada. El endpoint local lee productos guardados por los importadores actuales y los cruza con los números enteros por volumen. Reutiliza el scheduler semanal y la sesión HTTP local. Mantener el último contenido legible si una ficha posterior llega vacía. Los tomos anunciados pasan a publicados al empezar su día editorial en España.
- Son candidatos los tomos Panini en tapa dura desde 400 páginas y los integrales, Omnibus y colecciones completas desde 240. Las asociaciones curadas siguen vigentes. Omitir volúmenes ambiguos, fragmentos e identificadores fraccionarios del cálculo automático. Se muestran como cabeceras propias las miniseries, anuales y especiales detectados en el catálogo USA disponible. Los títulos y las tapas remiten a fichas públicas verificadas. El bloqueo del índice Panini impide auditar exhaustivamente todas sus guías.
- Familias con numeración independiente y sucesiones contrastadas. Mostrar los cinco reemplazos de 1995 en sus cabeceras y en un filtro de Saga del Clon. La sucesión Team-Up → Web → Web of Scarlet Spider → Sensational es editorial. Se distinguen Ultimate 2000 y 2024.
- La proyección conjunta toma números faltantes del mismo año de publicación USA y precedentes que ya juntaron esas cabeceras. Deduce anuncios ya verificados y asigna cada número a una sola combinación. Cada rango usa el mínimo y máximo de números incluidos en los tomos precedentes de esa combinación. Conserva la proyección individual como referencia por cabecera.
- Correcciones verificadas enviadas por chat se guardan localmente en `spider-collected-overrides.json` al lado de SQLite. Tienen prioridad por edición y la vista las vuelve a leer sin otra tarea ni reinicio. Mantener fichas anteriores, registrar solo datos de edición y comprobar resultados antes de confirmar.

## D-027 - Tramos de portadas y orden de lectura de la Saga del Clon

- Fecha: 2026-11-29. Las fichas de todas las series recorren la numeración USA. Un salto o un cambio de edición principal abre otro tramo. Para un número con más de una edición se prefiere el contenido entero, luego publicado dentro de ese nivel, luego el tramo consecutivo más largo. Las ediciones solapadas conservan su enlace y sus rangos. El nombre de La Rosa aparece en la misma grilla.
- La Saga del Clon de 1994–1996 se propone en seis volúmenes con cruces escogidos. El orden por capítulos está versionado en `public/spider-clone-saga.js`, con referencias a los índices de Marvel y al precedente de Panini Matanza Máxima. The Lost Years #1–3 funciona como prólogo. El #0 reedita materiales que ya aparecen en los números regulares de la propuesta. Sensational #0 va en la transición Scarlet, y Web of Scarlet #3–4 se intercala con el regreso de las cabeceras regulares.
- Los tomos propuestos conservan el orden narrativo cuando cambia la cobertura. Las cifras de pendientes y anuncios derivan del catálogo actualizado. Se prueba el paso de un tomo de anunciado a publicado sin importar al catálogo real.

## D-028 - Puente de lectura hasta Straczynski y tramos pendientes

- Fecha: 2026-11-29. Delimitar el puente de lectura en Web #104 → Amazing (1999) #29. Amazing #30 (#471 legado) es el inicio de Straczynski y Morlun; se referencia la edición Panini Vuelta a casa al final. Conservar los cruces en orden de capítulos y tratar el intercalado independiente por proximidad editorial. Los 16 bloques incluyen seis del Clon y un tomo de lecturas paralelas. El total se recalcula al descontar números completos ya publicados o anunciados.
- Mantener todas las cabeceras visibles en el catálogo. Los estimados generales de las demás etapas admitidas aparecen por separado y conservan Marvel Team-Up y Web. Para esas cifras generales se omite la colección principal Amazing y cualquier tramo que abarque 2014 o 2015. El desglose histórico cuenta Amazing únicamente dentro del puente.
- Mostrar un signo de interrogación y «Falta publicar» en cada tramo sin tomo grande íntegro ni anuncio. Los fragmentos siguen visibles mediante enlaces. Para Marvel Team-Up, dar prioridad de presentación a su propio Marvel Gold aunque esté anunciado. Mostrar los solapamientos bajo «También en» con sus rangos. Los tomos de otras colecciones siguen aportando números completos verificados y se identifican como otra edición pendiente en Marvel Team-Up.
- Team-Up 4 contiene #65–90, Annual #2 y Marvel Treasury Edition #25. #69–70 y #89 también en La Imposible Patrulla-X 1. #96 completo en Howard el Pato, #101 (dos historias) en Los Defensores, #100 repartido en historias parciales de Pantera Negra, Patrulla-X y Los Nuevos Mutantes. Spider-Man Unlimited (1993) #1–2 tiene el cruce central en Matanza Máxima y material de esos números en Triunfo y tragedia; marcar el contenido de cada tomo por separado. Distinguirlo de los Marvel Saga de Unlimited (2004).

## D-029 - Cobertura completa entre varios tomos

- Fecha: 2026-11-29. Para Spider-Man Unlimited (1993) #1–2, el catálogo Panini de Matanza Máxima y los índices USA muestran las partes 1 y 14 del cruce. El final del #2 consta de dos capítulos. El índice impreso de Triunfo y tragedia muestra Repetición y ¡La larga caída! del #1 y Los sueños de los otros del #2. Fuentes: [edición del cruce](https://www.panini.es/shp_esp_es/marvel-h-roes-el-asombroso-spiderman-matanza-m-xima-sclmh205-es01.html), [índice de Triunfo y tragedia](https://www.youtube.com/watch?v=zLkAO1NODGE&t=223s) y [continuación del índice](https://www.youtube.com/watch?v=zLkAO1NODGE&t=247s), [índice USA #1](https://www.comics.org/issue/76082/?display=grid), [índice USA #2](https://www.comics.org/issue/76083/?display=grid).
- Contar cada número una vez cuando todos sus relatos identificados están en tomos publicados. Mantener fichas distintas con sus aportes al número. Los fragmentos sin detalle verificado siguen el criterio previo. Las fechas y la información de las fichas Panini se actualizan con el inventario semanal.

## D-030 - Anuales, ediciones preferidas y estimación hasta Vuelta a casa

- Fecha: 2026-11-29. Mantener anuales como cabeceras con contador independiente dentro de su familia, y ofrecer un filtro común. Usar un inventario comprobado para los cuatro títulos clásicos y los registros USA de las demás cabeceras. La revisión semanal acepta menciones completas y no ambiguas, incluyendo Annual después de la serie y años abreviados. Unir los dos nombres del Spectacular anual clásico y conservar el de 2018 por separado. Los anuales repartidos que aún requieren cotejar todas sus historias se muestran como parciales.
- Cuando dos tomos completos y publicados se superponen, priorizar Marvel Héroes. La Edición definitiva de Stern/Romita Jr., [Marvel Héroes 69](https://fichas.universomarvel.com/esp/cmhp169.html), sustituye Marvel Héroes 44 en la grilla regular #224–251 y la anual #16–17. La revisión no vuelve a mostrar la edición anterior.
- En Marvel Team-Up y sus anuales, el contador sigue la colección Marvel Gold. Conservar otras reediciones como referencias con su propio alcance. Agrupar #91–115 como Marvel Team-Up 5 estimado usando el tamaño de los tomos anteriores. #96, #100 y #101 siguen dentro del tramo pendiente. La ficha editorial verificada sustituye la proyección cuando aporta el #91.
- Ubicar el plan del puente al final de la pestaña. Numerar los 16 tomos de corrido, con títulos propuestos, desglose por serie y orden de lectura. Incorporar los anuales pertinentes de 1996–1998 por fecha y conservar el arranque de Straczynski en el enlace a [Vuelta a casa](https://www.panini.es/media/paniniFiles/2023-01-Novedades-Enero-01.pdf).

## D-031 - Anuales intercalados en el puente 1993–2001

- Fecha: 2026-11-29. Cotejar los anuales de las cabeceras del itinerario entre Web #104 y Amazing (1999) #30. Usar fecha de publicación para los relatos independientes y mantener juntas las continuaciones directas. El recorte incluye Amazing Annual 2001 antes de Vuelta a casa. Peter Parker Annual 2001 salió después del #30. Los anuales pendientes se cuentan por separado dentro de los 409 números que faltan, con un total de 11 al corte.
- Web Annual #10 va después de Web #113 en el tomo 2. Amazing 1999 sigue con Peter Parker #7 en el tomo 13. Peter Parker 1999 va después del #8 en ese tomo. Amazing 2000 se ubica entre las tandas #17 y #18 en el 14, Peter Parker 2000 entre las tandas #23 y #24 en el 15. Conservar la numeración en 16 tomos y el orden de los cruces.
- El índice impreso de [Las historias jamás contadas de Spiderman](https://www.youtube.com/watch?v=JaO3lQUhn8Y&t=130s) confirma Untold Tales Annual 1996, Untold Tales Annual 1997 y Amazing Annual 1997. Los tres se enlazan como cubiertos en el tomo 16 para la lectura paralela. Los Spectacular Annual #13–14 y Amazing Annual #28 también tienen su enlace en los primeros tomos. Sensational Annual 1996 figura en un tomo Panini de 288 páginas y sigue pendiente en el formato de tomos grandes.

## D-032 - Familias plegables y confirmación por historias

- Fecha: 2026-11-30. La solapa de cada familia usa una apertura independiente. Al buscar se abren las familias con coincidencias y se recupera el estado anterior al limpiar la búsqueda. El filtro por familia abre la elegida. El orden de lectura señala qué material entraría en el tomo, qué ya está publicado y en cuál, qué está anunciado y cuándo se reparte entre tomos. Spectacular Annual #13 ya está en DeMatteis y Buscema y queda fuera del contenido estimado.
- Los índices USA y el [índice impreso de Triunfo y tragedia](https://www.youtube.com/watch?v=zLkAO1NODGE&t=223s) con su [continuación](https://www.youtube.com/watch?v=zLkAO1NODGE&t=250s) confirman los complementos de Amazing #25–26, Spectacular #11–12 y Web #7–8. [El nacimiento de Matanza](https://www.comics.org/issue/2282714/) contiene los capítulos principales de La Vendetta Vibránium y El asesino de héroes. Para Web Annual solo queda el #10 sin tomo completo.
- El [índice de La Guerra de la Evolución](https://fichas.universomarvel.com/esp/momniguerraevolucionp.html) aporta el relato del Alto Evolucionador en Amazing #22, Spectacular #8 y Web #4, con sus complementos respectivamente en [La leyenda empieza de nuevo](https://fichas.universomarvel.com/esp/cmhp189.html), [Conway 1](https://fichas.universomarvel.com/usa/ppsspa008.html) y [Mudanza](https://fichas.universomarvel.com/usa/wspma04.html). [Atlantis Ataca](https://fichas.universomarvel.com/esp/momniatlantisatp.html) aporta el episodio de la Corona Serpiente para Amazing #23, Spectacular #9 y Web #5, que se completan con [El superhéroe cósmico no mutante](https://fichas.universomarvel.com/esp/cmhp195.html) y [el índice impreso de Conway 2](https://www.youtube.com/watch?v=2N0EQpx6_Uc&t=199s). Las cubiertas, anuncios y cartas no cuentan como relatos.
- Para una unión completa se muestran en la grilla los tomos que aportan material necesario, con el desglose. Una edición que duplica esos relatos queda en También en. Así se distinguen los fragmentos de Spectacular Annual #10 en el tomo cósmico del contenido íntegro en [El regreso de los Seis Siniestros](https://fichas.universomarvel.com/esp/cmhp198.html). Las [dos historias de Marvel Team-Up #100](https://fichas.universomarvel.com/correspondenciasusa/mtu1001.html) se identifican como referencias, sin cambiar el pendiente de su Marvel Gold. Amazing Annual #27 sigue como parcial hasta cotejar su índice por historia. La revisión se limitó a asociaciones parciales e índices de las ediciones identificadas.

## D-033 - Amazing Annual #27 íntegro en Matanza Máxima

- Fecha: 2026-11-30. [TEAM UP reseñas muestra el índice impreso del Marvel Héroes #105](https://www.youtube.com/watch?v=T3NjELSIOfY&t=240s). Las cuatro historias del [índice USA](https://fichas.universomarvel.com/usa/asa27.html) empiezan en las páginas 321, 346, 354 y 362 de Matanza Máxima. Los títulos españoles en el tomo son Prepárate para... Anexo, Duelo a muerte, Hay que destruir al Lagarto y Separaciones y reuniones. Se contabiliza como completo en un tomo. Se retira Triunfo y tragedia de este número porque su índice impreso no identifica ninguna historia del #27.
- Por indicación de Lucas, consultar TEAM UP reseñas ante futuras dudas sobre el contenido de un tomo grande. Se verifican edición, minuto, páginas e identificación USA contra el ejemplar que muestra el canal y se conservan las fichas editoriales como referencia.

## D-034 - Team-Up, Sensational y Flashback en los estimados

- Fecha: 2026-11-30. Los 16 tomos hasta Vuelta a casa llevan sinopsis y un índice que abre el tomo de destino. Sensational (1996) cubre en la propuesta los #0–33 y Annual 1996 entre los tomos 6 y 12. El [#-1 de Sensational](https://www.comics.org/series/5557/) y los de Amazing, Spider-Man y Spectacular van juntos en el 9, después de los números regulares de esa tanda. El [#-1 de Untold Tales](https://www.youtube.com/watch?v=JaO3lQUhn8Y&t=129s) se lee en el 16 desde Las historias jamás contadas. En el mismo bloque se estima Venom: Seed of Darkness #-1 porque la [edición Panini verificada](https://panini.es/media/paniniFiles/Veneno_comunicado_BAJA.pdf) tiene 176 páginas. El catálogo, las correspondencias y el parser semanal distinguen #-1 de #1.
- El puente ya tenía Spider-Man Team-Up (1995) #1–7 en los tomos 5, 7, 8 y 9. [Marvel Team-Up (1997)](https://www.comics.org/series/5802/overview/) #1–7 continúa en el tomo 10 y #8–11 pasa como tramo de Namor al tomo 11. Sensational (2006) y Team-Up posteriores siguen en el catálogo general, fuera de este puente.
- Marvel Team-Up (1972) #91–150 se estima en tres Marvel Gold tras el #4 anunciado, con los Annual #3–7. Tomo 5 #91–115 y Annual #3–4, tomo 6 #116–135 y Annual #5–6, tomo 7 #136–150 y Annual #7. Intercalado sugerido según los meses USA. Las tres propuestas consultan la cobertura del mismo Marvel Gold. [Ficha publicada del tomo 4](https://www.panini.es/shp_esp_es/marvel-gold-marvel-team-up-4-sclam236-es01.html) y [anuales USA](https://www.comics.org/series/2351/covers/).
- Sin botón de paginación en Tomos grandes. Todas las series salen de entrada, con filtros y solapas. Los grupos enumeran sus continuaciones en el encabezado y dejan nombres más cortos en el menú. Las series base indican Vol. 1. El fondo usa grano y luces CSS discretas sobre el azul oscuro del sitio, sin sumar archivos de imagen.

## D-035 - Tomos grandes plegado y orden por año

- Fecha: 2026-11-30. Todas las solapas, incluidas las anidadas, se cargan cerradas y vuelven a cerrarse al regresar desde otra pestaña. La opción del filtro y el texto de búsqueda se conservan. Al escribir una búsqueda se abren los grupos correspondientes. Una actualización de datos o idioma conserva las aperturas de familias, series, grillas e índice de lectura.
- Dentro de cada familia ordenar por año inicial. En los empates conservar el orden editorial donde existe y usar el título USA como desempate. En Otras series y especiales el desempate es alfabético.
- Aclarar que «Posibles tomos que reunirían varias series» es una estimación separada de la guía hasta Vuelta a casa. Los tomos publicados de ejemplo indican el tamaño de las agrupaciones anteriores. Distinguir los números pendientes de los números de cada referencia. Aplicar el tramado, la iluminación y el relieve al panel de Tomos grandes para que sean visibles detrás de la grilla. Sin activos nuevos.

## D-036 - Agrupación por protagonista en Otras series y especiales

- El 2026-11-30 Lucas pidió quitar la solapa «Posibles tomos que reunirían varias series» y ordenar Otras series y especiales por el personaje que protagoniza cada título. Se conserva el contrato JSON para los consumidores de la API y se retiran el renderizado, los textos y los estilos específicos de la solapa.
- Cada cabecera adicional aparece una sola vez. Reconocer el título y las excepciones por volumen antes de usar una cabecera general. Por ejemplo, Amazing Spider-Man Presents: Black Cat pertenece a Felicia Hardy y Spider-Girl de 2010 pertenece a Anya Corazon. Las cabeceras con reparto compartido van en su propia solapa. Las futuras entradas sin información suficiente pueden quedar en la solapa de identificación pendiente.
- Dentro del protagonista se ordena por año inicial y título. Las 11 familias editoriales principales conservan la navegación aprobada y el plan al pie sigue el recorrido hasta Vuelta a casa. Todas las solapas nacen cerradas y el buscador incluye el nombre del protagonista.
- Identidades contrastadas con el [perfil de Araña de Marvel](https://www.marvel.com/characters/spider-girl-anya-corazon), su [bibliografía de Spider-Girl](https://www.marvel.com/comics/characters/1009157/spidergirl_anya_corazon), el [perfil de Miguel O’Hara](https://www.marvel.com/characters/spider-man-2099-miguel-o-hara) y la [ficha de The Amazing Venom de PRH](https://www.penguinrandomhouse.com/books/829428/the-amazing-venom-by-jordan-morris/), que sitúa tanto esa serie como Web of Venom (2026) en el grupo de Fred Myers.

## D-037 - Fondo azul parejo en Tomos grandes

- El 2026-11-30 Lucas pidió suavizar la caída a negro visible al pie de Tomos grandes. El panel tiene una base azul uniforme y el área exterior de esa pestaña usa un azul oscuro parejo. Se conserva la trama CSS y se acota el brillo al inicio del panel. El selector de fondo exterior sigue qué pestaña está visible.

## D-038 - Correspondencias de los Annual de Amazing #6–9, #12, #22 y #23

- El [Annual #6](https://www.comics.org/issue/23067/) reutiliza Amazing #8, la historia de los Seis Siniestros del Annual #1 y el encuentro con los 4 Fantásticos de Fantastic Four Annual #1. Las tres historias aparecen en [Marvel Gold El Asombroso Spiderman 1](https://www.comics.org/issue/1198103/). El [Annual #7](https://www.comics.org/issue/23865/) repite historias de Amazing #1, #2 y #38. Los dos primeros y las ilustraciones del Annual #1 corresponden al [Marvel Gold 1](https://fichas.universomarvel.com/esp/mgaspp101.html) y Amazing #38 está en el [Marvel Gold 2](https://fichas.universomarvel.com/esp/mgaspp102.html).
- El [Annual #8](https://www.comics.org/issue/24673/) combina Amazing #46 y #50, disponibles en [Días de gloria](https://fichas.universomarvel.com/esp/mgaspdgp.html), con la primera historia de Tales to Astonish #57, disponible en [El Hombre Hormiga: ¡El hombre en el hormiguero!](https://www.comics.org/issue/1422559/?display=grid). El [Annual #9](https://www.comics.org/issue/25777/?display=grid&issue_detail=) abrevia la historia del Duende Verde de The Spectacular Spider-Man Magazine #2. La versión original está en [Marvel Gold 4, ¡Crisis en el Campus!](https://fichas.universomarvel.com/esp/mgaspccp.html).
- El [Annual #12](https://www.comics.org/issue/31806/?display=grid&issue_detail=) reimprime abreviados Amazing #119–120 y abre con una página nueva. Las historias regulares están en [Marvel Gold 6, ¡La muerte de Gwen Stacy!](https://fichas.universomarvel.com/esp/mgaspp106.html). El índice del [Marvel Gold 9, El regreso del ladrón](https://fichas.universomarvel.com/esp/mgaspp109.html) registra la cubierta y una página de créditos del #12 como extras. La consulta no acredita los anuarios #6–9 o #12 como ediciones completas de Marvel Gold.
- Confirmado el conteo ya implementado en D-032. Para el #22, [La leyenda empieza de nuevo](https://fichas.universomarvel.com/esp/cmhp189.html) publica dos de tres historias y [La Guerra de la Evolución](https://fichas.universomarvel.com/esp/momniguerraevolucionp.html) completa el capítulo «Almas gemelas». Para el #23, [El superhéroe cósmico no mutante](https://fichas.universomarvel.com/esp/cmhp195.html) publica seis de siete y [Atlantis Ataca](https://fichas.universomarvel.com/esp/momniatlantisatp.html) aporta «Cataclismo». Ambos Omnibus duplican la historia principal. La consulta de lectura no modifica la versión ni los conteos.

## D-039 - Referencias de reimpresión de Amazing Spider-Man Annual

- Fecha: 2026-11-30. Mostrar las portadas de los tomos que recogen las historias originales de los Annual #6–9 y #12, más la ficha de extras del #12. Identificar las reimpresiones aparte en el resumen y en su lugar numérico dentro de la grilla. Un registro directo para un anual, completo, parcial u oficialmente anunciado, tiene prioridad sobre esta referencia de lectura.
- El conteo de números completos sigue siendo 24/34 y la API de cobertura conserva su contrato. En la vista, las 10 posiciones restantes se muestran como cinco reimpresiones y cinco números pendientes. Los Annual #22 y #23 figuran como completos entre dos tomos. La ficha principal señala el relato de seis páginas ausente en el Marvel Héroes y la ficha siguiente muestra el Omnibus que lo incluye. Las etiquetas tienen paridad en los nueve idiomas de la sección.

## D-040 - Inventario propio en Tomos grandes y orden de familias

- Fecha: 2026-11-30. Dentro de Tomos grandes, mostrar los números y las portadas de cada edición en español con estado «Ya tengo». Reusar las relaciones SQLite con los issues USA y la identidad de cada cabecera y volumen. Las ediciones que todavía carecen de un vínculo aparecen en una solapa al pie de la lista, con su ficha bibliográfica.
- En la grilla se intercalan las ediciones propias por número y se rotulan «En mi colección». Los conteos y estimaciones editoriales siguen el formato de tomos grandes. Mantener la privacidad de los datos locales y la paridad de los nueve idiomas. Amazing Spider-Man es la primera familia, seguida por Marvel Team-Up / Web of Spider-Man.

## D-041 - Alineación, concordancias por historia y prioridad de ediciones propias

- Fecha: 2026-12-01. Cada indicador ocupa una posición estable aunque falten columnas opcionales. La trama del panel también se usa en las pestañas y la cabecera de Tomos grandes. Los controles y el resaltado usan colores translúcidos.
- Leer las tablas «Contenido USA» con o sin el comentario de la plantilla anterior. Los ordinales de historias no son números USA. Cuando la fuente rotula Amazing #500–700 y los anuales continuados como volumen 1, se consulta el volumen 2 del catálogo. Las importaciones conservan los datos y vínculos ya verificados de ediciones propias numeradas.
- La grilla de ediciones propias usa Panini, Clarín y Salvat en ese orden por número USA. Conserva ediciones del mismo nivel para mostrar los números repartidos. Los cruces de Civil War, FF y Fantastic Four se muestran para los números vinculados a la colección. Registrar portadas exactas y correcciones de propiedad únicamente en la base local.

## D-042 - Historias repartidas y ediciones de referencia en Tomos grandes

- Fecha 2026-12-01. Una fracción editorial como «600/2» corresponde a una historia. El #600 completo se muestra en Asombroso Spiderman #43. Los #43 y #44 reparten el #601. La grilla acredita un número propio al reunir sus partes verificadas y muestra los dos libros que lo componen. El mismo criterio se aplica a Web of Spider-Man (vol. 2) #9–12. [Asombroso #43](https://fichas.universomarvel.com/esp/sppan2043.html) · [Asombroso #44](https://fichas.universomarvel.com/esp/sppan2044.html) · [Jackpot y la Gata Negra](https://fichas.universomarvel.com/esp/asppresp12.html)
- Las grapas y tomos chicos verificados aparecen en la posición del número USA y quedan fuera de la proyección de tomos grandes. Superior #32–33 usa Universo Spiderman: La Saga Completa. Destinos Infinitos contiene el Annual de Amazing de 2021, LGY #44. [Catálogo de Universo Spiderman](https://www.panini.es/media/paniniFiles/09-NovedadesPaniniSeptiembre_LQ-5.pdf#page=94) · [Ficha de Destinos Infinitos](https://fichas.universomarvel.com/esp/destinosinfp.html)
- Las fotos sirven para confirmar el título, sello y número de la edición. Las fichas bibliográficas aportan el índice USA. Guardar las altas, los enlaces de portada de Ovni y el listado del inventario en el almacenamiento local. Cuando el lomo no identifica una edición, conservar la incertidumbre en el listado privado.

## D-043 - Referencias de lectura de Peter Parker con los Vengadores

- Fecha de consulta 2026-12-05. Peter entra en New Avengers (2005) #3, incluido en Fuga (#1–6). Los Must-Have de Los Nuevos Vengadores 1–13 cubren #1–64 y Finale. El tomo 8 recoge la miniserie Illuminati. Los tomos 14–17 cubren New Avengers (2010) #1–34 y #16.1. El 17 existe en Deluxe y la reedición Must-Have está anunciada para el 14 de enero de 2027. [Índice de 2005](https://fichas.universomarvel.com/correspondenciasusa/tnavg1001.html) · [Índice de 2010](https://fichas.universomarvel.com/correspondenciasusa/tnavg2001.html) · [Catálogo de enero](https://www.universomarvel.com/avance-de-novedades-marvel-de-panini-de-enero-de-2027/)
- Peter integra el equipo principal y el de Luke Cage desde 2010. Para Avengers (2010), los tomos de Los Vengadores son 1 La Edad Heroica (#1–12), 2 La Era de Ultrón (#12.1 y Age of Ultron #1–10), 3 Miedo encarnado (#13–17 y dos anuales), 4 Osborn (#18–24 y #24.1) y 5 VvX (#25–34, verificado en Deluxe). [Índice de Deluxe](https://www.tebeosfera.com/colecciones/vengadores_los_2015_panini_-marvel_deluxe-.html) · [Catálogo de Osborn](https://www.panini.es/media/paniniFiles/2025-06-lq-2.pdf#page=75)
- Los Omnibus de Nuevos Vengadores 1 y 2 cubren #1–39. El Omnibus Invasión Secreta incluye #40–47 junto al evento. El Omnibus 3 incluye #48–60 y está anunciado para el 28 de enero de 2027. El tomo 13 Asedio recoge #61–64 y Finale. [Omnibus 1](https://www.panini.es/media/paniniFiles/09-NovedadesPaniniSeptiembre_LQ-5.pdf#page=93) · [Omnibus 2](https://www.panini.es/media/paniniFiles/2023-07-novedades.pdf#page=90) · [Invasión Secreta](https://www.eslahoradelastortas.com/marvel-omnibus-invasion-secreta/) · [Omnibus 3](https://bazarhistorias.com.ar/los-nuevos-vengadores-de-brian-michael-bendis-marvel-omnibus-03-panini-espana/)
- Hickman comienza con Peter en Avengers (2012) #1–2. Durante Superior Spider-Man algunas apariciones corresponden a Otto Octavius. Peter vuelve con los Poderosos Vengadores en Captain America and the Mighty Avengers #3. Deja el Escuadrón de Unidad en Uncanny Avengers (2015) #1, recogido en Futuro perdido. [Hickman](https://www.universomarvel.com/contenido-y-orden-de-lectura-de-los-vengadores-de-jonathan-hickman/) · [Poderosos Vengadores](https://fichas.universomarvel.com/correspondenciasusa/captamigav101.html) · [Futuro perdido](https://www.universomarvel.com/novedades-marvel-de-panini-de-junio-de-2021-los-tomos/)
- Los Vengadores de Mark Waid 2 incluye el regreso de Peter en Avengers (2016) #1–6. El tomo 3 Los mundos chocan reúne #7–11, #672–674 y Champions #13–15. Peter figura con los Vengadores en #672 y Miles con los Campeones. El tomo 4 Sin rendición incluye el cameo de Peter en #675. Panini publicó All-Out Avengers #5 en Todo Vengadores 3. El nuevo equipo de Avengers (2026) #1 incorpora a Peter desde el 4 de noviembre de 2026 en USA. [Guía Panini de Waid](https://www.panini.es/shp_esp_es/blog/vengadores-avengers-vol-7/) · [Índice del cruce](https://www.comics.org/issue/2237046/) · [Todo Vengadores 3](https://www.milcomics.com/comic-avengers/todo-vengadores-03-129010.html) · [Marvel, presentación del nuevo equipo](https://www.youtube.com/watch?v=S5F1F52fDFc)
- El índice de Avengers #674 aún sitúa a Peter en el equipo de Waid. En Sin rendición aparece congelado en #675 y tiene un cameo en #689. Queda fuera del elenco titular que debuta en Avengers (2018) #1. [Avengers #674](https://my.comics.org/issue/1762585/) · [Avengers #675](https://aiptcomics.com/2018/01/10/what-strange-thing-is-happening-to-avengers-members-in-no-surrender/) · [Avengers #689](https://www.comics.org/issue/1800570/?display=grid) · [Etapa de Jason Aaron](https://crushingkrisis.com/collecting-avengers-comic-books-as-graphic-novels-a-definitive-guide/avengers-new-avengers-flagship-titles-2010-present-the-definitive-collecting-guide-reading-order/)

## D-044 - Guía de Peter Parker con los Vengadores

- Fecha 2026-12-05. Colocar una guía desplegable encima del buscador de Tomos grandes. Se mantiene fuera de los conteos y de la colección personal. Los nombres de las ediciones conservan su título comercial. Etiquetas, fechas y capítulos siguen los nueve idiomas de Tomos grandes. Cambiar de idioma mantiene abiertos los capítulos.
- Seleccionar los números del catálogo de Peter Parker (Tierra-616) y contrastar su identidad y edición. La selección va de Fuga a Choque de Mundos, con un apéndice posterior. Verificado Peter en Avengers (2012) #3 y en el cierre de Hickman. La miniserie Age of Ultron presenta a Otto en el papel de Spiderman. [Avengers #3](https://www.spidermancrawlspace.com/2013/02/avengers-vol-5-3-review-and-free-code-giveaway/) · [Age of Ultron #2](https://marvel.fandom.com/wiki/Age_of_Ultron_Vol_1_2)
- Cada selección enumera las apariciones USA y enlaza las recopilaciones verificadas. Un tomo puede incluir otras historias. Se muestra fecha anunciada para los dos libros futuros y se identifican las grapas y el original USA cuando corresponde. [Ficha de Marvel Omnibus 3](https://bazarhistorias.com.ar/los-nuevos-vengadores-de-brian-michael-bendis-marvel-omnibus-03-panini-espana/) · [Ficha de Marvel Must-Have 17](https://bazarhistorias.com.ar/marvel-must-have-los-nuevos-vengadores-17-vvx-panini-espana/)

## D-045 - Portadas y recopilaciones principales en la guía de Vengadores

- Fecha 2026-12-05. Usar la grilla y el enlace de portada de las demás series. Priorizar una edición por tramo según la cantidad de apariciones reunidas. Cuando un evento o una cabecera requiere una edición complementaria, conservar su propia ficha. Los tomos equivalentes o parciales quedan bajo «Otras ediciones», con su portada y los números concretos. La guía mantiene abiertas las solapas al cambiar el idioma.
- Incorporar la edición Omnibus de Los Poderosos Vengadores de Brian Michael Bendis con Mighty Avengers (2007) #8 y #10. El Omnibus Invasión Secreta también incluye la aparición en Mighty Avengers #14. [Índice de Poderosos Vengadores](https://fichas.universomarvel.com/esp/momnipodvengbmbp.html) · [Índice de Invasión Secreta](https://www.panini.es/media/paniniFiles/enero26baja.pdf#page=85)
- Cada portada enlaza su edición. Mostrar ISBN, páginas y enlaces adicionales a librerías argentinas cuando hay ficha verificada, sin prometer stock. Para los libros anunciados se conserva la fecha y la ficha de preventa. El Omnibus 3 y el Must-Have 17 muestran el estado sin portada hasta confirmar sus cubiertas oficiales. La librería usa portadas de grapas USA como adelanto de ambas ediciones.

## D-046 - Equivalencias completas entre Omnibus y Must-Have de los Vengadores

- Fecha de consulta 2026-12-06. La comparación comprueba números completos de cada edición y complementos identificados. El Omnibus 1 de Nuevos Vengadores contiene New Avengers (2005) #1–15, la primera historia de Giant-Size Spider-Woman #1 y Avengers #500–503 y Finale. Equivale a los Must-Have de Nuevos Vengadores 1–3 y al evento Desunidos. [Índice del Omnibus 1](https://fichas.universomarvel.com/esp/momninuvenbmbp101.html)
- El Omnibus 2 reúne #16–39, Annual #1–2, el especial Illuminati y Civil War: The Confession. Reúne los Must-Have numerados 4–7 y añade La confesión. El Must-Have 8 contiene la miniserie Illuminati #1–5, incluida en el Omnibus de Poderosos Vengadores junto a Mighty Avengers #1–11 y 13 páginas de Civil War: The Initiative. Los #1–11 de Mighty Avengers equivalen a sus Must-Have 1–2. [Omnibus 2](https://www.panini.es/media/paniniFiles/2023-07-novedades.pdf#page=90) · [Must-Have 4](https://fichas.universomarvel.com/esp/marvelmhnuvenp104.html) · [Omnibus de Poderosos](https://fichas.universomarvel.com/esp/momnipodvengbmbp.html)
- El Omnibus Invasión Secreta reúne el prólogo, el evento #1–8, Front Line #1–5, New Avengers #40–47 y Mighty Avengers #12–20. Coincide con el Must-Have del evento, Nuevos Vengadores 9 y Poderosos Vengadores 3 en sus núcleos. El Omnibus 3, anunciado para el 28 de enero de 2027, cubre los Must-Have 10–12, incluido el material de Amazing Spider-Man #601 que faltaba en el extracto de algunas fichas. El 13 reúne #61–64 y New Avengers: Finale. Los Must-Have 14–17 son la serie relanzada en 2010. [Invasión Secreta](https://www.eslahoradelastortas.com/marvel-omnibus-invasion-secreta/) · [Omnibus 3](https://bazarhistorias.com.ar/los-nuevos-vengadores-de-brian-michael-bendis-marvel-omnibus-03-panini-espana/) · [Índice de Sin poderes](https://fichas.universomarvel.com/esp/marvelmhnuvenp112.html)

## D-047 - Apariciones de Peter en los Must-Have de Nuevos Vengadores

- Fecha de consulta 2026-12-06. Secretos y mentiras incluye apariciones de Peter en los cinco números #11–15. Omnibus 2 trae apariciones en los cuatro Must-Have que cubre: El Colectivo (#17–20 y Annual #1), Civil War (#21 y un recuerdo en #24), Revolución (#27–31) y Confianza (#32–38 y Annual #2). El #16 sólo menciona a Peter. [SpiderFan #11–12](https://spiderfan.org/title/comics/new_avengers.html) · [SpiderFan #13 en adelante](https://spiderfan.org/title/comics/new_avengers-2.html) · [Índice del #24](https://www.comics.org/issue/1509141/?issue_detail=2)
- Peter aparece en el Must-Have 9 (#41–43, #45 y #47 confirmados), 10 (#48–50), 11 (#51–54), 12 (#55–60) y 13 (#61–64 y Finale). En #51 vuelve a mostrar su identidad al equipo. Illuminati #3 muestra una simulación del personaje. [Detalle de #51](https://spiderfan.org/review/comics/new_avengers/051.html) · [SpiderFan #55 en adelante](https://spiderfan.org/title/comics/new_avengers-4.html) · [Illuminati #3](https://www.nickperon.com/avengers-limited-series-2000s/new-avengers-illuminati-vol-2-3)

## D-048 - Diferencias de edición entre los Omnibus internacionales de Bendis

- Fecha de consulta 2026-12-06. Marvel USA reúne New Avengers (2005) #1–31 y #32–64 en los dos primeros Omnibus, incluido Finale en el segundo. En EE. UU. el 3 reúne New Avengers (2010) #1–34 y #16.1. Panini España divide la primera serie entre sus tres tomos numerados y el Omnibus Invasión Secreta, con #61–64 y Finale disponibles en el tomo 13. Las novedades de enero y febrero de 2027 consultadas sólo ofrecen confirmación hasta el Omnibus 3 español. [Marvel USA 1](https://shop.thirdeyecomics.com/products/new-avengers-omnibus-vol-1-new-ptg-hc) · [Marvel USA 2](https://prhcomics.com/book/?isbn=9781302965853) · [Marvel USA 3](https://www.penguinrandomhouseretail.com/book/?isbn=9781302969752) · [Novedades de febrero](https://www.universomarvel.com/avance-de-novedades-marvel-de-panini-de-febrero-de-2027/)
- Panini Italia y Francia reúnen la serie de 2010 en un Omnibus con #1–34, #16.1, los dos anuales cruzados y Avengers (2010) #13–17. Ambos mercados también editaron un Omnibus separado de Avengers (2010). Son antecedentes de formato para España. El cierre #61–64 y Finale podría integrarse en un tomo del evento Asedio, y la serie de 2010 en un solo volumen o en #1–16 y #16.1 más #17–34, como en la Complete Collection USA. Estos cortes españoles son estimaciones. [New Avengers Italia](https://www.panini.it/media/paniniFiles/A405_Panini_Marvel.pdf#page=30) · [New Avengers Francia](https://www.sanctuary.fr/objet/436071/) · [Avengers Italia](https://www.panini.it/media/paniniFiles/A406_Panini_Marvel.pdf#page=33) · [Complete Collection](https://crushingkrisis.com/collecting-avengers-comic-books-as-graphic-novels-a-definitive-guide/avengers-new-avengers-flagship-titles-2010-present-the-definitive-collecting-guide-reading-order/)

## D-049 - Comparación económica por cabecera hasta VvX

- Los precios de Buscalibre Argentina consultados por ISBN el 2026-12-06 favorecieron el Omnibus 2 frente a los Must-Have 4–7 y el Omnibus 3 frente a los Must-Have 10–12. El Must-Have 9 resultó más económico para el tramo de los Nuevos Vengadores en Invasión Secreta. El 17 tiene la misma serie regular #24–34 en Deluxe y Must-Have. Confirmar oferta y envío en cada consulta. [Omnibus 2](https://www.buscalibre.com.ar/libro-los-nuevos-vengadores-de-brian-michael-bendis-2/9788411505291/p/55239584) · [Omnibus 3](https://bazarhistorias.com.ar/los-nuevos-vengadores-de-brian-michael-bendis-marvel-omnibus-03-panini-espana/) · [Must-Have 17](https://dungeonmarvels.com/101-los-vengadores)
- En Argentina, Ovni Press publicó la cabecera Avengers (2010) y el evento Avengers vs. X-Men en distintos formatos. Tiempo Final reúne Avengers #31–34 en dos entregas, la edición local Número Especial reúne #12.1 con Peter como miembro del equipo, y el tomo 4 del evento reúne Avengers vs. X-Men #9–11. Peter narra la historia del #9. Verificar los índices antes de intercambiar ediciones locales por tomos Panini. [Índice de Avengers](https://psicomicsyanimacion.foroargentina.net/t62-ovni-press-marvel-comics-y-otras-2010-2019) · [Índice de AvX](https://psicomicsyanimacion.foroargentina.net/t62p45-ovni-press-marvel-comics-y-otras-2010-2019) · [AvX #9](https://uncannyxmen.net/comics/issue/avengers-vs-x-men-9)

## D-050 - Equivalencia exacta del Omnibus italiano de New Avengers de 2010

- New Avengers di Brian M. Bendis 3, Panini Italia, ISBN 9791221923308, 1.024 páginas. En historias equivale a Los Nuevos Vengadores 14–17 (New Avengers de 2010 #1–34 y #16.1) y Los Vengadores 3 (Avengers de 2010 #13–17 y Annual #1 de cada cabecera) de Panini España. La edición italiana arranca tras el tramo #61–64 y Finale de la serie de 2005, disponible en Los Nuevos Vengadores 13. [Catálogo italiano](https://www.panini.it/media/paniniFiles/A405_PANINI_pdf-completo.pdf#page=49) · [Ficha de la edición italiana](https://www.hovistocose.it/fumetto/PANINI%2BCOMICS%2B-%2BMarvel/Marvel%2BOmnibus%3A%2BNew%2BAvengers%2BDi%2BBendis%2B3/M335000181) · [Índice de Los Vengadores 3](https://fichas.universomarvel.com/esp/marvelmhvenp13.html)

## D-051 - Disparador de la revisión semanal en Codex

- Desde 2026-12-09, «Spider Tracker · Revisión semanal de cómics» corre como automatización local de Codex, vinculada al proyecto y con un chat nuevo, los miércoles a las 12:00 de Argentina. Sustituye el disparador externo de Windows, que queda deshabilitado y respaldado. El servidor mantiene su programación interna, el recuperador de semanas, la cola de intentos, el catálogo incremental, la revisión trimestral y el flujo habitual de Telegram y apagado.
- Ejecutar desde el checkout que contiene la base habitual en `data/comics.sqlite`, su configuración privada y las dependencias instaladas. Si ya está activo el servidor, consultarlo directamente. Si está apagado, usar el lanzador existente de la plataforma sin abrir navegador. En Windows usar `npm run server:start` desde el proyecto y verificar el listener y la API aunque el lanzador agote su espera inicial. No iniciar otra instancia si ya existe un proceso propio.
- Leer `GET /api/local-session` con la cabecera `Origin` del loopback y usar su token transitorio como `X-Spider-Token` en `GET /api/dashboard`. En Windows, usar cURL nativo sin proxy y pasar el token por configuración en stdin. Revisar `weeklyUpdate` y los cinco indicadores de operaciones en `config`. La comprobación SQLite de `sync_runs`, `weekly_fetch_failures` y `weekly_update_status` se hace en modo de sólo lectura. Esperar el arranque de la programación interna y seguir cualquier corrida en curso. Si corresponde ejecutar y se confirma que no arrancó, usar `POST /api/weekly-update` una vez. Una etapa española puede tardar más de una hora. Validar resultado final, conservar las incidencias históricas y evitar resúmenes, respaldos o corridas duplicadas.
- Al migrar de equipo, conservar la automatización local de Codex y el proyecto con base, configuración privada y dependencias. Volver a vincular la tarea al checkout si cambió la ubicación y comprobar zona horaria, estado activo y ejecución en la nueva máquina. El horario requiere un equipo disponible para Codex. La recuperación de semanas sigue a partir de los registros de la base migrada.
- Si hay que revertir, pausar primero la tarea de Codex. El disparador anterior y el marcador de instalación se conservan en el respaldo privado de la migración, bajo `data/weekly-codex-20261209/`. Verificar el mismo horario y un solo disparador externo activo al finalizar.

## D-052 - Los TPB quedan fuera del recuento semanal USA

- Desde el 2026-12-16, Lucas pide excluir los trade paperbacks del recuento de números USA revisados, altas y sugerencias en el informe de la automatización. Un número USA cuenta cuando tiene su propia ficha. Las recopilaciones sirven como referencias editoriales en los cruces españoles. El criterio se aplica a los informes siguientes.

## Telegram · 13/12/2026 · TEMAS-20261213

Spider Tracker usa 1350 para texto, documentos y respuestas en Codex - Logs, conservando los demás destinos.

## D-053 - Spiderman 2099 1. Universo Spiderman

- Consulta del 2026-12-20. Identificar el tomo de Panini España de junio de 2015 por ISBN 9788490247549. Contiene Spider-Man 2099 (2014) #1–8 y material de The Amazing Spider-Man (2014) #1. [Ficha de la edición](https://fichas.universomarvel.com/esp/100msp2099p11.html).
- La foto y el ISBN del [lote de Wallapop](https://es.wallapop.com/item/coleccion-100-marvel-spiderman-2099-1294770417) coinciden. El precio corresponde al conjunto de los tomos 1–3. Para Argentina hace falta un reenvío. La disponibilidad comercial es puntual y no modifica los estados de la colección.

## D-054 - Los dos Marvel Héroes anteriores a la Saga del Clon

- 2026-12-28. La guía de noviembre (af327cd, D-034) repartía 418 números entre 16 tomos. Antes de la Saga del Clon quedaban 21 en La telaraña se rompe y 17 en Tras la pista del Camaleón. Los tres Marvel Gold de Marvel Team-Up se estimaron aparte.
- El [avance de Panini España](https://www.panini.es/media/paniniFiles/AVANCE_PLAN_MARVEL_2027.pdf#page=16) anuncia Vive y deja morir y Muerte por Lápida. Los arcos corresponden a [Web #113–116](https://spiderfan.org/title/comics/spiderman_web-5.html) y [Spectacular #204–206](https://spiderfan.org/title/comics/spiderman_spectacular-9.html), del segundo y primer tomo propuestos respectivamente. Mantener el cálculo hasta verificar los índices completos, incluidos Spider-Man #41–44 y #46–50, Unlimited #3–6 y Web Annual #10. El [Team-Up de Biblioteca Marvel](https://www.panini.es/media/paniniFiles/AVANCE_PLAN_MARVEL_2027.pdf#page=14) comienza en el #1.

## D-055 - Tangled Web y huecos previos a Matanza Máxima

- 2026-12-28. La [serie completa](https://fichas.universomarvel.com/esp/colextsuphp142.html) consta de 22 números, incluidos #16–17. Distinguir la cabecera de 2001 de Web of Spider-Man de 1985. Entre las [60 fichas de Spiderman de Salvat](https://fichas.universomarvel.com/splcdefp_v1.html), sólo el [lomo 39](https://fichas.universomarvel.com/esp/splcdefp1039.html), entrega 44, reúne material de Tangled Web (#1–6 y #13).
- El corte en Web #104 de D-028 deja fuera Spider-Man (1990) #17 y #24–34, anteriores a Matanza Máxima. Tienen edición en el Coleccionable Spider-Man de Panini, tomos [3](https://fichas.universomarvel.com/esp/cspp13.html), [5](https://fichas.universomarvel.com/esp/cspp15.html) y [6](https://fichas.universomarvel.com/esp/cspp16.html). Estas ediciones quedan fuera del cómputo de tomos grandes.

## D-056 - Webspinners y los complementos de Spider-Man (1990)

- 2026-12-28. Las [correspondencias de Webspinners](https://fichas.universomarvel.com/correspondenciasusa/webspin101.html) sitúan las historias principales de #1–18 en Spiderman vol. 3 de Fórum, nº 1–6 y 8–19. Panini España incluyó la segunda historia del #1 en El Asombroso Spiderman 200 y los #17–18 en [Marvel Héroes 58](https://fichas.universomarvel.com/esp/cmhp158.html). Estos últimos son una excepción al recuento por cabecera de D-034. Sin coincidencias en las 60 fichas de Salvat.
- Para [Spider-Man de 1990](https://fichas.universomarvel.com/correspondenciasusa/spm1001.html) distinguir la historia principal de los complementos. El [Must-Have 93](https://fichas.universomarvel.com/esp/marvelmhp193.html) cubre #15 y #18–23. Las dos partes de Diabolique de #19–20 figuran en el [Coleccionable 4](https://fichas.universomarvel.com/esp/cspp14.html) y en Fórum vol. 1 nº 10–11. Verificar por separado los índices de D-054 y D-055 cuando se publiquen.

## D-057 - Spider-Man #24–34 y Marvel Must-Have

- 2026-12-28. [Panini España, avance de 2027](https://www.panini.es/media/paniniFiles/AVANCE_PLAN_MARVEL_2027.pdf#page=18) enumera seis Marvel Must-Have independientes sin estas historias. La página 2 admite anuncios posteriores. Tras [Submundo](https://fichas.universomarvel.com/esp/cspp13.html), el #17 ya queda cubierto. Para los once números restantes de D-055 verificar #24–28 y #29–34 por separado. El [tomo estadounidense de Life in the Mad Dog Ward](https://edelweiss-assets.abovethetreeline.com/TW/pdfs/SEPT-DEC-MARBKPREVIEW-1.pdf#page=88) incluye #29–31 de la serie de 1990. El [Coleccionable 6](https://fichas.universomarvel.com/esp/cspp16.html) añade #32–34.

## D-058 - Submundo y el Omnibus de Todd McFarlane

- 2026-12-28. El [Omnibus de Todd McFarlane](https://wowcomics.cl/marvel-omnibus-spiderman-de-todd-mcfarlane-panini-comics-arg) incluye Spider-Man (1990) #1–14 y #16 con X-Force #4. La historia Submundo está completa, pero para igualar el [Coleccionable 3](https://fichas.universomarvel.com/esp/cspp13.html), ISBN 9788490247488, faltan #15 y #17. El #15 está en el Must-Have 93. El #17 aparece en [Colección Jim Starlin 5](https://fichas.universomarvel.com/esp/cjsp105.html) y [Fórum nº 8](https://fichas.universomarvel.com/esp/spidmf108.html). Comparar gastos de envío por peso embalado según la [tabla de la zona C](https://cloud10.todocoleccion.online/tc/correos/tarifas_2026_correos.pdf#page=9).
