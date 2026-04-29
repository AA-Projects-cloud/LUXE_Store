const { useState, useEffect, useCallback } = React;

/* ======================================================
   DATA
====================================================== */
const CATEGORIES = [
  { id: 'all',       label: 'All Items',   emoji: '✦',  count: 24, color: '#c9a96e' },
  { id: 'fashion',   label: 'Fashion',     emoji: '👗',  count: 8,  color: '#ec4899' },
  { id: 'tech',      label: 'Tech',        emoji: '💻',  count: 6,  color: '#7c3aed' },
  { id: 'lifestyle', label: 'Lifestyle',   emoji: '✨',  count: 5,  color: '#14b8a6' },
  { id: 'beauty',    label: 'Beauty',      emoji: '💄',  count: 5,  color: '#f97316' },
];

const PRODUCTS = [
  {
    id: 1, name: 'Noir Silk Oversized Blazer', category: 'fashion', price: 289, originalPrice: 420,
    badge: 'new', rating: 4.8, reviews: 214,
    colors: ['#1a1a1a','#f5f5f5','#1e3a5f','#4a1942'],
    sizes: ['XS','S','M','L','XL'],
    desc: 'A luxuriously draped oversized blazer crafted from premium Mulberry silk-blend. Features an ultra-modern silhouette with hand-stitched lapels and anti-wrinkle technology.',
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)',
    emoji: '🧥',
  },
  {
    id: 2, name: 'TechVault Pro 16 Laptop', category: 'tech', price: 1899, originalPrice: 2299,
    badge: 'sale', rating: 4.9, reviews: 876,
    colors: ['#c0c0c0','#1a1a1a','#1e3a5f'],
    sizes: ['256GB','512GB','1TB'],
    desc: 'Next-gen performance laptop with M3 Ultra chip, XDR ProMotion display at 120Hz, and all-day battery life. The ultimate tool for creators and professionals.',
    bg: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    emoji: '💻',
  },
  {
    id: 3, name: 'Lumière Parfum Elixir', category: 'beauty', price: 178, originalPrice: null,
    badge: 'hot', rating: 4.7, reviews: 432,
    colors: ['#c8a882','#d4af37','#8b5cf6'],
    sizes: ['30ml','50ml','100ml'],
    desc: 'A sophisticated eau de parfum opening with bergamot and black pepper, evolving into a heart of oud and rose, settling on a warm base of amber and sandalwood.',
    bg: 'linear-gradient(135deg, #3a1a00 0%, #7a3a00 50%, #4a1010 100%)',
    emoji: '🌸',
  },
  {
    id: 4, name: 'Cloud Nine Wellness Pod', category: 'lifestyle', price: 349, originalPrice: 480,
    badge: 'ltd', rating: 4.6, reviews: 128,
    colors: ['#f5f5f5','#d4af37','#4a9eff'],
    sizes: ['Standard','Premium'],
    desc: 'An ambient aroma diffuser with 12-hour runtime, smart app control, Himalayan salt crystal chamber, and integrated chromotherapy LED system for ultimate relaxation.',
    bg: 'linear-gradient(135deg, #0f3460 0%, #16213e 50%, #0f3460 100%)',
    emoji: '🧘',
  },
  {
    id: 5, name: 'Phantom Titanium Watch', category: 'lifestyle', price: 1290, originalPrice: 1590,
    badge: 'new', rating: 4.9, reviews: 567,
    colors: ['#c0c0c0','#d4af37','#1a1a1a'],
    sizes: ['38mm','42mm','46mm'],
    desc: 'Swiss-movement timepiece with grade 5 titanium case, scratch-resistant sapphire crystal, 100m water resistance, and a power reserve of 72 hours.',
    bg: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
    emoji: '⌚',
  },
  {
    id: 6, name: 'Velvet Touch Cashmere Set', category: 'fashion', price: 398, originalPrice: 560,
    badge: 'sale', rating: 4.7, reviews: 193,
    colors: ['#c9a96e','#d4a5a5','#9ca3af','#1a1a2e'],
    sizes: ['XS','S','M','L'],
    desc: 'Grade-A Scottish cashmere two-piece set with brushed interior finish. Includes an oversized sweater and matching wide-leg trousers in seasonal tones.',
    bg: 'linear-gradient(135deg, #2d1b0e 0%, #4a2c1a 100%)',
    emoji: '🧶',
  },
  {
    id: 7, name: 'Aura Bone-Conduction Headphones', category: 'tech', price: 279, originalPrice: 349,
    badge: 'hot', rating: 4.5, reviews: 844,
    colors: ['#1a1a1a','#c0c0c0','#0d7a5f'],
    sizes: ['OS'],
    desc: 'Open-ear spatial audio experience using titanium bone conduction. Features IP68 waterproofing, 10hr playtime, and premium codec support for audiophile-grade sound.',
    bg: 'linear-gradient(135deg, #0a2a1a 0%, #0d4d33 100%)',
    emoji: '🎧',
  },
  {
    id: 8, name: 'Obsidian Leather Tote', category: 'fashion', price: 425, originalPrice: null,
    badge: 'new', rating: 4.8, reviews: 302,
    colors: ['#1a1a1a','#8b5a2b','#1e3a5f','#4a1942'],
    sizes: ['OS'],
    desc: 'Full-grain Italian leather tote with hand-burnished edges, 14-inch laptop compartment, brass hardware accents, and a suede-lined interior with 6 custom pockets.',
    bg: 'linear-gradient(135deg, #1a0a00 0%, #3a1a00 100%)',
    emoji: '👜',
  },
  {
    id: 9, name: 'Glow Lab Vitamin C Serum', category: 'beauty', price: 89, originalPrice: 120,
    badge: 'sale', rating: 4.6, reviews: 1247,
    colors: ['#f5e6c3','#fff7e8'],
    sizes: ['15ml','30ml','60ml'],
    desc: '22% pure Vitamin C stabilized with Ferulic Acid and Vitamin E. Clinically proven to reduce dark spots, improve texture, and boost collagen production in 4 weeks.',
    bg: 'linear-gradient(135deg, #4a2c00 0%, #7a5200 100%)',
    emoji: '🧴',
  },
  {
    id: 10, name: 'Zenith Smart Ring', category: 'tech', price: 349, originalPrice: 420,
    badge: 'new', rating: 4.7, reviews: 384,
    colors: ['#c0c0c0','#d4af37','#1a1a1a'],
    sizes: ['6','7','8','9','10','11'],
    desc: 'Ultra-lightweight titanium smart ring with 24/7 health tracking, 7-day battery, temperature sensor, blood oxygen monitoring, and sleep stage analysis.',
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    emoji: '💍',
  },
  {
    id: 11, name: 'Midnight Forest Reed Diffuser', category: 'lifestyle', price: 75, originalPrice: null,
    badge: null, rating: 4.5, reviews: 219,
    colors: ['#1a2e1a','#c9a96e','#1e1e2e'],
    sizes: ['100ml','200ml'],
    desc: 'A calming blend of cedarwood, vetiver, white musk, and dark fern crafted with 100% natural essential oils. 60-day fragrance release with no synthetic additives.',
    bg: 'linear-gradient(135deg, #0d1f0d 0%, #1a3a1a 100%)',
    emoji: '🌿',
  },
  {
    id: 12, name: 'Solar Flare Midi Dress', category: 'fashion', price: 198, originalPrice: 265,
    badge: 'hot', rating: 4.8, reviews: 411,
    colors: ['#f97316','#d4af37','#ec4899','#1a1a1a'],
    sizes: ['XS','S','M','L','XL','XXL'],
    desc: 'Flowy celestial-print midi dress in a breathable Tencel-Linen blend. Features adjustable straps, a smocked bodice, removable slip, and pockets.',
    bg: 'linear-gradient(135deg, #4a1a00 0%, #7a2a00 50%, #4a1a0a 100%)',
    emoji: '👗',
  },
];

