import ProductCard from "./ProductCard";

function ProductHighlight() {
    return (
        <section className="bg-gray-200 py-8">
            <div className="container mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Product Card 1 */}
                    <ProductCard
                        imageSrc="https://picsum.photos/id/231/200/200"
                        altText="The Lorem Ipsum for photos."
                        title="The Lorem Ipsum for photos."
                        price="$99.99" />
                    {/* Product Card 2 */}
                    <ProductCard
                        imageSrc="https://picsum.photos/id/232/200/200"
                        altText="Wireless Bluetooth Earbuds"
                        title="Wireless Bluetooth Earbuds"
                        price="$79.99" />
                    {/* Product Card 3 */}
                    <ProductCard
                        imageSrc="https://picsum.photos/200/200"
                        altText="Stylish Cool Sunglasses in The World"
                        title="Stylish Cool Sunglasses in The World"
                        price="$79.99" />
                </div>
            </div>
        </section>
    );  
}

export default ProductHighlight;
