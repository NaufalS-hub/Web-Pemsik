import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllDosen, storeDosen, updateDosen, deleteDosen } from "@/Utils/Apis/DosenApi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";

export const useDosen = (query = {}) =>
  useQuery({
    queryKey: ["dosen", query],
    queryFn: () => getAllDosen(query),
    select: (res) => ({
      data: res?.data ?? [],
      total: parseInt(res.headers["x-total-count"] ?? "0", 10),
    }),
    keepPreviousData: true,
  });

export const useStoreDosen = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: storeDosen,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["dosen"] }); toastSuccess("Dosen berhasil ditambah!"); },
    onError: () => toastError("Gagal menambah dosen"),
  });
};

export const useUpdateDosen = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateDosen(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["dosen"] }); toastSuccess("Dosen diperbarui!"); },
    onError: () => toastError("Gagal update dosen"),
  });
};

export const useDeleteDosen = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDosen,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["dosen"] }); toastSuccess("Dosen dihapus!"); },
    onError: () => toastError("Gagal hapus dosen"),
  });
};