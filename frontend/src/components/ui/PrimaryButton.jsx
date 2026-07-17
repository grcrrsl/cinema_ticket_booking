function PrimaryButton({ text, onClick, variant = "primary" }) {
  const baseStyle =
    "px-6 py-3 rounded-lg font-semibold transition duration-300";

  const styles = {
    primary: "bg-red-600 hover:bg-red-700 text-white",

    secondary:
      "bg-transparent border border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${styles[variant]}`}>
      {text}
    </button>
  );
}

export default PrimaryButton;
