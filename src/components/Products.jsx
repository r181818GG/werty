import styles from './Products.module.css';

function Product({ product, onEdit, onDelete }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>{product.price} сом</p>
      <p>{product.description}</p>

      <button onClick={() => onEdit(product)}>Изменить</button>
      <button onClick={() => onDelete(product.id)}>Удалить</button>
    </div>
  );
}

export default Product;