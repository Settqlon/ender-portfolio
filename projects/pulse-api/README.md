# pulse-api

API REST minimalista escrita en **Python + SQLite**, sin dependencias externas y empaquetada con **Docker** y **Docker Compose**.

## Endpoints

- `GET /health` — estado del servicio.
- `GET /items` — lista todos los elementos almacenados en SQLite.
- `POST /items` — crea un nuevo registro (`{"name": "...", "tag": "docker"}`).
- `DELETE /items/<id>` — elimina un registro por ID.

## Ejecutar en local o Docker

```bash
# Local
python3 server.py

# Pruebas automatizadas
python3 -m unittest test_api.py -v

# Docker Compose
docker compose up --build
```
