import { useStore } from "./Store";

const ProductList = () => {
    const { products, addToCart } = useStore();

    return (
        <div className="products">
            {products.map((product) => (
                <div key={product.id} className="card">
                    <img src={product.image} alt={product.title} />
                    <h3>{product.title}</h3>
                    <p>{product.price} ₾</p>

                    <button onClick={() => addToCart(product)}>დამატება კალათაში</button>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
