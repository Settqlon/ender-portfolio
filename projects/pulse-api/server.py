"""API REST ligera en Python + SQLite lista para correr local o en Docker."""

from __future__ import annotations

import json
import os
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any
from urllib.parse import urlparse


class ItemRepository:
    def __init__(self, db_path: str) -> None:
        self.db_path = db_path
        self._init_schema()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_schema(self) -> None:
        with closing(self._connect()) as conn, conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS items (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    tag TEXT NOT NULL DEFAULT 'api',
                    created_at TEXT NOT NULL
                )
                """
            )

    def list_items(self) -> list[dict[str, Any]]:
        with closing(self._connect()) as conn:
            rows = conn.execute(
                "SELECT id, name, tag, created_at FROM items ORDER BY id DESC"
            ).fetchall()
        return [dict(row) for row in rows]

    def create_item(self, name: str, tag: str = "api") -> dict[str, Any]:
        clean_name = name.strip()
        clean_tag = tag.strip() or "api"
        if not clean_name:
            raise ValueError("El campo 'name' es obligatorio.")

        now = datetime.now(timezone.utc).isoformat()
        with closing(self._connect()) as conn, conn:
            cur = conn.execute(
                "INSERT INTO items (name, tag, created_at) VALUES (?, ?, ?)",
                (clean_name, clean_tag, now),
            )
            item_id = int(cur.lastrowid)
        return {"id": item_id, "name": clean_name, "tag": clean_tag, "created_at": now}

    def delete_item(self, item_id: int) -> bool:
        with closing(self._connect()) as conn, conn:
            cur = conn.execute("DELETE FROM items WHERE id = ?", (item_id,))
        return cur.rowcount > 0


def make_handler(repo: ItemRepository) -> type[BaseHTTPRequestHandler]:
    class PulseHandler(BaseHTTPRequestHandler):
        def _send_json(self, status: HTTPStatus, payload: dict[str, Any]) -> None:
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self) -> None:
            path = urlparse(self.path).path
            if path == "/health":
                self._send_json(HTTPStatus.OK, {"status": "ok", "service": "pulse-api"})
                return
            if path == "/items":
                self._send_json(HTTPStatus.OK, {"items": repo.list_items()})
                return
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint no encontrado"})

        def do_POST(self) -> None:
            path = urlparse(self.path).path
            if path != "/items":
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint no encontrado"})
                return

            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                data = json.loads(raw.decode("utf-8"))
                item = repo.create_item(
                    str(data.get("name", "")),
                    str(data.get("tag", "api")),
                )
            except (json.JSONDecodeError, ValueError) as err:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(err)})
                return

            self._send_json(HTTPStatus.CREATED, item)

        def do_DELETE(self) -> None:
            path = urlparse(self.path).path
            if path.startswith("/items/"):
                raw_id = path.removeprefix("/items/")
                if raw_id.isdigit() and repo.delete_item(int(raw_id)):
                    self._send_json(HTTPStatus.OK, {"deleted": int(raw_id)})
                    return
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Elemento no encontrado"})
                return
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint no encontrado"})

        def log_message(self, format: str, *args: Any) -> None:
            if os.environ.get("PULSE_QUIET") != "1":
                super().log_message(format, *args)

    return PulseHandler


def create_server(host: str = "0.0.0.0", port: int = 8000, db_path: str = "pulse.db") -> ThreadingHTTPServer:
    repo = ItemRepository(db_path)
    return ThreadingHTTPServer((host, port), make_handler(repo))


if __name__ == "__main__":
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))
    db_path = os.environ.get("DB_PATH", "pulse.db")
    server = create_server(host, port, db_path)
    print(f"pulse-api escuchando en http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
