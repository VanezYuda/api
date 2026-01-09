import React, { useState } from "react";
import {
  FiPackage,
  FiDollarSign,
  FiBox,
  FiTag,
  FiStar,
  FiImage,
  FiInfo,
  FiPercent,
  FiTrendingUp,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { productSchema } from "../schemas/productSchema";

const ProductForm = ({ onSubmit, formData, setFormData, isEdit }) => {
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState(false);

  const categories = [
    { value: "Aksesoris", label: " Aksesoris" },
    { value: "Elektronik", label: " Elektronik" },
    { value: "Gaming", label: "Gaming" },
    { value: "Fashion", label: "Fashion" },
    { value: "Kecantikan", label: "Kecantikan" },
    { value: "Olahraga", label: "Olahraga" },
    { value: "Rumah Tangga", label: "Rumah Tangga" },
  ];

  const validateForm = () => {
  try {
    productSchema.parse({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: formData.rating ? Number(formData.rating) : undefined,
    });

    setErrors({});
    return true;
  } catch (err) {
    const fieldErrors = {};
    err.errors.forEach((e) => {
      fieldErrors[e.path[0]] = e.message;
    });

    setErrors(fieldErrors);
    return false;
  }
};

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(e);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const clearImage = () => {
    setFormData({ ...formData, image: "" });
    setImageError(false);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-l-4 border-blue-500 pl-4">
        <h5 className="text-1xl text-gray-500">
          {isEdit ? "Edit Produk" : "# Lengkapi informasi produk Anda"}
        </h5>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nama Produk */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FiPackage className="inline mr-2 text-blue-500" />
            Nama Produk *
          </label>
          <div
            className={`flex items-center border rounded-lg px-4 transition-all duration-200 ${
              errors.title
                ? "border-red-400 bg-red-50 ring-1 ring-red-200"
                : "border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
            }`}
          >
            <input
              className="flex-1 py-3 outline-none bg-transparent placeholder-gray-400"
              placeholder="Masukkan nama produk..."
              value={formData.title}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: "" });
              }}
              maxLength={100}
            />
            <span className="text-xs text-gray-400">
              {formData.title?.length || 0}/100
            </span>
          </div>
          {errors.title && (
            <div className="mt-1 flex items-center text-sm text-red-600">
              <FiInfo className="mr-1" />
              {errors.title}
            </div>
          )}
        </div>

        {/* Deskripsi */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FiInfo className="inline mr-2 text-blue-500" />
            Deskripsi Produk
          </label>
          <textarea
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-200 resize-none placeholder-gray-400"
            placeholder="Jelaskan keunggulan, spesifikasi, dan detail produk..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            maxLength={500}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">
              Tips: Gunakan deskripsi yang menarik dan informatif
            </span>
            <span className="text-xs text-gray-400">
              {formData.description?.length || 0}/500
            </span>
          </div>
        </div>

        {/* Harga & Stok */}
        <div className="grid md:grid-cols-0 gap-4">
          {/* Harga */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FiDollarSign className="inline mr-2 text-green-500" />
              Harga
            </label>
            <div
              className={`flex items-center border rounded-lg px-4 transition-all duration-200 ${
                errors.price
                  ? "border-red-400 bg-red-50 ring-1 ring-red-200"
                  : "border-gray-300 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100"
              }`}
            >
              <span className="text-gray-500 mr-2">Rp</span>
              <input
                type="number"
                min="0"
                step="1000"
                className="flex-1 py-3 outline-none bg-transparent placeholder-gray-400"
                placeholder="0"
                value={formData.price}
                onChange={(e) => {
                  const value = Math.max(0, Number(e.target.value));
                  setFormData({ ...formData, price: value });
                  if (errors.price) setErrors({ ...errors, price: "" });
                }}
              />
            </div>
            {formData.price > 0 && (
              <div className="mt-2 text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded">
                {formatCurrency(formData.price)}
              </div>
            )}
            {errors.price && (
              <div className="mt-1 flex items-center text-sm text-red-600">
                <FiInfo className="mr-1" />
                {errors.price}
              </div>
            )}
          </div>

          {/* Stok */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FiBox className="inline mr-2 text-purple-500" />
              Stok
            </label>
            <div
              className={`flex items-center border rounded-lg px-4 transition-all duration-200 ${
                errors.stock
                  ? "border-red-400 bg-red-50 ring-1 ring-red-200"
                  : "border-gray-300 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100"
              }`}
            >
              <input
                type="number"
                min="0"
                className="flex-1 py-3 outline-none bg-transparent placeholder-gray-400"
                placeholder="Jumlah stok tersedia"
                value={formData.stock}
                onChange={(e) => {
                  const value = Math.max(0, Number(e.target.value));
                  setFormData({ ...formData, stock: value });
                  if (errors.stock) setErrors({ ...errors, stock: "" });
                }}
              />
            </div>
            {formData.stock > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <div
                  className={`text-sm font-medium px-3 py-1.5 rounded ${
                    formData.stock > 50
                      ? "text-green-700 bg-green-50"
                      : formData.stock > 10
                      ? "text-yellow-700 bg-yellow-50"
                      : "text-red-700 bg-red-50"
                  }`}
                >
                  {formData.stock} unit tersedia
                </div>
                {formData.stock < 10 && (
                  <span className="text-xs text-red-600"> Stok menipis</span>
                )}
              </div>
            )}
            {errors.stock && (
              <div className="mt-1 flex items-center text-sm text-red-600">
                <FiInfo className="mr-1" />
                {errors.stock}
              </div>
            )}
          </div>
        </div>

        {/* Kategori & Rating */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Kategori */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FiTag className="inline mr-2 text-indigo-500" />
              Kategori
            </label>
            <div className="relative">
              <div className="flex items-center border border-gray-300 rounded-lg px-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all duration-200">
                <select
                  className="flex-1 py-3 outline-none bg-transparent appearance-none text-gray-700"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="">Pilih kategori...</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                <FiTrendingUp className="text-gray-400 ml-2" />
              </div>
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FiStar className="inline mr-2 text-yellow-500" />
              Rating
            </label>
            <div
              className={`flex items-center border rounded-lg px-4 transition-all duration-200 ${
                errors.rating
                  ? "border-red-400 bg-red-50 ring-1 ring-red-200"
                  : "border-gray-300 focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100"
              }`}
            >
              <input
                type="number"
                step="0.1"
                max="5"
                min="0"
                className="flex-1 py-3 outline-none bg-transparent placeholder-gray-400"
                placeholder="0.0 - 5.0"
                value={formData.rating}
                onChange={(e) => {
                  let value = parseFloat(e.target.value);
                  if (value > 5) value = 5;
                  if (value < 0) value = 0;
                  setFormData({ ...formData, rating: value || "" });
                  if (errors.rating) setErrors({ ...errors, rating: "" });
                }}
              />
              {formData.rating && (
                <div className="flex items-center ml-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(formData.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : i < formData.rating
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            {errors.rating && (
              <div className="mt-1 flex items-center text-sm text-red-600">
                <FiInfo className="mr-1" />
                {errors.rating}
              </div>
            )}
          </div>
        </div>

        {/* Gambar */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FiImage className="inline mr-2 text-pink-500" />
            URL Gambar Produk
          </label>
          <div className="flex items-center border border-gray-300 rounded-lg px-4 focus-within:border-pink-500 focus-within:ring-2 focus-within:ring-pink-100 transition-all duration-200">
            <input
              className="flex-1 py-3 outline-none bg-transparent placeholder-gray-400"
              value={formData.image}
              placeholder="https://..."
              onChange={(e) => {
                setFormData({ ...formData, image: e.target.value });
                setImageError(false);
              }}
            />
            {formData.image && (
              <button
                type="button"
                onClick={clearImage}
                className="ml-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FiX className="text-gray-400 hover:text-red-500" />
              </button>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Masukkan URL gambar produk yang valid (JPG, PNG, WebP)
          </p>
        </div>

        {/* Preview Gambar */}
        {formData.image && !imageError && (
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-white shadow-sm">
            <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b">
              <span className="text-sm font-medium text-gray-700">
                Preview Gambar
              </span>
              <button
                type="button"
                onClick={clearImage}
                className="text-xs text-gray-500 hover:text-red-500 transition-colors"
              >
                Hapus
              </button>
            </div>
            <div className="p-4">
              <img
                src={formData.image}
                alt="Preview produk"
                className="w-full h-48 object-contain rounded-lg bg-white shadow-inner"
                onError={handleImageError}
                loading="lazy"
              />
              {imageError && (
                <div className="mt-2 p-3 bg-red-50 border border-red-100 rounded-lg">
                  <p className="text-sm text-red-600 flex items-center">
                    <FiInfo className="mr-2" />
                    Gambar tidak dapat dimuat. Periksa URL Anda.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Button Aksi */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-center">
                <FiCheck className="mr-2" />
                {isEdit ? "Update Produk" : "Simpan Produk"}
              </div>
            </button>
          </div>
        </div>

        {/* Informasi Tambahan */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mt-6">
          <div className="flex items-start">
            <FiInfo className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-medium text-blue-700 mb-1">
                Tips mengisi formulir:
              </h4>
              <ul className="text-xs text-blue-600 space-y-1">
                <li>
                  • Gunakan nama produk yang deskriptif dan mudah ditemukan
                </li>
                <li>• Harga yang realistis akan meningkatkan penjualan</li>
                <li>
                  • Update stok secara berkala untuk menghindari kehabisan
                </li>
                <li>
                  • Gambar berkualitas tinggi meningkatkan daya tarik produk
                </li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
