# desk-manager

Aplicación de escritorio en **Python + Tkinter + SQLite** para gestionar registros locales sin conexión a internet ni dependencias externas.

## Archivos

- `db.py` — Capa de acceso a datos con SQLite y consultas parametrizadas.
- `app.py` — Interfaz gráfica oscura construida con Tkinter.
- `test_db.py` — Pruebas unitarias en memoria (`:memory:`).

## Ejecución

```bash
python3 app.py
```

## Pruebas

```bash
python3 -m unittest test_db.py -v
```