const navLinks = ['Home', 'Shop', 'Collection', 'About', 'Contact'];

const PRODUCT_IMAGES = {
  1:  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop',
  2:  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=600&fit=crop',
  3:  'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=600&fit=crop',
  4:  'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=500&h=600&fit=crop',
  5:  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=600&fit=crop',
  6:  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop',
  7:  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop',
  8:  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
  9:  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=600&fit=crop',
  10: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop',
  11: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&h=600&fit=crop',
  12: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
};

const CAT_IMAGES = {
  fashion:   'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop',
  tech:      'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=400&fit=crop',
  lifestyle: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&h=400&fit=crop',
  beauty:    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop',
};

/* ======================================================
   UTILITIES
====================================================== */
function getDiscount(price, orig) {
  if (!orig) return null;
  return Math.round(((orig - price) / orig) * 100);
}

function formatPrice(p) { return '$' + p.toLocaleString(); }

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '★'.repeat(full);
  if (half) s += '✮';
  s += '☆'.repeat(5 - full - (half ? 1 : 0));
  return s;
}

/* ======================================================
   PRODUCT IMAGE COMPONENT
====================================================== */
function ProductImg({ src, alt, size = 'md' }) {
  return (
    <img
      src={src}
      alt={alt || 'Product'}
      loading="lazy"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
      onError={e => { e.target.style.display = 'none'; }}
    />
  );
}

