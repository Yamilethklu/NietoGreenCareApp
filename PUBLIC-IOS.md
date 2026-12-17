# Nieto Green Care en App Store

El perfil production sigue reservado a la app privada. No usar auto-submit para public-ios.
Antes de compilar, confirmar el registro de com.klunderstudio.nietogreencare en el equipo 496J8SGUL7, el acceso al proyecto Expo y las variables de producción. Revisar los enlaces de retorno para nietogreencare-public y las credenciales de notificaciones.

1. Ejecutar `eas build -p ios --profile public-ios`. Verificar el identificador del paquete antes de firmar.
2. Al tener el nuevo ID numérico de App Store Connect, añadir en eas.json una entrada submit.public-ios.ios.ascAppId con ese ID como texto. No heredar submit.production ni usar 6818833389.
3. Ejecutar `eas submit -p ios --profile public-ios --id ID_DE_LA_COMPILACION_PUBLICA`. Seleccionar en App Store Connect la compilación correcta, verificar acceso de revisión, privacidad, disponibilidad y enviar a revisión.

Para cambios JS compatibles, desde una terminal POSIX con las variables de producción cargadas, ejecutar `NIETO_VARIANT=public-ios eas update --platform ios --channel public-ios --message "Descripción del cambio"`. Verificar el runtime public-ios-1.1.9 para esta versión. Incrementar la versión para cambios nativos y el número de compilación para cada nueva entrega a Apple.
