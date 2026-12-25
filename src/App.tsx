import { useState } from "react";
import type { Equipment } from "./types";
import { loadItems, saveItems } from "./data/store";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const availableCount = listAvailable(items).length;

  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  const updateItems = (next: Equipment[]) => {
    setItems(next);
    saveItems(next);
  };

  const handleAdd = (name: string): boolean => {
    try {
      const next = addItem(items, name);
      updateItems(next);
      setMessage("");
      return true;
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
      return false;
    }
  };

  const handleBorrow = (id: number) => {
    try {
      const next = borrowItem(items, id, USER_ID);
      updateItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  };

  const handleReturn = (id: number) => {
    try {
      const next = returnItem(items, id);
      updateItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  };

  const handleRemove = (id: number) => {
    try {
      const next = removeItem(items, id);
      updateItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  };

  return (
    <main>
      <h1>ระบบยืม–คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>
      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}
      {message && <p role="alert">{message}</p>}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
