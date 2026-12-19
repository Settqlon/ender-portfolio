# service-hub

Monitor ligero de endpoints REST compuesto por una sonda CLI en **Java 11+** (`java.net.http.HttpClient`) y un panel interactivo en **JavaScript puro**.

## Sonda en Java

```bash
cd java
javac ServiceCheck.java
java ServiceCheck https://api.github.com
```

## Panel web en JavaScript

Abre `web/index.html` en tu navegador para probar endpoints o simular lotes de consultas.
