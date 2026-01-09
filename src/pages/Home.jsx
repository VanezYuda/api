import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
      <div className="text-center space-y-8 px-6 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Product Management System
          </h1>
          <div className="h-1 w-24 bg-gray-800 mx-auto"></div>
        </div>

        {/* Deskripsi */}
        <div className="max-w-2xl mx-auto">
          <p className="text-xl leading-relaxed text-gray-700 mb-6">
            Sistem manajemen produk berbasis React dengan integrasi REST API.
            Kelola data produk secara efisien dengan operasi CRUD yang lengkap.
          </p>
        </div>

        {/* Tombol */}
        <div className="pt-8">
          <Link to="/products">
            <button className="bg-gray-800 text-white px-10 py-3 rounded-md text-lg font-medium hover:bg-gray-900 transition-colors duration-200 shadow-md">
              Akses Sistem Produk
            </button>
          </Link>
          
          {/* Note */}
          <div className="mt-6 text-gray-600">
            <p className="text-sm">
              Sistem terhubung dengan REST API lokal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;