/* ======================================================
   COLOR GRID COMPONENT
====================================================== */
function ColorSwatch({ colors, selected, onSelect }) {
  return (
    <div className="color-grid">
      {colors.map((c, i) => (
        <div
          key={i}
          className={`color-swatch${selected === i ? ' selected' : ''}`}
          style={{ background: c }}
          onClick={() => onSelect(i)}
          title={c}
        />
      ))}
    </div>
  );
}

/* ======================================================
   PRODUCT CARD
====================================================== */
function ProductCard({ product, onView, onAddToCart, wished, onToggleWish }) {
  const discount = getDiscount(product.price, product.originalPrice);

  return (
    <div className="product-card" onClick={() => onView(product)}>
      <div className="product-img-wrap">
        <div className="product-img" style={{ background: product.bg }}>
          <ProductImg src={PRODUCT_IMAGES[product.id]} alt={product.name} />
        </div>

        {product.badge && (
          <span className={`product-badge badge-${product.badge}`}>
            {product.badge === 'ltd' ? 'Limited' : product.badge.toUpperCase()}
          </span>
        )}

        <button
          className={`product-wish${wished ? ' wished' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleWish(product); }}
          aria-label="Wishlist"
        >
          {wished ? '❤️' : '🤍'}
        </button>

        <div className="product-actions">
          <button
            className="product-add-btn"
            onClick={e => { e.stopPropagation(); onAddToCart(product); }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <span className="stars">{generateStars(product.rating)}</span>
          <span className="rating-count">({product.reviews})</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.originalPrice && <span className="product-price-original">{formatPrice(product.originalPrice)}</span>}
          {discount && <span className="product-discount">-{discount}%</span>}
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   SIZE SELECTOR
====================================================== */
function SizeSelector({ sizes, selected, onSelect }) {
  return (
    <div className="size-grid">
      {sizes.map(s => (
        <button
          key={s}
          className={`size-btn${selected === s ? ' selected' : ''}`}
          onClick={() => onSelect(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

/* ======================================================
   PRODUCT MODAL
====================================================== */
function ProductModal({ product, onClose, onAddToCart, wished, onToggleWish }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const discount = getDiscount(product.price, product.originalPrice);

  const handleAdd = () => {
    onAddToCart(product, qty, size);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        {/* Image */}
        <div className="modal-img-wrap">
          <div className="modal-img" style={{ background: product.bg, minHeight:'400px' }}>
            <ProductImg src={PRODUCT_IMAGES[product.id]} alt={product.name} />
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Info */}
        <div className="modal-info">
          <p className="modal-category">{product.category}</p>
          <h2 className="modal-name">{product.name}</h2>

          <div className="modal-rating">
            <span className="modal-stars">{generateStars(product.rating)}</span>
            <span className="modal-review-count">{product.reviews} reviews</span>
          </div>

          <div className="modal-price-row">
            <span className="modal-price">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="modal-price-orig">{formatPrice(product.originalPrice)}</span>}
            {discount && <span className="modal-discount">-{discount}%</span>}
          </div>

          <p className="modal-desc">{product.desc}</p>

          {/* Size */}
          <p className="modal-label">Size</p>
          <SizeSelector sizes={product.sizes} selected={size} onSelect={setSize} />

          {/* Color */}
          <p className="modal-label">Color</p>
          <ColorSwatch colors={product.colors} selected={color} onSelect={setColor} />

          {/* Qty */}
          <p className="modal-label">Quantity</p>
          <div className="qty-row">
            <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button className="btn-add-cart" onClick={handleAdd}>
              Add to Cart — {formatPrice(product.price * qty)}
            </button>
            <button
              className="btn-wishlist-modal"
              onClick={() => onToggleWish(product)}
            >
              {wished ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   CART ITEM
====================================================== */
function CartItemRow({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <div style={{ width:'100%', height:'100%', background: item.bg, overflow:'hidden', borderRadius:'10px' }}>
          <ProductImg src={PRODUCT_IMAGES[item.id]} alt={item.name} size="xs" />
        </div>
      </div>
      <div className="cart-item-info">
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-variant">{item.size} · {formatPrice(item.price)}</p>
        <div className="cart-item-bottom">
          <span className="cart-item-price">{formatPrice(item.price * item.qty)}</span>
          <div className="cart-item-qty">
            <button className="ci-qty-btn" onClick={onDecrease}>−</button>
            <span className="ci-qty-num">{item.qty}</span>
            <button className="ci-qty-btn" onClick={onIncrease}>+</button>
          </div>
        </div>
      </div>
      <button className="cart-item-remove" onClick={onRemove}>🗑</button>
    </div>
  );
}

/* ======================================================
   CART SIDEBAR
====================================================== */
function CartSidebar({ cartItems, onClose, onIncrease, onDecrease, onRemove, onCheckout }) {
  const subtotal = cartItems.reduce((s, item) => s + item.price * item.qty, 0);
  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className="cart-overlay">
      <div className="cart-backdrop" onClick={onClose} />
      <div className="cart-sidebar">
        <div className="cart-header">
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <h2 className="cart-title">Your Cart</h2>
            {cartItems.length > 0 && <span className="cart-count-pill">{cartItems.reduce((s,i)=>s+i.qty,0)}</span>}
          </div>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p className="cart-empty-text">Your cart is empty.<br />Add some items to get started.</p>
            </div>
          ) : cartItems.map(item => (
            <CartItemRow
              key={item.id + item.size}
              item={item}
              onIncrease={() => onIncrease(item)}
              onDecrease={() => onDecrease(item)}
              onRemove={() => onRemove(item)}
            />
          ))}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span className="cart-subtotal-label">Subtotal</span>
              <span className="cart-subtotal-val">{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-subtotal">
              <span className="cart-subtotal-label">Shipping {shipping === 0 && '(Free!)'}</span>
              <span className="cart-subtotal-val">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="cart-total">
              <span className="cart-total-label">Total</span>
              <span className="cart-total-val">{formatPrice(total)}</span>
            </div>
            <button className="btn-checkout" onClick={onCheckout}>Checkout →</button>
            <button className="btn-continue" onClick={onClose}>Continue Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ======================================================
   CHECKOUT MODAL
====================================================== */
function CheckoutModal({ cartItems, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', address:'', city:'', zip:'', card:'', expiry:'', cvv:'' });
  const total = cartItems.reduce((s,i) => s + i.price * i.qty, 0);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const fmtCard = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  const fmtExp = v => v.replace(/\D/g,'').slice(0,4).replace(/^(\d{2})(\d)/,'$1/$2');

  const steps = [
    { label: 'Info', num: 1 },
    { label: 'Shipping', num: 2 },
    { label: 'Payment', num: 3 },
  ];

  const stepContent = () => {
    if (step === 1) return (
      <>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input className="form-input" placeholder="Jane" value={form.firstName} onChange={e=>update('firstName',e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input className="form-input" placeholder="Doe" value={form.lastName} onChange={e=>update('lastName',e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="jane@example.com" value={form.email} onChange={e=>update('email',e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input className="form-input" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e=>update('phone',e.target.value)} />
        </div>
      </>
    );
    if (step === 2) return (
      <>
        <div className="form-group">
          <label className="form-label">Street Address</label>
          <input className="form-input" placeholder="123 Luxe Avenue" value={form.address} onChange={e=>update('address',e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">City</label>
            <input className="form-input" placeholder="New York" value={form.city} onChange={e=>update('city',e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">ZIP Code</label>
            <input className="form-input" placeholder="10001" value={form.zip} onChange={e=>update('zip',e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Order Summary</label>
          <div style={{ padding:'14px 16px', borderRadius:'10px', background:'var(--bg-glass)', border:'1px solid var(--border)', display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-secondary)', fontSize:14 }}>{cartItems.length} item{cartItems.length>1?'s':''}</span>
            <span style={{ fontWeight:700, color:'var(--accent)' }}>{formatPrice(total)}</span>
          </div>
        </div>
      </>
    );
    if (step === 3) return (
      <>
        <div className="form-group">
          <label className="form-label">Card Number</label>
          <input className="form-input" placeholder="4242 4242 4242 4242"
            value={form.card}
            onChange={e => update('card', fmtCard(e.target.value))}
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Expiry</label>
            <input className="form-input" placeholder="MM/YY"
              value={form.expiry}
              onChange={e => update('expiry', fmtExp(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label className="form-label">CVV</label>
            <input className="form-input" placeholder="•••" maxLength={4}
              value={form.cvv}
              onChange={e => update('cvv', e.target.value.replace(/\D/g,'').slice(0,4))}
            />
          </div>
        </div>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:4 }}>
          {['💳 Visa','💳 Mastercard','💳 Amex','🍎 Apple Pay','📱 Google Pay'].map(p=>(
            <span key={p} style={{ padding:'5px 12px', borderRadius:'6px', background:'var(--bg-glass)', border:'1px solid var(--border)', fontSize:12, color:'var(--text-muted)' }}>{p}</span>
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="checkout-modal" onClick={e=>e.stopPropagation()}>
        <div className="checkout-header">
          <h2 className="checkout-title">Checkout</h2>
          <button style={{ background:'none', color:'var(--text-muted)', fontSize:24 }} onClick={onClose}>✕</button>
        </div>

        {/* Steps */}
        <div className="checkout-steps">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div className={`step${step === s.num ? ' active' : ''}${step > s.num ? ' done' : ''}`}>
                <div className="step-num">{step > s.num ? '✓' : s.num}</div>
                <span>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className="step-divider" />}
            </React.Fragment>
          ))}
        </div>

        <div className="checkout-body">
          <div className="checkout-form">{stepContent()}</div>
        </div>

        <div className="checkout-footer">
          {step > 1 && <button className="btn-back" onClick={() => setStep(s => s - 1)}>← Back</button>}
          {step < 3
            ? <button className="btn-next" onClick={() => setStep(s => s + 1)}>
                Continue →
              </button>
            : <button className="btn-next" onClick={onSuccess}>
                Place Order — {formatPrice(total)}
              </button>
          }
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   ORDER SUCCESS MODAL
====================================================== */
function SuccessModal({ onClose }) {
  const orderNum = '#LX' + Math.floor(100000 + Math.random() * 900000);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="checkout-modal" onClick={e=>e.stopPropagation()}>
        <div className="order-success">
          <div className="success-icon">🎉</div>
          <h2 className="success-title">Order Confirmed!</h2>
          <p className="success-desc">
            Your order has been placed successfully. <br />
            We'll send a confirmation email shortly with tracking details.
          </p>
          <div className="order-num">{orderNum}</div>
          <button className="btn-next" onClick={onClose} style={{ display:'block', width:'100%', padding:'16px', borderRadius:'10px' }}>
            Continue Shopping →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   WISHLIST SIDEBAR
====================================================== */
function WishlistSidebar({ wishlist, onClose, onAddToCart, onRemove }) {
  return (
    <div className="cart-overlay">
      <div className="cart-backdrop" onClick={onClose} />
      <div className="wishlist-sidebar">
        <div className="wishlist-header">
          <h2 className="wishlist-title">Wishlist ❤️</h2>
          <button style={{ background:'none', color:'var(--text-muted)', fontSize:24 }} onClick={onClose}>✕</button>
        </div>
        <div className="wishlist-items">
          {wishlist.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🤍</div>
              <p className="cart-empty-text">Your wishlist is empty.</p>
            </div>
          ) : wishlist.map(p => (
            <div key={p.id} className="wishlist-item">
              <div className="wishlist-item-img">
                <div style={{ width:'100%', height:'100%', background: p.bg, overflow:'hidden', borderRadius:'10px' }}>
                  <ProductImg src={PRODUCT_IMAGES[p.id]} alt={p.name} size="xs" />
                </div>
              </div>
              <div className="wishlist-item-info">
                <p className="wishlist-item-name">{p.name}</p>
                <p className="wishlist-item-price">{formatPrice(p.price)}</p>
                <button className="wishlist-item-add" onClick={() => { onAddToCart(p); onRemove(p); }}>
                  Move to Cart
                </button>
              </div>
              <button className="wishlist-item-remove" onClick={() => onRemove(p)}>✕</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   TOAST
====================================================== */
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-icon">{t.icon}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ======================================================
   HERO SECTION
====================================================== */
function HeroSection({ onShop }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          New Collection 2026
        </div>
        <h1 className="hero-title">
          <span className="gradient-text">Elevate</span><br />
          Your Lifestyle
        </h1>
        <p className="hero-sub">
          Curated luxury fashion, cutting-edge technology, and artisan lifestyle products — handpicked for those who demand the extraordinary.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={onShop}>Explore Collection</button>
          <button className="btn-secondary" onClick={() => document.getElementById('categories').scrollIntoView({ behavior:'smooth' })}>
            View Categories
          </button>
        </div>
        <div className="hero-stats">
          <div>
            <div className="hero-stat-num">50K+</div>
            <div className="hero-stat-label">Happy Customers</div>
          </div>
          <div>
            <div className="hero-stat-num">500+</div>
            <div className="hero-stat-label">Curated Products</div>
          </div>
          <div>
            <div className="hero-stat-num">4.9★</div>
            <div className="hero-stat-label">Average Rating</div>
          </div>
          <div>
            <div className="hero-stat-num">Free</div>
            <div className="hero-stat-label">Shipping Over $150</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   CATEGORIES SECTION
====================================================== */
const catBgs = [
  'linear-gradient(135deg, #4a1942 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #0f3460 0%, #1e40af 100%)',
  'linear-gradient(135deg, #14532d 0%, #14b8a6 100%)',
  'linear-gradient(135deg, #7c1010 0%, #ec4899 100%)',
];
const catEmojis = { all:'✦', fashion:'👗', tech:'💻', lifestyle:'✨', beauty:'💄' };

function CategoriesSection({ activeCategory, onSelect }) {
  return (
    <section className="section" id="categories">
      <div className="section-header">
        <span className="section-tag">Browse By Category</span>
        <h2 className="section-title">Shop <span className="gradient-text">Collections</span></h2>
        <p className="section-desc">Discover our curated categories of premium products selected for the discerning taste.</p>
      </div>
      <div className="categories-grid" style={{ maxWidth:1200, margin:'0 auto' }}>
        {CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => (
          <div
            key={cat.id}
            className="category-card"
            onClick={() => { onSelect(cat.id); document.getElementById('shop').scrollIntoView({ behavior:'smooth' }); }}
          >
            <div className="cat-img-wrap">
              <div
                className="category-img"
                style={{ background: catBgs[i % catBgs.length] }}
              >
                {CAT_IMAGES[cat.id] && <ProductImg src={CAT_IMAGES[cat.id]} alt={cat.label} />}
              </div>
            </div>
            <div className="cat-overlay">
              <div className="cat-emoji">{catEmojis[cat.id]}</div>
              <div className="cat-name">{cat.label}</div>
              <div className="cat-count">{cat.count} products</div>
            </div>
            <div className="cat-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ======================================================
   SHOP SECTION
====================================================== */
function ShopSection({ activeCategory, onSetCategory, onViewProduct, onAddToCart, wishlist, onToggleWish }) {
  const [sort, setSort] = useState('featured');
  const [search, setSearch] = useState('');

  let filtered = PRODUCTS.filter(p => activeCategory === 'all' || p.category === activeCategory);
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'new') return (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0);
    return 0;
  });

  return (
    <section className="section" id="shop">
      <div className="section-header">
        <span className="section-tag">Our Products</span>
        <h2 className="section-title">Featured <span className="gradient-text">Collection</span></h2>
        <p className="section-desc">Explore {PRODUCTS.length} premium products. Free shipping on orders over $150.</p>
      </div>

      <div className="filters-bar">
        <div className="filter-pills">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`filter-pill${activeCategory === cat.id ? ' active' : ''}`}
              onClick={() => onSetCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>
          <div style={{ position:'relative' }}>
            <input
              type="text"
              placeholder="🔍  Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding:'10px 38px 10px 18px', borderRadius:'10px', background:'var(--bg-glass)', border:'1px solid var(--border)', color:'var(--text-primary)', fontSize:13, width:180, outline:'none', transition:'all .3s' }}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'none', color:'var(--text-muted)', fontSize:14 }}
              >✕</button>
            )}
          </div>
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="new">Newest First</option>
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div style={{ textAlign:'center', padding:'80px 20px', color:'var(--text-muted)' }}>
          <div style={{ fontSize:56, marginBottom:16 }}>🔍</div>
          <p>No products found. Try a different search or filter.</p>
        </div>
      ) : (
        <div className="products-grid">
          {sorted.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onView={onViewProduct}
              onAddToCart={onAddToCart}
              wished={wishlist.some(w => w.id === p.id)}
              onToggleWish={onToggleWish}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/* ======================================================
   BANNER SECTION
====================================================== */
function BannerSection({ onShop }) {
  const banners = [
    {
      bg: 'linear-gradient(135deg, #0f172a 0%, #7c3aed 100%)',
      tag: 'Tech Week Deals',
      title: 'Up to 30% Off on All Tech Gadgets',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop',
    },
    {
      bg: 'linear-gradient(135deg, #4a1a00 0%, #c9a96e 100%)',
      tag: 'New Season',
      title: 'Autumn/Winter Fashion Collection',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=400&fit=crop',
    },
  ];

  return (
    <div className="banner-section">
      <div className="banner-grid">
        {banners.map((b, i) => (
          <div key={i} className="banner-card" onClick={onShop}>
            <div className="banner-bg" style={{ background: b.bg }}>
              <ProductImg src={b.image} alt={b.tag} />
            </div>
            <div className="banner-overlay">
              <p className="banner-tag">{b.tag}</p>
              <h3 className="banner-title">{b.title}</h3>
              <button className="banner-btn">Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================
   NEWSLETTER
====================================================== */
function Newsletter({ onToast }) {
  const [email, setEmail] = useState('');
  const handleSub = () => {
    if (!email.includes('@')) { onToast('Please enter a valid email.', 'error', '⚠️'); return; }
    onToast('Subscribed! Welcome to LUXE. 🎁', 'success', '🎉');
    setEmail('');
  };
  return (
    <div className="newsletter-section">
      <span className="section-tag">Stay in the Loop</span>
      <h2 className="newsletter-title">Join the <span className="gradient-text">LUXE Circle</span></h2>
      <p className="newsletter-desc">Get early access to new drops, exclusive member discounts, and style inspiration straight to your inbox.</p>
      <div className="newsletter-form">
        <input
          className="newsletter-input"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSub()}
        />
        <button className="newsletter-btn" onClick={handleSub}>Subscribe</button>
      </div>
    </div>
  );
}

/* ======================================================
   FOOTER
====================================================== */
function Footer() {
  const cols = [
    { title: 'Shop', links: ['New Arrivals','Best Sellers','Sale Items','Gift Cards','Bundles'] },
    { title: 'Support', links: ['Help Center','Track Order','Returns','Size Guide','Contact Us'] },
    { title: 'Company', links: ['About LUXE','Careers','Press','Sustainability','Affiliates'] },
  ];
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div>
          <div className="footer-brand-name">LUXE</div>
          <p className="footer-desc">Premium curated products for those who appreciate craftsmanship, design, and quality. Elevating everyday experiences since 2020.</p>
          <div className="footer-socials">
            {['𝕏','📷','📘','📌','💼'].map((s,i) => (
              <div key={i} className="footer-social">{s}</div>
            ))}
          </div>
        </div>
        {cols.map(col => (
          <div key={col.title}>
            <p className="footer-col-title">{col.title}</p>
            <div className="footer-links">
              {col.links.map(l => <a key={l} href="#">{l}</a>)}
            </div>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2026 LUXE Store. All rights reserved.</p>
        <div className="footer-pays">
          {['Visa','MC','Amex','PayPal','Apple Pay'].map(p => <span key={p} className="pay-chip">{p}</span>)}
        </div>
      </div>
    </footer>
  );
}

/* ======================================================
   SEARCH OVERLAY
====================================================== */
function SearchOverlay({ onClose, onSelect }) {
  const [q, setQ] = useState('');
  const tags = ['Watches','Silk Blazer','Luxury','Tech','Beauty','Cashmere','Perfume'];
  return (
    <div className="search-overlay">
      <div className="search-box">
        <div className="search-input-wrap">
          <span style={{ fontSize:22, color:'var(--text-muted)' }}>🔍</span>
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." />
          <button className="search-close" onClick={onClose}>✕</button>
        </div>
        <div className="search-tags">
          <span style={{ fontSize:12, color:'var(--text-muted)', marginRight:4 }}>Trending:</span>
          {tags.map(t => (
            <button key={t} className="search-tag" onClick={() => { onSelect(t); onClose(); }}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   NAVBAR
====================================================== */
function Navbar({ cartCount, wishCount, onCartOpen, onWishOpen, onSearch, activeNav, onNavChange, mobileOpen, onMobileToggle }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scroll = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onNavChange(id);
    onMobileToggle(false);
  };

  const navMap = { Home:'home', Shop:'shop', Collection:'categories', About:'home', Contact:'contact' };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-logo">LUXE</div>
        <ul className="nav-links">
          {navLinks.map(n => (
            <li key={n}>
              <a
                href="#"
                className={activeNav === navMap[n] ? 'active' : ''}
                onClick={e => { e.preventDefault(); scroll(navMap[n]); }}
              >
                {n}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={onSearch} title="Search">🔍</button>
          <button className="nav-icon-btn" onClick={onWishOpen} title="Wishlist">
            🤍
            {wishCount > 0 && <span className="nav-badge">{wishCount}</span>}
          </button>
          <button className="nav-icon-btn" onClick={onCartOpen} title="Cart">
            🛒
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </button>
          <button className="mobile-menu-btn" onClick={() => onMobileToggle(!mobileOpen)}>
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="mobile-nav">
          {navLinks.map(n => (
            <a
              key={n}
              href="#"
              className={activeNav === navMap[n] ? 'active' : ''}
              onClick={e => { e.preventDefault(); scroll(navMap[n]); }}
            >
              {n}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* ======================================================
   APP ROOT
====================================================== */
function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* ----- toasts ----- */
  const addToast = useCallback((message, type='success', icon='✅') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type, icon }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  /* ----- cart ----- */
  const addToCart = useCallback((product, qty=1, size=null) => {
    const sz = size || product.sizes[0];
    setCart(prev => {
      const key = product.id + sz;
      const ex = prev.find(i => i.id + i.size === key);
      if (ex) return prev.map(i => i.id+i.size===key ? { ...i, qty: i.qty+qty } : i);
      return [...prev, { ...product, qty, size: sz }];
    });
    addToast(`${product.name} added to cart!`, 'success', '🛒');
  }, [addToast]);

  const increaseQty = item => setCart(c => c.map(i => (i.id+i.size===item.id+item.size ? { ...i, qty: i.qty+1 } : i)));
  const decreaseQty = item => {
    setCart(c => {
      const n = c.map(i => (i.id+i.size===item.id+item.size ? { ...i, qty: i.qty-1 } : i));
      return n.filter(i => i.qty > 0);
    });
  };
  const removeFromCart = item => {
    setCart(c => c.filter(i => !(i.id+i.size===item.id+item.size)));
    addToast('Item removed from cart.', 'success', '🗑️');
  };

  /* ----- wishlist ----- */
  const toggleWish = useCallback(product => {
    setWishlist(prev => {
      if (prev.some(w => w.id === product.id)) {
        addToast('Removed from wishlist.', 'success', '🤍');
        return prev.filter(w => w.id !== product.id);
      }
      addToast('Added to wishlist!', 'success', '❤️');
      return [...prev, product];
    });
  }, [addToast]);

  /* ----- checkout ----- */
  const handleCheckout = () => { setCartOpen(false); setCheckoutOpen(true); };
  const handleSuccess = () => {
    setCheckoutOpen(false);
    setCart([]);
    setSuccessOpen(true);
  };

  const cartTotalQty = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div>
      <Navbar
        cartCount={cartTotalQty}
        wishCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
        onWishOpen={() => setWishOpen(true)}
        onSearch={() => setSearchOpen(true)}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        mobileOpen={mobileMenuOpen}
        onMobileToggle={setMobileMenuOpen}
      />

      <main>
        <HeroSection onShop={() => { setActiveCategory('all'); document.getElementById('shop').scrollIntoView({ behavior:'smooth' }); }} />
        <CategoriesSection activeCategory={activeCategory} onSelect={setActiveCategory} />
        <BannerSection onShop={() => document.getElementById('shop').scrollIntoView({ behavior:'smooth' })} />
        <ShopSection
          activeCategory={activeCategory}
          onSetCategory={setActiveCategory}
          onViewProduct={setViewProduct}
          onAddToCart={addToCart}
          wishlist={wishlist}
          onToggleWish={toggleWish}
        />
        <Newsletter onToast={addToast} />
      </main>

      <Footer />

      {/* Product Modal */}
      {viewProduct && (
        <ProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
          onAddToCart={addToCart}
          wished={wishlist.some(w => w.id === viewProduct.id)}
          onToggleWish={toggleWish}
        />
      )}

      {/* Cart */}
      {cartOpen && (
        <CartSidebar
          cartItems={cart}
          onClose={() => setCartOpen(false)}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {/* Wishlist */}
      {wishOpen && (
        <WishlistSidebar
          wishlist={wishlist}
          onClose={() => setWishOpen(false)}
          onAddToCart={addToCart}
          onRemove={toggleWish}
        />
      )}

      {/* Search */}
      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onSelect={q => {
            setSearchOpen(false);
            document.getElementById('shop').scrollIntoView({ behavior:'smooth' });
          }}
        />
      )}

      {/* Checkout */}
      {checkoutOpen && (
        <CheckoutModal
          cartItems={cart}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Success */}
      {successOpen && (
        <SuccessModal onClose={() => setSuccessOpen(false)} />
      )}

      {/* Toasts */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

/* ======================================================
   MOUNT
====================================================== */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
