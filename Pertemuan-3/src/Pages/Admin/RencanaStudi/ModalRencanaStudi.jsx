import React from "react";
import Button from "@/Pages/Admin/Components/Button";

const ModalRencanaStudi = ({ isOpen, onClose, onSubmit, onChange, form, dosen, mataKuliah }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Tambah Kelas Baru</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">&times;</button>
        </div>
        <form onSubmit={onSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mata Kuliah</label>
            <select name="mata_kuliah_id" value={form.mata_kuliah_id} onChange={onChange} className="w-full border px-2 py-2 rounded" required>
              <option value="">-- Pilih --</option>
              {mataKuliah.map((m) => (
                <option key={m.id} value={m.id}>{m.nama_mk}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dosen Pengampu</label>
            <select name="dosen_id" value={form.dosen_id} onChange={onChange} className="w-full border px-2 py-2 rounded" required>
              <option value="">-- Pilih --</option>
              {dosen.map((d) => (
                <option key={d.id} value={d.id}>{d.nama}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end space-x-2 mt-4">
            <Button type="button" onClick={onClose} variant="secondary">Batal</Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalRencanaStudi;