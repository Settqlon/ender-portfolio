"""Capa de persistencia SQLite para desk-manager."""

from __future__ import annotations

import sqlite3
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path


@dataclass(frozen=True)
class Record:
    id: int
    title: str
    category: str
    done: bool
    created_at: str


class RecordStore:
    def __init__(self, db_path: str | Path = "desk_manager.db") -> None:
        self.db_path = str(db_path)
        self._conn = sqlite3.connect(self.db_path)
        self._conn.row_factory = sqlite3.Row
        self.init_db()

    def init_db(self) -> None:
        with self._conn:
            self._conn.execute(
                """
                CREATE TABLE IF NOT EXISTS records (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    category TEXT NOT NULL DEFAULT 'general',
                    done INTEGER NOT NULL DEFAULT 0,
                    created_at TEXT NOT NULL
                )
                """
            )

    def add(self, title: str, category: str = "general") -> Record:
        clean_title = title.strip()
        clean_category = category.strip() or "general"
        if not clean_title:
            raise ValueError("El título no puede estar vacío.")

        now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M")
        with self._conn:
            cur = self._conn.execute(
                "INSERT INTO records (title, category, done, created_at) VALUES (?, ?, 0, ?)",
                (clean_title, clean_category, now),
            )
            record_id = int(cur.lastrowid)

        return Record(record_id, clean_title, clean_category, False, now)

    def list_all(self, only_pending: bool = False) -> list[Record]:
        query = "SELECT id, title, category, done, created_at FROM records"
        if only_pending:
            query += " WHERE done = 0"
        query += " ORDER BY done ASC, id DESC"

        rows = self._conn.execute(query).fetchall()
        return [
            Record(
                id=row["id"],
                title=row["title"],
                category=row["category"],
                done=bool(row["done"]),
                created_at=row["created_at"],
            )
            for row in rows
        ]

    def toggle(self, record_id: int) -> bool:
        with self._conn:
            cur = self._conn.execute(
                "UPDATE records SET done = CASE WHEN done = 0 THEN 1 ELSE 0 END WHERE id = ?",
                (record_id,),
            )
        return cur.rowcount > 0

    def delete(self, record_id: int) -> bool:
        with self._conn:
            cur = self._conn.execute("DELETE FROM records WHERE id = ?", (record_id,))
        return cur.rowcount > 0

    def stats(self) -> dict[str, int]:
        row = self._conn.execute(
            """
            SELECT
                COUNT(*) AS total,
                SUM(CASE WHEN done = 1 THEN 1 ELSE 0 END) AS completed
            FROM records
            """
        ).fetchone()
        total = int(row["total"] or 0)
        completed = int(row["completed"] or 0)
        return {"total": total, "completed": completed, "pending": total - completed}

    def close(self) -> None:
        self._conn.close()
