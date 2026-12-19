import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../features/products/productsSlice";
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const { products, isLoading } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const product = products.find((product) => product.id === Number(id));

  if (isLoading) {
    return <p>Загрузка товара...</p>;
  }

  if (!product) {
    return <p>Товар не найден</p>;
  }

  return (
    <main className="product-details">
      <Link to="/products" className="back-link">
        ← Вернуться к товарам
      </Link>

      <div className="product-details-card">
        <div className="product-details-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="product-details-info">
          <h1>{product.title}</h1>

          <p className="details-description">{product.description}</p>

          <p className="details-price">${product.price}</p>

          <p>Категория: {product.category}</p>
          <p>Рейтинг: {product.rating}</p>
          <p>Бренд: {product.brand}</p>
          <p>Количество на складе: {product.stock}</p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailsPage;
