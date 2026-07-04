function Products() {
    return (
        <section className="products" id="products">

            <div className="section-title">
                <h4>Our Products</h4>
                <h2>Industrial Lifting Solutions</h2>
            </div>

            <div className="products-container">

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600"
                        alt="EOT Crane"
                    />
                    <div className="product-content">
                        <h3>EOT Crane</h3>
                        <p>Heavy-duty industrial overhead cranes.</p>
                        <button>View Details</button>
                    </div>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=600"
                        alt="Wire Rope Hoist"
                    />
                    <div className="product-content">
                        <h3>Wire Rope Hoist</h3>
                        <p>Reliable and efficient lifting solutions.</p>
                        <button>View Details</button>
                    </div>
                </div>

                <div className="product-card">
                    <img
                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600"
                        alt="Electric Winch"
                    />
                    <div className="product-content">
                        <h3>Electric Winch</h3>
                        <p>Powerful material handling systems.</p>
                        <button>View Details</button>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default Products;