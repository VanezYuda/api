import { z } from "zod";

export const productSchema = z.object({
  title: z
    .string()
    .min(3, "Nama produk minimal 3 karakter")
    .max(100, "Nama produk maksimal 100 karakter"),

  description: z
    .string()
    .max(500, "Deskripsi maksimal 500 karakter")
    .optional()
    .or(z.literal("")),

  price: z
    .number({ invalid_type_error: "Harga harus berupa angka" })
    .min(0, "Harga tidak boleh negatif"),

  stock: z
    .number({ invalid_type_error: "Stok harus berupa angka" })
    .min(0, "Stok tidak boleh negatif"),

  category: z.string().optional(),

  rating: z
    .number()
    .min(0, "Rating minimal 0")
    .max(5, "Rating maksimal 5")
    .optional()
    .or(z.literal("")),

  image: z
    .string()
    .url("URL gambar tidak valid")
    .optional()
    .or(z.literal("")),
});
