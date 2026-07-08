import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";
import { mahasiswaList } from "@/Data/Dummy";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";

const Mahasiswa = () => {
  const navigate = useNavigate();
  
  // State sesuai instruksi
  const [mahasiswa, setMahasiswa] = useState([]); 
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const fetchMahasiswa = async () => {
    const dataWithStatus = mahasiswaList.map(m => ({ ...m, status: m.status ?? true }));
    setMahasiswa(dataWithStatus);
  };

  useEffect(() => {
    setTimeout(() => fetchMahasiswa(), 500); 
  }, []);

  // storeMahasiswa: tambah mahasiswa baru ke state mahasiswa
  const storeMahasiswa = (newData) => {
    setMahasiswa([...mahasiswa, newData]);
  };

  // updateMahasiswa: update mahasiswa dengan nim dari state mahasiswa
  const updateMahasiswa = (nim, newData) => {
    const updated = mahasiswa.map((mhs) =>
      mhs.nim === nim ? { ...mhs, ...newData } : mhs
    );
    setMahasiswa(updated);
  };

  // deleteMahasiswa: delete mahasiswa dengan nim dari state mahasiswa
  const handleDelete = (nim) => {
    confirmDelete(() => {
      deleteMahasiswa(nim);
      toastSuccess("Data berhasil dihapus");
    });
  };

  // openAddModal: set true pada state modal, set null pada state selected mahasiswa
  const openAddModal = () => {
    setModalOpen(true);
    setSelectedMahasiswa(null);
  };

  // openEditModal: set true pada state modal, set objek mahasiswa pada state selected mahasiswa
  const openEditModal = (mhs) => {
    setModalOpen(true);
    setSelectedMahasiswa(mhs);
  };


  // handleSubmit: kondisi ketika set selected mahasiswa terisi maka update, ketika tidak maka tambah baris baru
  const handleSubmit = (formData) => {
    if (selectedMahasiswa) {
      // Logic Update
      confirmUpdate(() => {
        updateMahasiswa(formData.nim, formData);
        setModalOpen(false); // Tutup modal dari dalam callback Swal
      });
      return false; // Jangan tutup modal langsung, tunggu konfirmasi Swal
    } else {
      // Logic Tambah
      const exists = mahasiswa.find((m) => m.nim === formData.nim);
      if (exists) {
        toastError("NIM sudah terdaftar!");
        return false;
      }
      storeMahasiswa(formData);
      toastSuccess("Data berhasil ditambahkan");
      return true; // Boleh langsung tutup modal
    }
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Daftar Mahasiswa</Heading>
          <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
        </div>
        
        {/* Memanggil komponen MahasiswaTable dengan passing props spesifik sesuai instruksi */}
        <MahasiswaTable 
          mahasiswa={mahasiswa} 
          openEditModal={openEditModal} 
          onDelete={handleDelete} 
          onDetail={(nim) => navigate(`/admin/mahasiswa/${nim}`)} 
        />
      </Card>

      {/* Memanggil komponen MahasiswaModal dengan passing props spesifik sesuai instruksi */}
      <MahasiswaModal 
        isModalOpen={isModalOpen} 
        onClose={() => setModalOpen(false)} 
        onSubmit={handleSubmit} 
        selectedMahasiswa={selectedMahasiswa} 
      />
    </>
  );
};

export default Mahasiswa;