import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/productApi";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import Pagination from "../components/Pagination";
import Modal from "../components/Modal";
import { filterProducts } from "../utils/productHelper";
import { 
  FiPlus, 
  FiPackage, 
  FiTrendingUp, 
  FiGrid, 
  FiSearch, 
  FiFilter,
  FiRefreshCw,
  FiAlertCircle,
  FiCheckCircle,
  FiShoppingCart
} from "react-icons/fi";
import { MdInventory, MdLocalOffer, MdOutlineCategory } from "react-icons/md";
import { TbSortAscending, TbSortDescending } from "react-icons/tb";
import { BiCategoryAlt } from "react-icons/bi";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    rating: "",
    image: "",
  });

  const [editId, setEditId] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    lowStock: 0,
    outOfStock: 0,
    totalValue: 0,
  });

  // SEARCH FILTER SORT
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
      
      // Calculate improved stats
      const lowStockCount = data.filter(p => p.stock <= 5 && p.stock > 0).length;
      const outOfStockCount = data.filter(p => p.stock === 0).length;
      const totalValue = data.reduce((sum, p) => sum + (p.price * p.stock), 0);
      
      setStats({
        total: data.length,
        lowStock: lowStockCount,
        outOfStock: outOfStockCount,
        totalValue: totalValue,
      });
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (editId) {
        await updateProduct(editId, formData);
      } else {
        await addProduct(formData);
      }
      
      setOpenModal(false);
      setEditId(null);
      await loadData();
    } catch (error) {
      console.error("Error saving product:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = filterProducts(
    products,
    search,
    category,
    sort
  );

  const totalPages = Math.ceil(
    filteredProducts.length / itemsPerPage
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Categories for filtering - SAMA
  const categories = [
    "Semua",
    "Aksesoris",
    "Elektronik", 
    "Gaming",
    "Fashion",
    "Buku",
  ];

  // Sort options - DITAMBAH
  const sortOptions = [
    { value: "", label: "Terbaru", icon: <FiTrendingUp className="inline mr-2" /> },
    { value: "price_asc", label: "Harga: Rendah ke Tinggi", icon: <TbSortAscending className="inline mr-2" /> },
    { value: "price_desc", label: "Harga: Tinggi ke Rendah", icon: <TbSortDescending className="inline mr-2" /> },
    { value: "stock_desc", label: "Stok: Banyak ke Sedikit", icon: <MdInventory className="inline mr-2" /> },
    { value: "rating_desc", label: "Rating: Tinggi ke Rendah", icon: <FiCheckCircle className="inline mr-2" /> },
  ];

  // Category stats for visual indicator
  const categoryStats = categories.slice(1).map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/30">
                  <FiPackage className="text-white text-2xl" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Manajemen Produk
                  </h1>
                  <p className="text-gray-600 mt-1 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Dashboard pengelolaan inventaris produk
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={loadData}
                className="
                  group inline-flex items-center gap-2
                  bg-white text-gray-700 font-medium px-4 py-3 rounded-xl
                  hover:bg-gray-50 border border-gray-200 hover:border-gray-300
                  active:scale-95 transition-all duration-200
                  shadow-sm hover:shadow
                "
                title="Refresh data"
              >
                <FiRefreshCw className="text-gray-500 group-hover:rotate-180 transition-transform duration-500" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              
              <button
                className="
                  group inline-flex items-center gap-3
                  bg-gradient-to-r from-emerald-500 to-green-600
                  text-white font-semibold px-5 py-3 rounded-xl
                  hover:from-emerald-600 hover:to-green-700
                  active:scale-95 transition-all duration-200
                  shadow-lg hover:shadow-xl shadow-emerald-500/30
                "
                onClick={() => {
                  setFormData({
                    title: "",
                    description: "",
                    price: "",
                    stock: "",
                    category: "",
                    rating: "",
                    image: "",
                  });
                  setEditId(null);
                  setOpenModal(true);
                }}
              >
                <div className="p-1 bg-white/20 rounded-lg">
                  <FiPlus className="text-lg" />
                </div>
                <div>
                  <span className="hidden sm:inline">Tambah Produk</span>
                  <span className="sm:hidden">Tambah</span>
                </div>
              </button>
            </div>
          </div>

          {/* Enhanced Stats Cards with Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {/* Total Produk - DIPERBAIKI */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Total Produk</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <FiGrid className="text-2xl text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>Kapasitas Inventori</span>
                  <span className="font-medium">{Math.min(stats.total, 100)}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((stats.total / 100) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Stok Rendah - DIPERBAIKI */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Stok Rendah</p>
                  <p className="text-3xl font-bold text-amber-600">{stats.lowStock}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
                  <MdInventory className="text-2xl text-amber-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiAlertCircle className="text-amber-500" />
                  <span className="text-sm font-medium text-amber-600">
                    {stats.lowStock > 0 ? 'Perlu restock!' : 'Stok aman'}
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((stats.lowStock / stats.total) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Stok Habis - DIPERBAIKI */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Stok Habis</p>
                  <p className="text-3xl font-bold text-rose-600">{stats.outOfStock}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-rose-50 to-rose-100 rounded-xl">
                  <MdLocalOffer className="text-2xl text-rose-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-1">
                  <FiAlertCircle className="text-rose-500" />
                  <span className="text-sm font-medium text-rose-600">
                    {stats.outOfStock > 0 ? 'Segera isi ulang!' : 'Semua tersedia'}
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((stats.outOfStock / stats.total) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Search & Filter Bar */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-4">
              <div className="flex-1">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari produk berdasarkan nama, deskripsi, atau kategori..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
                      w-full pl-12 pr-4 py-3.5 
                      bg-gray-50 border border-gray-200 
                      rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                      outline-none transition-all duration-300
                      hover:border-gray-300
                      placeholder:text-gray-400
                    "
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {/* Category Filter - DIPERBAIKI */}
                <div className="relative flex-1 min-w-[180px]">
                  <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="
                      w-full pl-10 pr-8 py-3.5 
                      bg-gray-50 border border-gray-200 
                      rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 
                      outline-none transition-all duration-300
                      hover:border-gray-300
                      appearance-none cursor-pointer
                    "
                  >
                    <option value="">Semua Kategori</option>
                    {categories.slice(1).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                {/* Sort Filter - DIPERBAIKI */}
                <div className="relative flex-1 min-w-[180px]">
                  <TbSortAscending className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="
                      w-full pl-10 pr-8 py-3.5 
                      bg-gray-50 border border-gray-200 
                      rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                      outline-none transition-all duration-300
                      hover:border-gray-300
                      appearance-none cursor-pointer
                    "
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.icon}
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            {/* Enhanced Active Filters */}
            {(search || category || sort) && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center flex-wrap gap-3">
                  <span className="text-sm font-medium text-gray-700">Filter aktif:</span>
                  {search && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-lg text-sm border border-blue-200">
                      <FiSearch size={14} />
                      <span className="font-medium">"{search}"</span>
                      <button 
                        onClick={() => setSearch("")} 
                        className="ml-2 hover:text-blue-900 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  {category && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-50 to-green-100 text-green-700 rounded-lg text-sm border border-green-200">
                      <FiFilter size={14} />
                      <span className="font-medium">{category}</span>
                      <button 
                        onClick={() => setCategory("")} 
                        className="ml-2 hover:text-green-900 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  {sort && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 rounded-lg text-sm border border-purple-200">
                      <TbSortAscending size={14} />
                      <span className="font-medium">{sortOptions.find(s => s.value === sort)?.label}</span>
                      <button 
                        onClick={() => setSort("")} 
                        className="ml-2 hover:text-purple-900 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("");
                      setSort("");
                    }}
                    className="text-sm text-gray-600 hover:text-gray-900 font-medium ml-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Hapus semua filter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Main Content Area */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">

          {/* Enhanced Loading State */}
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 border-4 border-blue-500/20 rounded-full"></div>
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0"></div>
              </div>
              <p className="text-gray-700 font-medium mb-2">Memuat data produk...</p>
              <p className="text-sm text-gray-500">Mohon tunggu sebentar</p>
            </div>
          ) : (
            <>
              {/* Table - TETAP SAMA */}
              <div className="overflow-x-auto">
                <ProductTable
                  products={paginatedProducts}
                  onEdit={(item) => {
                    setFormData(item);
                    setEditId(item.id);
                    setOpenModal(true);
                  }}
                  onDelete={async (id) => {
                    if (window.confirm('Yakin ingin menghapus produk ini?')) {
                      setIsLoading(true);
                      try {
                        await deleteProduct(id);
                        await loadData();
                      } catch (error) {
                        console.error("Error deleting product:", error);
                      } finally {
                        setIsLoading(false);
                      }
                    }
                  }}
                />
              </div>
            </>
          )}

          {/* Enhanced Pagination & Summary */}
          {filteredProducts.length > 0 && (
            <div className="px-6 py-5 border-t border-gray-200 bg-gray-50">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produk ditemukan
                  {search && <span> untuk "<span className="font-medium">{search}</span>"</span>}
                  {category && <span> dalam kategori <span className="font-medium">{category}</span></span>}
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-sm text-gray-600 hidden md:block">
                    Halaman <span className="font-bold text-gray-900">{currentPage}</span> dari{" "}
                    <span className="font-bold text-gray-900">{totalPages}</span>
                  </div>
                  
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>

      {/* Modal - TETAP SAMA */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title={editId ? "Edit Produk" : "Tambah Produk"}
        size="lg"
      >
        <ProductForm
          onSubmit={handleSubmit}
          formData={formData}
          setFormData={setFormData}
          isEdit={!!editId}
        />
      </Modal>
    </div>
  );
};

export default ProductPage;