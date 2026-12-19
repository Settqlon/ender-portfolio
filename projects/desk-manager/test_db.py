import unittest

from db import RecordStore


class RecordStoreTest(unittest.TestCase):
    def setUp(self) -> None:
        self.store = RecordStore(":memory:")

    def tearDown(self) -> None:
        self.store.close()

    def test_add_list_toggle_and_delete(self) -> None:
        rec = self.store.add("Configurar Docker Compose", "devops")
        self.assertEqual(rec.title, "Configurar Docker Compose")
        self.assertFalse(rec.done)

        items = self.store.list_all()
        self.assertEqual(len(items), 1)
        self.assertEqual(self.store.stats(), {"total": 1, "completed": 0, "pending": 1})

        self.assertTrue(self.store.toggle(rec.id))
        self.assertEqual(self.store.list_all(only_pending=True), [])
        self.assertEqual(self.store.stats(), {"total": 1, "completed": 1, "pending": 0})

        self.assertTrue(self.store.delete(rec.id))
        self.assertEqual(self.store.list_all(), [])

    def test_rejects_empty_title(self) -> None:
        with self.assertRaises(ValueError):
            self.store.add("   ", "general")


if __name__ == "__main__":
    unittest.main()
