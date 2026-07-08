const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                {children}
                <button onClick={onClose} className="mt-4 text-red-500">Tutup</button>
            </div>
        </div>
    );
};
export default Modal;