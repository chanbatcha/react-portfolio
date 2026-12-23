const Card = ({ name, price, description, image }) => {
    return (
        <div className="card">
            <div className="product-img">
                <img src={image} alt={name} />
            </div>
            <div className="product-details">
                <div className="product-heading">
                    <h3>{name}</h3>
                    <span>{price}</span>
                </div>
                <p>{description}</p>
                <div className="buy-section">
                    <button>Buy</button>
                </div>
            </div>
        </div>
    );
};

export default Card;
