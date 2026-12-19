import type { Product } from "../types/Product";
import "./ProductCard.css";
import { useAppDispatch } from "../app/hooks";
import { Link } from "react-router-dom";
import { toggleLike } from "../features/products/productsSlice";
import { deleteProduct } from "../features/products/productsSlice";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  const handleLike = () => {
    dispatch(toggleLike(product.id));
  };

  const handleDelete = () => {
    dispatch(deleteProduct(product.id));
  };

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} width="150" />

      <h2>
        <Link to={`/products/${product.id}`} className="product-title-link">
          {product.title}
        </Link>
      </h2>

      <p className="description">{product.description}</p>

      <p className="price">${product.price}</p>

      <p>Рейтинг: {product.rating}</p>

      <div className="card-actions">
        <button
          type="button"
          className={`like-button ${product.isLiked ? "liked" : ""}`}
          onClick={handleLike}
          aria-label={
            product.isLiked ? "Убрать из избранного" : "Добавить в избранное"
          }
        >
          {product.isLiked ? "❤️" : "🤍"}
        </button>

        <button type="button" className="delete-button" onClick={handleDelete}>
          Удалить
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
