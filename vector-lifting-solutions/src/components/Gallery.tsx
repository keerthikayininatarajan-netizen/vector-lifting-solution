function Gallery() {
    return (
        <section className="gallery" id="gallery">

            <div className="section-title">
                <h4>Our Projects</h4>
                <h2>Project Gallery</h2>

                <p>
                    Explore some of our industrial lifting and material handling projects.
                </p>
            </div>

            <div className="gallery-container">

                <div className="gallery-card">
                    <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600"
                        alt="Project 1"
                    />
                </div>

                <div className="gallery-card">
                    <img
                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600"
                        alt="Project 2"
                    />
                </div>

                <div className="gallery-card">
                    <img
                        src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=600"
                        alt="Project 3"
                    />
                </div>

            </div>

        </section>
    )
}

export default Gallery