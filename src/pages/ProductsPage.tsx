import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../features/products/productsSlice";
import "../App.css";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function ProductsPage() {
  const dispatch = useAppDispatch();
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const { products, isLoading, error, hasLoaded } = useAppSelector(
    (state) => state.products,
  );

  const filteredProducts = showFavoritesOnly
    ? products.filter((product) => product.isLiked)
    : products;

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(fetchProducts());
    }
  }, [dispatch, hasLoaded]);

  return (
    <div>
      <div className="products-header">
        <h1>Products App</h1>

        <Link to="/create-product" className="create-product-button">
          + Создать товар
        </Link>
      </div>

      <div className="filter-buttons">
        <button
          type="button"
          className={!showFavoritesOnly ? "active" : ""}
          onClick={() => setShowFavoritesOnly(false)}
        >
          Все товары
        </button>

        <button
          type="button"
          className={showFavoritesOnly ? "active" : ""}
          onClick={() => setShowFavoritesOnly(true)}
        >
          Избранное
        </button>
      </div>

      {isLoading && <p>Загрузка товаров...</p>}

      {error && <p>{error}</p>}

      {!isLoading && !error && (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
