const ProductToolbar = ({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) => {
  return (
    <div className="grid md:grid-cols-4 gap-3 mb-4 text-sm">

      <input
        className="border p-2 rounded"
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Semua Kategori</option>
        <option value="Aksesoris">Aksesoris</option>
        <option value="Elektronik">Elektronik</option>
        <option value="Gaming">Gaming</option>
      </select>

      <select
        className="border p-2 rounded"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Urutkan</option>
        <option value="price-asc">Harga Termurah</option>
        <option value="price-desc">Harga Termahal</option>
        <option value="name-asc">Nama A–Z</option>
      </select>

    </div>
  );
};

export default ProductToolbar;
