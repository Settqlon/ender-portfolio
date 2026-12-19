import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

/**
 * Sonda ligera en Java 11+ para verificar estado HTTP y latencia de endpoints REST.
 * Compilar: javac ServiceCheck.java
 * Ejecutar: java ServiceCheck https://api.github.com
 */
public class ServiceCheck {
    private static final HttpClient CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();

    public static void main(String[] args) {
        List<String> targets = args.length > 0
                ? List.of(args)
                : List.of("http://127.0.0.1:8000/health");

        System.out.println("[");
        for (int i = 0; i < targets.size(); i++) {
            String url = targets.get(i);
            String json = probe(url);
            String comma = (i + 1 < targets.size()) ? "," : "";
            System.out.println("  " + json + comma);
        }
        System.out.println("]");
    }

    private static String probe(String url) {
        long start = System.nanoTime();
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(5))
                    .GET()
                    .build();

            HttpResponse<Void> response = CLIENT.send(request, HttpResponse.BodyHandlers.discarding());
            long ms = (System.nanoTime() - start) / 1_000_000;
            boolean ok = response.statusCode() >= 200 && response.statusCode() < 400;
            return String.format(
                    "{\"url\":\"%s\",\"ok\":%s,\"status\":%d,\"latency_ms\":%d}",
                    escape(url), ok, response.statusCode(), ms
            );
        } catch (Exception err) {
            long ms = (System.nanoTime() - start) / 1_000_000;
            return String.format(
                    "{\"url\":\"%s\",\"ok\":false,\"status\":0,\"latency_ms\":%d,\"error\":\"%s\"}",
                    escape(url), ms, escape(err.getClass().getSimpleName())
            );
        }
    }

    private static String escape(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
