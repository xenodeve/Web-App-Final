import React from 'react';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  showPrice = true, 
  currency = '฿', 
  discount = 0,
  theme = 'default' 
}) => {
  // Calculate final price with discount
  const finalPrice = discount > 0 
    ? product.price * (1 - discount / 100) 
    : product.price;

  // Format price with currency
  const formatPrice = (price) => {
    return `${currency}${price.toLocaleString('th-TH')}`;
  };

  // Handle add to cart click
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        ...product,
        finalPrice,
        discount
      });
    }
  };

  // Generate placeholder emoji based on product category
  const getProductEmoji = (productName) => {
    const name = productName.toLowerCase();
    if (name.includes('phone') || name.includes('iphone')) return '📱';
    if (name.includes('laptop') || name.includes('macbook')) return '💻';
    if (name.includes('airpods') || name.includes('headphone')) return '🎧';
    if (name.includes('watch')) return '⌚';
    if (name.includes('tablet') || name.includes('ipad')) return '📱';
    return '📦';
  };

  return (
    <div className={`product-card ${theme}`}>
      {/* Product Image/Icon */}
      <div className="product-image">
        {getProductEmoji(product.name)}
      </div>

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="discount-badge">
          -{discount}%
        </div>
      )}

      {/* Product Info */}
      <div className="product-name">
        {product.name}
      </div>

      <div className="product-description">
        {product.description}
      </div>

      {/* Price Section */}
      {showPrice && (
        <div className="product-price">
          {discount > 0 && (
            <span className="original-price">
              {formatPrice(product.price)}
            </span>
          )}
          <span style={{ 
            color: discount > 0 ? '#ff6b6b' : '#667eea',
            fontWeight: 'bold'
          }}>
            {formatPrice(finalPrice)}
          </span>
        </div>
      )}

      {/* Product Actions */}
      <div className="product-actions">
        <button 
          onClick={handleAddToCart}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          🛒 เพิ่มลงตะกร้า
        </button>
      </div>

      {/* Additional Product Details */}
      <div style={{
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        fontSize: '0.85rem',
        color: '#666'
      }}>
        <div>🆔 ID: {product.id}</div>
        {discount > 0 && (
          <div>💰 ประหยัด: {formatPrice(product.price - finalPrice)}</div>
        )}
        <div>🏷️ หมวด: {product.category || 'ทั่วไป'}</div>
      </div>
    </div>
  );
};

// Default Props (for demonstration)
ProductCard.defaultProps = {
  showPrice: true,
  currency: '฿',
  discount: 0,
  theme: 'default',
  product: {
    id: 0,
    name: 'Product Name',
    price: 0,
    description: 'Product Description',
    category: 'General'
  }
};

export default ProductCard;