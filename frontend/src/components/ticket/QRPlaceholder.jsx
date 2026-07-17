function QRPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center border-t border-dashed border-gray-300 py-10">
      <div className="w-40 h-40 bg-gray-200 flex items-center justify-center rounded-lg">
        QR CODE
      </div>

      <p className="text-gray-500 mt-4">Scan at the cinema entrance</p>
    </div>
  );
}

export default QRPlaceholder;
