import React, { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

const MahasiswaModal = ({ isModalOpen, onClose, onSubmit, selectedMahasiswa }) => {
  // state form: form, setForm di dalam Modal
  const [form, setForm] = useState({ nim: "", nama: "", status: true });

  // useEffect: ketika selectedMahasiswa ada maka setForm di isi dengan detail, ketika tidak maka setForm null semua
  useEffect(() => {
    if (selectedMahasiswa) {
      setForm(selectedMahasiswa);
    } else {
      setForm({ nim: "", nama: "", status: true });
    }
  }, [selectedMahasiswa, isModalOpen]);

  // handleChange: untuk form
  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  // handleSubmit lokal untuk trigger form validasi dan panggil onSubmit parent
  const handleLocalSubmit = (e) => {
    e.preventDefault();
    if (!form.nim || !form.nama) {
      toastError("NIM dan Nama wajib diisi");
      return;
    }

    // panggil onSubmit dengan parameter state form lalu panggil onClose
    const isSuccess = onSubmit(form);
    if (isSuccess) {
      onClose(); // Tutup modal hanya jika submit (tambah/edit) berhasil
    }
  };

  // tambahkan baris kondisi ketika isModalOpen false maka null
  if (!isModalOpen) return null;

  const isEdit = !!selectedMahasiswa;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">
            {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h2>
          <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>
        <form onSubmit={handleLocalSubmit} className="p-4 space-y-4">
          <div>
            <Label htmlFor="nim">NIM</Label>
            <Input
              type="text"
              name="nim"
              value={form.nim}
              onChange={handleChange}
              readOnly={isEdit} // NIM unique, tidak bisa diedit
              placeholder="Masukkan NIM"
              required
            />
          </div>
          <div>
            <Label htmlFor="nama">Nama</Label>
            <Input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan Nama"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <input 
              type="checkbox" 
              id="status" 
              name="status" 
              checked={form.status} 
              onChange={handleChange} 
              className="w-4 h-4 text-blue-600 rounded"
            />
            <Label htmlFor="status" className="mb-0">Status Aktif</Label>
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MahasiswaModal;