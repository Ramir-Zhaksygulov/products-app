import { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { addProduct } from "../features/products/productsSlice";
import type { SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import "./CreateProductPage.css";

function CreateProductPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  const dispatch = useAppDispatch();

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      description,
      price: Number(price),
      category,
      brand,
      thumbnail: thumbnail || "https://placehold.co/300x200",
      images: [thumbnail || "https://placehold.co/300x200"],
      rating: 0,
      stock: 0,
      isLiked: false,
    };

    dispatch(addProduct(newProduct));
    setTitle("");
    setDescription("");
    setPrice("");
    setCategory("");
    setBrand("");
    setThumbnail("");
  };

  return (
    <main className="create-product">
      <Link to="/products" className="back-link">
        ← Вернуться к товарам
      </Link>

      <h1>Создать товар</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Название товара
          <input
            type="text"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label>
          Описание
          <textarea
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <label>
          Цена
          <input
            type="number"
            required
            min="0.01"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>

        <label>
          Категория
          <input
            type="text"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />
        </label>

        <label>
          Бренд
          <input
            type="text"
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          />
        </label>

        <label>
          Ссылка на изображение
          <input
            type="url"
            value={thumbnail}
            onChange={(event) => setThumbnail(event.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </label>

        <button type="submit">Создать товар</button>
      </form>
    </main>
  );
}

export default CreateProductPage;
