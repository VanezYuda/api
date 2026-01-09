import React from 'react';
import { FiEdit2, FiTrash2, FiEye, FiStar } from 'react-icons/fi';
import { MdCategory, MdInventory } from 'react-icons/md';

const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr className="border-b border-gray-200">
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                  <FiEye className="text-gray-500" />
                  <span>Produk</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                  <MdCategory className="text-gray-500" />
                  <span>Kategori</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                  <span className="text-gray-500">Rp</span>
                  <span>Harga</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                  <MdInventory className="text-gray-500" />
                  <span>Stok</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                  <FiStar className="text-gray-500" />
                  <span>Rating</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <span className="text-gray-700 font-semibold text-sm">Aksi</span>
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-100">
            {products.map((item) => (
              <tr 
                key={item.id} 
                className="hover:bg-blue-50/50 transition-colors duration-150"
              >
                {/* Produk */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {item.image ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='12' text-anchor='middle' dy='.3em' fill='%239ca3af'%3ENo Image%3C/text%3E%3C/svg%3E`;
                            }}
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center">
                          <span className="text-xs text-gray-400">No Image</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-gray-900 truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {item.description || 'Tidak ada deskripsi'}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Kategori */}
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {item.category || 'Uncategorized'}
                  </span>
                </td>

                {/* Harga */}
                <td className="py-4 px-6">
                  <div className="font-semibold text-gray-900">
                    Rp {item.price ? item.price.toLocaleString('id-ID') : '0'}
                  </div>
                </td>

                {/* Stok */}
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      item.stock > 20 ? 'bg-green-500' : 
                      item.stock > 0 ? 'bg-yellow-500' : 
                      'bg-red-500'
                    }`} />
                    <span className={`font-medium ${
                      item.stock > 20 ? 'text-green-700' : 
                      item.stock > 0 ? 'text-yellow-700' : 
                      'text-red-700'
                    }`}>
                      {item.stock > 0 ? item.stock : 'Habis'}
                    </span>
                  </div>
                </td>

                {/* Rating */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${
                            star <= Math.floor(item.rating || 0) 
                              ? 'text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {item.rating ? parseFloat(item.rating).toFixed(1) : '0.0'}
                    </span>
                  </div>
                </td>

                {/* Aksi */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
                      title="Edit produk"
                    >
                      <FiEdit2 className="text-sm" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 text-sm font-medium"
                      title="Hapus produk"
                    >
                      <FiTrash2 className="text-sm" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <div className="w-16 h-16 mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <MdCategory className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-medium text-gray-600">Belum ada produk</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Tambahkan produk pertama Anda
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      {products.length > 0 && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              Menampilkan <span className="font-semibold">{products.length}</span> produk
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>Stok aman: {products.filter(p => p.stock > 20).length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span>Stok terbatas: {products.filter(p => p.stock > 0 && p.stock <= 20).length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTable;