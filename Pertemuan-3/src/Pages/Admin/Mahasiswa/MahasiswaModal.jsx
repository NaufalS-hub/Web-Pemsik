import React, { useState, useEffect } from "react";
import Button from "@/Pages/Admin/Components/Button";

const MahasiswaModal = ({ isModalOpen, onClose, onSubmit, selectedMahasiswa }) => {
  const [formData, setFormData] = useState({ nim: "", nama: "", max_sks: 0 });

  useEffect(() => {
    if (selectedMahasiswa) {
      setFormData({
        id: selectedMahasiswa.id,
        nim: selectedMahasiswa.nim || "",
        nama: selectedMahasiswa.nama || "",
        max_sks: selectedMahasiswa.max_sks || 0
      });
    } else {
      setFormData({ nim: "", nama: "", max_sks: 0 });
    }
  }, [selectedMahasiswa, isModalOpen]);

  const handleChange = (e) => {
    const value = e.target.name === "max_sks" ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h2 className="text-lg font-semibold mb-4">{selectedMahasiswa ? "Edit Mahasiswa" : "Tambah Mahasiswa"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">NIM</label>
            <input type="text" name="nim" value={formData.nim} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nama</label>
            <input type="text" name="nama" value={formData.nama} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Max SKS</label>
            <input type="number" name="max_sks" value={formData.max_sks} onChange={handleChange} placeholder="Masukkan Max SKS" className="mt-1 w-full border px-3 py-2 rounded" required />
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

export default MahasiswaModal;