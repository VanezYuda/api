const Modal = ({ open, onClose, title, children, size = "md" }) => {
  if (!open) return null;

  // Size mapping
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
    full: "max-w-[95vw]",
  };

  const paddingClasses = {
    sm: "p-4",
    md: "p-5",
    lg: "p-6",
    xl: "p-6",
    "2xl": "p-6",
    "3xl": "p-7",
    "4xl": "p-7",
    full: "p-6",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        {/* Modal Content */}
        <div
          className={`
            relative w-full ${sizeClasses[size]} 
            bg-white rounded-xl shadow-2xl transform transition-all
            ${paddingClasses[size]}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            </div>
            <button
              onClick={onClose}
              className="
                text-gray-400 hover:text-gray-600 
                hover:bg-gray-100 rounded-full p-1.5 
                transition-colors duration-200
              "
              aria-label="Tutup modal"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
            {children}
          </div>

          {/* Optional gradient fade for scroll */}
          <div
            className="
            sticky bottom-0 left-0 right-0 h-6 
            bg-gradient-to-t from-white to-transparent 
            pointer-events-none mt-4 -mb-6
          "
          />
        </div>
      </div>
    </div>
  );
};

export default Modal;
