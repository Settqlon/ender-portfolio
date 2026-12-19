"""Aplicación de escritorio minimalista en Python + Tkinter + SQLite."""

from __future__ import annotations

import tkinter as tk
from pathlib import Path
from tkinter import messagebox, ttk

from db import RecordStore


class DeskManagerApp(tk.Tk):
    def __init__(self, store: RecordStore) -> None:
        super().__init__()
        self.store = store
        self.only_pending = tk.BooleanVar(value=False)

        self.title("desk-manager — SQLite + Tkinter")
        self.geometry("680x440")
        self.minsize(560, 380)
        self.configure(bg="#151921")

        self._setup_styles()
        self._build_ui()
        self._refresh()
        self.protocol("WM_DELETE_WINDOW", self._on_close)

    def _setup_styles(self) -> None:
        style = ttk.Style(self)
        style.theme_use("clam")
        style.configure(
            "Treeview",
            background="#1b212c",
            foreground="#e6eaf0",
            fieldbackground="#1b212c",
            borderwidth=0,
            rowheight=28,
            font=("TkFixedFont", 10),
        )
        style.configure(
            "Treeview.Heading",
            background="#11151b",
            foreground="#98a3b3",
            borderwidth=0,
            font=("TkFixedFont", 9, "bold"),
        )
        style.map("Treeview", background=[("selected", "#2a3444")])

    def _build_ui(self) -> None:
        form = tk.Frame(self, bg="#151921", padx=16, pady=12)
        form.pack(fill=tk.X)

        self.title_entry = tk.Entry(
            form,
            bg="#1b212c",
            fg="#e6eaf0",
            insertbackground="#7ec699",
            relief=tk.FLAT,
            font=("TkFixedFont", 10),
        )
        self.title_entry.pack(side=tk.LEFT, fill=tk.X, expand=True, ipady=6, padx=(0, 8))
        self.title_entry.bind("<Return>", lambda _e: self._add_record())

        self.cat_entry = tk.Entry(
            form,
            width=14,
            bg="#1b212c",
            fg="#e59b22",
            insertbackground="#e59b22",
            relief=tk.FLAT,
            font=("TkFixedFont", 10),
        )
        self.cat_entry.insert(0, "backend")
        self.cat_entry.pack(side=tk.LEFT, ipady=6, padx=(0, 8))

        add_btn = tk.Button(
            form,
            text="+ agregar",
            command=self._add_record,
            bg="#212835",
            fg="#7ec699",
            activebackground="#2a3444",
            activeforeground="#e6eaf0",
            relief=tk.FLAT,
            padx=12,
            pady=5,
            font=("TkFixedFont", 9),
        )
        add_btn.pack(side=tk.LEFT)

        body = tk.Frame(self, bg="#151921", padx=16)
        body.pack(fill=tk.BOTH, expand=True)

        columns = ("estado", "titulo", "categoria", "fecha")
        self.tree = ttk.Treeview(body, columns=columns, show="headings", selectmode="browse")
        self.tree.heading("estado", text="estado")
        self.tree.heading("titulo", text="registro")
        self.tree.heading("categoria", text="categoría")
        self.tree.heading("fecha", text="creado (UTC)")
        self.tree.column("estado", width=75, anchor=tk.CENTER)
        self.tree.column("titulo", width=290)
        self.tree.column("categoria", width=110)
        self.tree.column("fecha", width=130, anchor=tk.CENTER)
        self.tree.pack(fill=tk.BOTH, expand=True)
        self.tree.bind("<Double-1>", lambda _e: self._toggle_selected())

        footer = tk.Frame(self, bg="#11151b", padx=16, pady=10)
        footer.pack(fill=tk.X)

        tk.Button(
            footer,
            text="completar / reabrir",
            command=self._toggle_selected,
            bg="#1b212c",
            fg="#e6eaf0",
            relief=tk.FLAT,
            padx=10,
            pady=4,
            font=("TkFixedFont", 9),
        ).pack(side=tk.LEFT, padx=(0, 8))

        tk.Button(
            footer,
            text="eliminar",
            command=self._delete_selected,
            bg="#1b212c",
            fg="#e59b22",
            relief=tk.FLAT,
            padx=10,
            pady=4,
            font=("TkFixedFont", 9),
        ).pack(side=tk.LEFT, padx=(0, 12))

        tk.Checkbutton(
            footer,
            text="solo pendientes",
            variable=self.only_pending,
            command=self._refresh,
            bg="#11151b",
            fg="#98a3b3",
            selectcolor="#1b212c",
            activebackground="#11151b",
            activeforeground="#e6eaf0",
            font=("TkFixedFont", 9),
        ).pack(side=tk.LEFT)

        self.status_label = tk.Label(
            footer,
            text="",
            bg="#11151b",
            fg="#7ec699",
            font=("TkFixedFont", 9),
        )
        self.status_label.pack(side=tk.RIGHT)

    def _selected_id(self) -> int | None:
        selection = self.tree.selection()
        return int(selection[0]) if selection else None

    def _add_record(self) -> None:
        try:
            self.store.add(self.title_entry.get(), self.cat_entry.get())
        except ValueError as err:
            messagebox.showwarning("Campo requerido", str(err))
            return
        self.title_entry.delete(0, tk.END)
        self._refresh()

    def _toggle_selected(self) -> None:
        record_id = self._selected_id()
        if record_id is not None:
            self.store.toggle(record_id)
            self._refresh()

    def _delete_selected(self) -> None:
        record_id = self._selected_id()
        if record_id is not None:
            self.store.delete(record_id)
            self._refresh()

    def _refresh(self) -> None:
        for item in self.tree.get_children():
            self.tree.delete(item)

        for rec in self.store.list_all(only_pending=self.only_pending.get()):
            badge = "[x]" if rec.done else "[ ]"
            self.tree.insert(
                "",
                tk.END,
                iid=str(rec.id),
                values=(badge, rec.title, rec.category, rec.created_at),
            )

        stats = self.store.stats()
        self.status_label.config(
            text=f"total: {stats['total']} · pendientes: {stats['pending']}"
        )

    def _on_close(self) -> None:
        self.store.close()
        self.destroy()


def main() -> None:
    db_file = Path(__file__).with_name("desk_manager.db")
    app = DeskManagerApp(RecordStore(db_file))
    app.mainloop()


if __name__ == "__main__":
    main()
