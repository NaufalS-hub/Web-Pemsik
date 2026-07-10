import React, { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

const MatakuliahModal = ({ isModalOpen, onClose, onSubmit, selectedMatakuliah }) => {
  const [form, setForm] = useState({ kode: "", nama_mk: "", sks: "" });

  useEffect(() => {
    if (selectedMatakuliah) {
      setForm(selectedMatakuliah);
    } else {
      setForm({ kode: "", nama_mk: "", sks: "" });
    }
  }, [selectedMatakuliah, isModalOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    if (!form.kode || !form.nama_mk || !form.sks) {
      toastError("Semua kolom wajib diisi");
      return;
    }
    const isSuccess = onSubmit(form);
    if (isSuccess) onClose(); 
  };

  if (!isModalOpen) return null;
  const isEdit = !!selectedMatakuliah;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">{isEdit ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">&times;</button>
        </div>
        <form onSubmit={handleLocalSubmit} className="p-4 space-y-4">
          <div>
            <Label htmlFor="kode">Kode MK</Label>
            <Input type="text" name="kode" value={form.kode} onChange={handleChange} readOnly={isEdit} required />
          </div>
          <div>
            <Label htmlFor="nama_mk">Nama Mata Kuliah</Label>
            <Input type="text" name="nama_mk" value={form.nama_mk} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="sks">SKS</Label>
            <Input type="number" name="sks" value={form.sks} onChange={handleChange} required />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" onClick={onClose}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MatakuliahModal;