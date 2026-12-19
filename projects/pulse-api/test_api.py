import json
import os
import tempfile
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from server import create_server


class PulseApiTest(unittest.TestCase):
    def setUp(self) -> None:
        os.environ["PULSE_QUIET"] = "1"
        self.tmpdir = tempfile.TemporaryDirectory()
        db_file = os.path.join(self.tmpdir.name, "test.db")
        self.server = create_server("127.0.0.1", 0, db_file)
        self.port = self.server.server_address[1]
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.tmpdir.cleanup()

    def _req(self, method: str, path: str, body: dict | None = None) -> tuple[int, dict]:
        url = f"http://127.0.0.1:{self.port}{path}"
        data = json.dumps(body).encode("utf-8") if body is not None else None
        headers = {"Content-Type": "application/json"} if data else {}
        req = Request(url, data=data, headers=headers, method=method)
        try:
            with urlopen(req) as resp:
                return resp.status, json.loads(resp.read().decode("utf-8"))
        except HTTPError as err:
            return err.code, json.loads(err.read().decode("utf-8"))

    def test_crud_flow(self) -> None:
        status, health = self._req("GET", "/health")
        self.assertEqual(status, 200)
        self.assertEqual(health["status"], "ok")

        status, created = self._req("POST", "/items", {"name": "Deploy v1", "tag": "docker"})
        self.assertEqual(status, 201)
        item_id = created["id"]

        status, listing = self._req("GET", "/items")
        self.assertEqual(status, 200)
        self.assertEqual(len(listing["items"]), 1)

        status, deleted = self._req("DELETE", f"/items/{item_id}")
        self.assertEqual(status, 200)
        self.assertEqual(deleted["deleted"], item_id)

        status, _missing = self._req("DELETE", f"/items/{item_id}")
        self.assertEqual(status, 404)


if __name__ == "__main__":
    unittest.main()
