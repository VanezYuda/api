export const filterProducts = (
  products,
  search,
  category,
  status,
  sort
) => {
  let data = [...products];

  // SEARCH
  if (search) {
    data = data.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
    );
  }

  // FILTER CATEGORY
  if (category) {
    data = data.filter((item) => item.category === category);
  }

  // FILTER STATUS
  if (status) {
    data = data.filter((item) => item.status === status);
  }

  // SORT
  if (sort === "price-asc") {
    data.sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    data.sort((a, b) => b.price - a.price);
  }
  if (sort === "name-asc") {
    data.sort((a, b) => a.title.localeCompare(b.title));
  }

  return data;
};
