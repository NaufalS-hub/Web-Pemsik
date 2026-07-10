import React, { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

const DosenModal = ({ isModalOpen, onClose, onSubmit, selectedDosen }) => { 
  const [form, setForm] = useState({ nidn: "", nama: "", status: true });

  useEffect(() => {
    if (selectedDosen) { 
      setForm(selectedDosen); 
    } else {
      setForm({ nidn: "", nama: "", status: true });
    }
  }, [selectedDosen, isModalOpen]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    if (!form.nidn || !form.nama) {
      toastError("NIDN dan Nama wajib diisi");
      return;
    }
    const isSuccess = onSubmit(form);
    if (isSuccess) onClose(); 
  };

  if (!isModalOpen) return null;
  const isEdit = !!selectedDosen; 

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">{isEdit ? "Edit Dosen" : "Tambah Dosen"}</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">&times;</button>
        </div>
        <form onSubmit={handleLocalSubmit} className="p-4 space-y-4">
          <div>
            <Label htmlFor="nidn">NIDN</Label>
            <Input type="text" name="nidn" value={form.nidn} onChange={handleChange} readOnly={isEdit} required />
          </div>
          <div>
            <Label htmlFor="nama">Nama Dosen</Label>
            <Input type="text" name="nama" value={form.nama} onChange={handleChange} required />
          </div>
          <div className="flex items-center space-x-2">
            <input type="checkbox" id="status" name="status" checked={form.status} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded" />
            <Label htmlFor="status" className="mb-0">Status Aktif</Label>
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

export default DosenModal;