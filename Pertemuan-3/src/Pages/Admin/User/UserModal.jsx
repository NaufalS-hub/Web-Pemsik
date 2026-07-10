import React, { useState, useEffect } from "react";
import Button from "@/Pages/Admin/Components/Button";
import Label from "@/Pages/Admin/Components/Label";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

const UserModal = ({ isModalOpen, onClose, onSubmit, selectedUser }) => {
  const [form, setForm] = useState(null);

  const availablePermissions = [
    "dashboard.page",
    "mahasiswa.page",
    "dosen.page",
    "matakuliah.page",
    "user.page"
  ];

  useEffect(() => {
    if (selectedUser) {
      setForm(selectedUser);
    }
  }, [selectedUser, isModalOpen]);

  const handleRoleChange = (e) => {
    setForm({ ...form, role: e.target.value });
  };

  const handlePermissionChange = (perm) => {
    const currentPerms = form.permission || [];
    if (currentPerms.includes(perm)) {
      setForm({ ...form, permission: currentPerms.filter((p) => p !== perm) });
    } else {
      setForm({ ...form, permission: [...currentPerms, perm] });
    }
  };

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    if (!form.role) {
      toastError("Role tidak boleh kosong");
      return;
    }
    onSubmit(form);
  };

  if (!isModalOpen || !form) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Ubah Role & Permission</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">&times;</button>
        </div>

        <form onSubmit={handleLocalSubmit} className="space-y-4">
          <div>
            <Label>Nama User</Label>
            <input type="text" value={form.name} disabled className="w-full border p-2 rounded bg-gray-100" />
          </div>

          <div>
            <Label>Role</Label>
            <select value={form.role} onChange={handleRoleChange} className="w-full border p-2 rounded">
              <option value="admin">Admin</option>
              <option value="mahasiswa">Mahasiswa</option>
            </select>
          </div>

          <div>
            <Label>Permissions</Label>
            <div className="space-y-2 mt-2 bg-gray-50 p-3 rounded border">
              {availablePermissions.map((perm) => (
                <label key={perm} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={form.permission?.includes(perm) || false}
                    onChange={() => handlePermissionChange(perm)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{perm}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <Button type="button" onClick={onClose} variant="secondary">Batal</Button>
            <Button type="submit">Simpan Perubahan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;