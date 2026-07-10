import React from "react";
import Button from "@/Pages/Admin/Components/Button";
import Select from "@/Pages/Admin/Components/Select"; 

export default function TableRencanaStudi({ kelas, mahasiswa, dosen, mataKuliah, selectedMhs, setSelectedMhs, selectedDsn, setSelectedDsn, handleAddMahasiswa, handleDeleteMahasiswa, handleChangeDosen, handleDeleteKelas }) {
  return (
    <div className="space-y-6">
      {kelas.map((kls) => {
        const matkul = mataKuliah.find(m => String(m.id) === String(kls.mata_kuliah_id));
        const dosenPengampu = dosen.find(d => String(d.id) === String(kls.dosen_id));
        const mhsInClass = (kls.mahasiswa_ids || []).map(id => mahasiswa.find(m => String(m.id) === String(id))).filter(Boolean);

        return (
          <div key={kls.id} className="border rounded shadow bg-white">
            <div className="flex flex-wrap justify-between items-center px-4 py-3 border-b bg-gray-50">
              <div>
                <h3 className="text-lg font-semibold">{matkul?.nama_mk || "-"}</h3>
                <p className="text-sm text-gray-600">Dosen: <strong>{dosenPengampu?.nama || "-"}</strong></p>
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <Select value={selectedDsn[kls.id] || ""} onChange={(e) => setSelectedDsn({ ...selectedDsn, [kls.id]: e.target.value })} size="sm" className="w-48">
                  <option value="">-- Ganti Dosen --</option>
                  {dosen.map((d) => (
                    <option key={d.id} value={d.id}>{d.nama}</option>
                  ))}
                </Select>
                <Button size="sm" onClick={() => handleChangeDosen(kls)}>Simpan</Button>
                {mhsInClass.length === 0 && (
                  <Button size="sm" variant="danger" onClick={() => handleDeleteKelas(kls.id)}>Hapus Kelas</Button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="py-2 px-4 text-left border">No</th>
                    <th className="py-2 px-4 text-left border">Nama</th>
                    <th className="py-2 px-4 text-left border">NIM</th>
                    <th className="py-2 px-4 text-center border">Total SKS</th>
                    <th className="py-2 px-4 text-center border">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {mhsInClass.length > 0 ? (
                    mhsInClass.map((m, i) => {
                      const totalSks = kelas
                        .filter(k => (k.mahasiswa_ids || []).includes(m.id))
                        .map(k => mataKuliah.find(mk => String(mk.id) === String(k.mata_kuliah_id))?.sks || 0)
                        .reduce((a, b) => Number(a) + Number(b), 0);
                      return (
                        <tr key={m.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                          <td className="py-2 px-4 border">{i + 1}</td>
                          <td className="py-2 px-4 border">{m.nama}</td>
                          <td className="py-2 px-4 border">{m.nim}</td>
                          <td className="py-2 px-4 text-center border font-bold text-blue-600">{totalSks}</td>
                          <td className="py-2 px-4 text-center border">
                            <Button size="sm" variant="danger" onClick={() => handleDeleteMahasiswa(kls, m.id)}>Hapus</Button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr><td colSpan="5" className="py-3 px-4 text-center italic text-gray-500 border">Belum ada mahasiswa.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-t bg-gray-50">
              <Select value={selectedMhs[kls.id] || ""} onChange={(e) => setSelectedMhs({ ...selectedMhs, [kls.id]: e.target.value })} size="sm" className="w-56">
                <option value="">-- Pilih Mahasiswa --</option>
                {mahasiswa.map((m) => (
                  <option key={m.id} value={m.id}>{m.nama} ({m.nim})</option>
                ))}
              </Select>
              <Button size="sm" onClick={() => handleAddMahasiswa(kls, selectedMhs[kls.id])}>Tambah Mahasiswa</Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}