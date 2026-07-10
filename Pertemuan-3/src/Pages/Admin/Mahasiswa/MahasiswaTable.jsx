import React from "react";
import Button from "@/Pages/Admin/Components/Button";

const MahasiswaTable = ({ mahasiswa = [], isLoading, openEditModal, onDelete, onDetail, getTotalSks }) => {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-sm text-gray-700 border-collapse border border-gray-300">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="border border-gray-300 py-2 px-4 text-center">No</th>
            <th className="border border-gray-300 py-2 px-4 text-left">NIM</th>
            <th className="border border-gray-300 py-2 px-4 text-left">Nama</th>
            <th className="border border-gray-300 py-2 px-4 text-center">Max SKS</th>
            <th className="border border-gray-300 py-2 px-4 text-center">SKS Terpakai</th>
            <th className="border border-gray-300 py-2 px-4 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="6" className="border border-gray-300 py-4 px-4 text-center text-gray-500 font-semibold italic">Memuat data...</td>
            </tr>
          ) : mahasiswa && mahasiswa.length > 0 ? (
            mahasiswa.map((mhs, index) => {
              const totalSks = getTotalSks ? getTotalSks(mhs.id) : 0;               
              return (
                <tr key={mhs.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                  <td className="border border-gray-300 py-2 px-4 text-center">{index + 1}</td>
                  <td className="border border-gray-300 py-2 px-4">{mhs.nim}</td>
                  <td className="border border-gray-300 py-2 px-4">{mhs.nama}</td>
                  <td className="border border-gray-300 py-2 px-4 text-center">{mhs.max_sks || 0}</td>
                  <td className="border border-gray-300 py-2 px-4 text-center font-bold text-blue-600">{totalSks}</td>
                  <td className="border border-gray-300 py-2 px-4 text-center space-x-2">
                    <Button size="sm" onClick={() => onDetail(mhs.id)}>Detail</Button>
                    <Button size="sm" variant="warning" onClick={() => openEditModal(mhs)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => onDelete(mhs.id)}>Hapus</Button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr><td colSpan="6" className="border border-gray-300 py-4 px-4 text-center text-gray-500">Data tidak ditemukan</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MahasiswaTable;