import React from "react";
import Button from "@/Pages/Admin/Components/Button";

const MatakuliahTable = ({ matakuliah = [], isLoading, openEditModal, onDelete, onDetail }) => {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-sm text-gray-700 border-collapse border border-gray-300">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="border border-gray-300 py-2 px-4 text-center">No</th>
            <th className="border border-gray-300 py-2 px-4 text-left">Kode MK</th>
            <th className="border border-gray-300 py-2 px-4 text-left">Nama Mata Kuliah</th>
            <th className="border border-gray-300 py-2 px-4 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="4" className="border border-gray-300 py-4 px-4 text-center text-gray-500 font-semibold italic">Memuat data...</td>
            </tr>
          ) : matakuliah && matakuliah.length > 0 ? (
            matakuliah.map((mk, index) => (
              <tr key={mk.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                <td className="border border-gray-300 py-2 px-4 text-center">{index + 1}</td>
                <td className="border border-gray-300 py-2 px-4">{mk.kode}</td>
                <td className="border border-gray-300 py-2 px-4">{mk.nama_mk}</td>
                <td className="border border-gray-300 py-2 px-4 text-center space-x-2">
                  <Button size="sm" onClick={() => onDetail(mk.id)}>Detail</Button>
                  <Button size="sm" variant="warning" onClick={() => openEditModal(mk)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => onDelete(mk.id)}>Hapus</Button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4" className="border border-gray-300 py-4 px-4 text-center text-gray-500">Data tidak ditemukan</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MatakuliahTable;