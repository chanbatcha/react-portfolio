import Card from "./Card";
import "./products.css";

const Products = () => {
    return (
        <div className="products">
            <Card
                name= "Samsung S25 Ultra"
                price= "1,29,000"
                description= "The Samsung Galaxy S25 Ultra is a flagship smartphone built with a titanium frame, a 6.9-inch 120Hz AMOLED display,it pairs a 200MP quad-camera system"
                image= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjtyDxCcuxdUGOJMXr0Fy_hmtNDk1Y-1NDMB3iT9Hh3Q&s=10"
            />
        </div>
    );
};

export default Products;
