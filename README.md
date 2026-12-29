# Pulso Serial

¿En qué momento dejó de responder el sensor? Pega el registro del monitor serie y toca un punto de la gráfica para ver la lectura original.

[Abrir Pulso Serial](https://julianpolis1234-lab.github.io/pulso-serial/)

Cada línea contiene milisegundos y una lectura separados por coma. Por ejemplo, para un ESP32 con un sensor en una entrada analógica puedes imprimir los datos dentro de loop():

```cpp
Serial.print(millis());
Serial.print(',');
Serial.println(lectura);
```

Define lectura en tu sketch e inicia Serial en setup(). La web procesa el texto en el navegador. Incluye una muestra simulada para probar sin placa. No hay conexión directa al puerto serie.

Para desarrollar, ejecuta python -m http.server 8000 y abre http://localhost:8000. Ejecuta node --test para probar el lector con Node 20 o posterior.

Proyecto personal en desarrollo con asistencia de IA. Licencia MIT.

