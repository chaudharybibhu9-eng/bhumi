// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Scroll Reveal Animations ---
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(revealElement => {
        const elementTop = revealElement.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            revealElement.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
// Trigger once on load
reveal();


// --- Canvas Background Particles (Glowing Earth / Tech Theme) ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height, particles;

function initCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    particles = [];
    const particleCount = window.innerWidth < 768 ? 40 : 100;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
        // Mix of gold and green colors
        this.color = Math.random() > 0.5 ? 'rgba(212, 175, 55, ' : 'rgba(0, 255, 136, ';
        this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around screen
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.fill();
        
        // Add subtle glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color + '0.5)';
    }
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 - distance/3000})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    connectParticles();
    requestAnimationFrame(animate);
}

// Handle resize
window.addEventListener('resize', initCanvas);

// Start
initCanvas();
animate();

// --- Interactive India Map Logic ---
const giData = {
    "jk": [
        {name: "Kashmiri Saffron", category: "agriculture", desc: "World's most expensive spice, known for its deep color and aroma."},
        {name: "Pashmina Shawl", category: "textile", desc: "Incredibly soft, hand-spun cashmere wool shawls."},
        {name: "Kani Shawl", category: "textile", desc: "Intricately woven shawl using wooden needles."}
    ],
    "hp": [
        {name: "Kullu Shawl", category: "textile", desc: "Warm shawls with vibrant geometric patterns."},
        {name: "Kangra Tea", category: "agriculture", desc: "Unique tea with complex, delicate flavors."}
    ],
    "pb": [
        {name: "Basmati Rice", category: "agriculture", desc: "Premium long-grain aromatic rice."}
    ],
    "hr": [
        {name: "Basmati Rice", category: "agriculture", desc: "Premium long-grain aromatic rice."}
    ],
    "ut": [
        {name: "Tejpatta", category: "agriculture", desc: "Aromatic bay leaves used extensively in Indian cuisine."},
        {name: "Bhotia Dan", category: "textile", desc: "Traditional woven rugs made by the Bhotia tribe."}
    ],
    "up": [
        {name: "Banarasi Saree", category: "textile", desc: "Opulent silk sarees woven with gold/silver thread."},
        {name: "Lucknow Chikan Craft", category: "textile", desc: "Delicate traditional hand embroidery."}
    ],
    "rj": [
        {name: "Kota Doria Saree", category: "textile", desc: "Lightweight woven fabric with a distinctive square check pattern."},
        {name: "Blue Pottery", category: "handicraft", desc: "Unique ceramic art made from quartz."}
    ],
    "gj": [
        {name: "Gir Kesar Mango", category: "agriculture", desc: "Sweet, highly fragrant and juicy mangoes."},
        {name: "Patola Saree", category: "textile", desc: "Complex double ikat woven sari, primarily from Patan."}
    ],
    "mp": [
        {name: "Chanderi Fabric", category: "textile", desc: "Lightweight, sheer texture fabric with fine zari work."},
        {name: "Maheshwari Saree", category: "textile", desc: "Cotton and pure silk sarees woven with zari borders."}
    ],
    "br": [
        {name: "Madhubani Painting", category: "handicraft", desc: "Intricate traditional geometric art from the Mithila region."},
        {name: "Shahi Litchi", category: "agriculture", desc: "Famous sweet and juicy litchis of Muzaffarpur."}
    ],
    "wb": [
        {name: "Darjeeling Tea", category: "agriculture", desc: "The champagne of teas, famous for its muscatel flavor."},
        {name: "Bengal Patachitra", category: "handicraft", desc: "Traditional cloth-based scroll painting."}
    ],
    "or": [
        {name: "Pipli Applique Work", category: "handicraft", desc: "Colorful fabric patches sewn onto a base fabric."},
        {name: "Odisha Ikat", category: "textile", desc: "Tie-dye weaving technique with rich traditional motifs."}
    ],
    "jh": [
        {name: "Sohrai Painting", category: "handicraft", desc: "Tribal mural art traditionally painted by women."}
    ],
    "ct": [
        {name: "Dhokra Art", category: "handicraft", desc: "Ancient non-ferrous metal casting using the lost-wax technique."}
    ],
    "mh": [
        {name: "Alphonso Mango", category: "agriculture", desc: "The king of mangoes, known for its rich taste."},
        {name: "Kolhapuri Chappal", category: "handicraft", desc: "Sturdy handcrafted leather slippers."}
    ],
    "ga": [
        {name: "Feni", category: "manufactured", desc: "Traditional Goan liquor made from cashew apples or coconut."}
    ],
    "ka": [
        {name: "Mysore Silk", category: "textile", desc: "High-quality pure silk renowned for its luster."},
        {name: "Coorg Orange", category: "agriculture", desc: "Unique sweet-and-sour oranges grown in the Kodagu hills."}
    ],
    "kl": [
        {name: "Aranmula Mirror", category: "handicraft", desc: "Handmade metal-alloy mirror, a unique craft."},
        {name: "Wayanad Pepper", category: "agriculture", desc: "High-quality black pepper with a distinct aroma."}
    ],
    "tn": [
        {name: "Kanchipuram Silk Saree", category: "textile", desc: "Luxurious silk sarees woven with heavy gold zari."},
        {name: "Madurai Malli", category: "agriculture", desc: "Thick, highly fragrant jasmine flowers."}
    ],
    "ap": [
        {name: "Tirupati Laddu", category: "manufactured", desc: "Sacred sweet offering from the Tirumala temple."},
        {name: "Kalamkari Art", category: "handicraft", desc: "Hand-painted or block-printed cotton textile."}
    ],
    "tg": [
        {name: "Hyderabadi Haleem", category: "manufactured", desc: "A rich, slow-cooked meat, lentil, and wheat stew."},
        {name: "Pochampally Ikat", category: "textile", desc: "Traditional garments characterized by geometric patterns."}
    ],
    "as": [
        {name: "Muga Silk", category: "textile", desc: "Rare golden yellow silk native only to Assam."},
        {name: "Assam Tea", category: "agriculture", desc: "Robust, malty black tea grown at sea level."}
    ],
    "ml": [
        {name: "Khasi Mandarin", category: "agriculture", desc: "Sweet, highly aromatic mandarin oranges."}
    ],
    "nl": [
        {name: "Naga Mircha", category: "agriculture", desc: "One of the hottest chili peppers in the world."}
    ],
    "mn": [
        {name: "Manipuri Black Rice", category: "agriculture", desc: "Aromatic, glutinous rice known locally as Chakhao."}
    ],
    "tr": [
        {name: "Queen Pineapple", category: "agriculture", desc: "Exquisitely sweet and exceptionally juicy pineapples."}
    ],
    "mz": [
        {name: "Mizo Chilli", category: "agriculture", desc: "Small, potent chillies known as 'Bird's Eye'."}
    ],
    "ar": [
        {name: "Arunachal Orange", category: "agriculture", desc: "Juicy, sweet oranges cultivated in the hills."}
    ],
    "sk": [
        {name: "Large Cardamom", category: "agriculture", desc: "Aromatic spice with a strong, smoky flavor."}
    ]
};

// --- Innovations Modal Logic ---
const innovationsDataRaw = {
    "multi-gi": {
        title: "Multi-GI Unified Platform",
        icon: "uil-layers",
        description: "A centralized digital ecosystem where authentic Geographical Indication (GI) products from across India are aggregated, showcased, and traded on a single unified interface.",
        why: "Historically, GI products have been fragmented across localized markets or disconnected platforms. We adopted this to ensure all authentic regional goods have equal visibility and access to a national audience without needing multiple specialized websites.",
        usability: "Buyers can seamlessly browse and purchase diverse products—ranging from textiles to agriculture—in one place. Producers manage their inventory through a unified dashboard, drastically simplifying their digital operations.",
        impact: "Provides local artisans and farmers with unprecedented market reach, elevating their localized crafts to a national or global level, thereby increasing their revenue and sustaining traditional livelihoods."
    },
    "digital-payments": {
        title: "Transparent Digital Payments",
        icon: "uil-shield-check",
        description: "A secure, blockchain-inspired digital ledger system that processes transactions directly between buyers and producers, eliminating hidden fees and middlemen.",
        why: "Middlemen often absorb a significant portion of profits, leaving producers underpaid. We implemented this to guarantee that the majority of the payment goes directly to the creator of the GI product.",
        usability: "Buyers pay using standard modern payment gateways (UPI, Cards). Producers receive funds directly into their linked bank accounts with complete transparency and real-time tracking of their earnings.",
        impact: "Empowers rural producers with financial independence and trust in digital commerce, ensuring they are fairly compensated for their hard work and unique skills."
    },
    "tools-rental": {
        title: "Tools Rental Ecosystem",
        icon: "uil-wrench",
        description: "A peer-to-peer and B2B rental marketplace integrated into the platform, allowing producers to rent modern farming and crafting equipment at affordable daily or hourly rates.",
        why: "High upfront costs for modern machinery prevent small-scale farmers and artisans from scaling or improving their output quality. A rental model democratizes access to necessary tools.",
        usability: "Producers can browse nearby available tools, book them for specific dates, and make micro-payments. Equipment owners can list their idle tools to generate passive income.",
        impact: "Significantly reduces capital expenditure for local workers, modernizes traditional farming/crafting methods, and fosters a collaborative, sharing-based local economy."
    },
    "independent-marketing": {
        title: "Independent Marketing",
        icon: "uil-megaphone",
        description: "A suite of automated digital marketing tools and AI-driven ad placements that allow producers to run their own localized or national marketing campaigns without needing agency expertise.",
        why: "Small-scale producers lack the budget and technical know-how to market their products effectively on social media and search engines. We wanted to give them the same tools large corporations use.",
        usability: "Producers can select templates, set a small daily budget, and launch targeted campaigns across major platforms directly from their Bhumidhara dashboard.",
        impact: "Bridges the marketing knowledge gap, allowing local creators to build their own brand identity and customer loyalty without being overshadowed by massive aggregators."
    },
    "multilingual": {
        title: "Multilingual Support",
        icon: "uil-language",
        description: "Real-time AI-powered translation across the entire platform, supporting regional Indian languages for both the user interface and user-to-user communications.",
        why: "India’s diversity means language is a major barrier to e-commerce adoption in rural areas. An English-only platform alienates the very producers it aims to help.",
        usability: "Users can switch the app language instantly. Product descriptions, system messages, and even chat support are dynamically translated to the user's native tongue.",
        impact: "Makes technology accessible to non-English speaking artisans and farmers, ensuring inclusivity and boosting digital literacy across diverse geographic regions."
    },
    "online-store": {
        title: "Online Store",
        icon: "uil-store",
        description: "Personalized, easily customizable digital storefronts provided to each verified GI producer, complete with unique URLs and branding capabilities.",
        why: "Rather than just being a faceless supplier on a massive directory, producers deserve their own distinct identity and space to tell their unique heritage story.",
        usability: "Producers upload photos, write their brand story, and list products in a simple, drag-and-drop interface. Buyers can visit a producer's dedicated store to see their entire catalog.",
        impact: "Transforms rural workers from mere suppliers into proud business owners, enhancing their professional prestige and direct connection with consumers."
    },
    "govt-yojnas": {
        title: "Government Yojnas",
        icon: "uil-file-alt",
        description: "An integrated portal that curates, explains, and facilitates applications for relevant government schemes (Yojnas) and subsidies directly within the Bhumidhara platform.",
        why: "Many beneficial government schemes go unutilized because the target demographic lacks awareness or finds the application process too complex and bureaucratic.",
        usability: "The platform matches producers with schemes they are eligible for based on their profile. It auto-fills applications where possible and tracks application statuses.",
        impact: "Maximizes the reach of state and central aid, providing crucial financial and structural support to rural businesses, directly impacting their growth and stability."
    },
    "advertisements": {
        title: "Advertisements",
        icon: "uil-monitor",
        description: "An internal ad network allowing allied businesses (e.g., packaging suppliers, logistics partners) to advertise to the Bhumidhara ecosystem in a non-intrusive way.",
        why: "To create an additional revenue stream for the platform to remain low-cost for producers, while connecting them with valuable B2B services they need to scale.",
        usability: "Advertisers can target specific niches (e.g., 'Textile producers in Gujarat'). Producers see relevant ads for services that can enhance their business operations.",
        impact: "Creates a thriving, interconnected B2B ecosystem around the GI market, helping local businesses find the support services they need efficiently."
    },
    "gi-scanner": {
        title: "GI Scanner",
        icon: "uil-focus",
        description: "A mobile-friendly tool that allows users to scan physical product tags or images to verify GI authenticity, fetch origin details, and pull live Mandi (market) prices.",
        why: "Counterfeit GI products hurt authentic creators and deceive consumers. The scanner builds absolute trust in the ecosystem and provides price transparency.",
        usability: "Buyers scan a QR code or use image recognition on the product. They instantly see the artisan's profile, product journey, and benchmark live market prices to ensure fair pricing.",
        impact: "Eradicates counterfeits, protects the heritage of true GI products, and empowers buyers and sellers with asymmetric information, leading to fairer trade."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const mapContainer = document.getElementById('india-map-container');
    if (mapContainer) {
        // Load SVG map
        fetch('india-map.svg')
            .then(response => response.text())
            .then(svgText => {
                mapContainer.innerHTML = svgText;
                initMapInteractions();
            })
            .catch(err => console.error('Error loading map:', err));
    }

    // Innovation Modal Setup
    const innovationCards = document.querySelectorAll('.feature-card');
    const modalOverlay = document.getElementById('innovation-modal');
    
    if (modalOverlay && innovationCards.length > 0) {
        const modalCloseBtn = document.getElementById('close-modal-btn');
        const modalTitle = document.getElementById('modal-title');
        const modalIcon = document.getElementById('modal-icon');
        const modalDesc = document.getElementById('modal-desc');
        const modalWhy = document.getElementById('modal-why');
        const modalUsability = document.getElementById('modal-usability');
        const modalImpact = document.getElementById('modal-impact');

        // Open Modal
        innovationCards.forEach(card => {
            card.addEventListener('click', () => {
                const featureId = card.getAttribute('data-id');
                const data = innovationsDataRaw[featureId];

                if (data) {
                    modalTitle.textContent = data.title;
                    modalIcon.className = `uil ${data.icon}`;
                    modalDesc.textContent = data.description;
                    modalWhy.textContent = data.why;
                    modalUsability.textContent = data.usability;
                    modalImpact.textContent = data.impact;

                    modalOverlay.classList.remove('hidden');
                    document.body.style.overflow = 'hidden'; // Prevent background scrolling
                }
            });
        });

        // Close Modal
        const closeModal = () => {
            modalOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        };

        modalCloseBtn.addEventListener('click', closeModal);
        
        // Close on clicking outside
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
                closeModal();
            }
        });
    }
});

function initMapInteractions() {
    const svg = document.querySelector('#india-map-container svg');
    const paths = svg.querySelectorAll('path');
    const tooltip = document.getElementById('map-tooltip');
    const panel = document.getElementById('gi-info-panel');
    const panelTitle = document.getElementById('panel-state-name');
    const giList = document.getElementById('gi-product-list');
    const closeBtn = document.getElementById('close-panel-btn');
    
    let activePath = null;

    // Close Panel
    closeBtn.addEventListener('click', () => {
        panel.classList.add('hidden');
        if (activePath) activePath.classList.remove('active-state');
        activePath = null;
    });

    paths.forEach(path => {
        path.addEventListener('mouseenter', (e) => {
            const stateName = path.getAttribute('name');
            if (stateName) {
                tooltip.textContent = stateName;
                tooltip.classList.remove('hidden');
            }
        });

        path.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY + 15) + 'px';
        });

        path.addEventListener('mouseleave', () => {
            tooltip.classList.add('hidden');
        });

        path.addEventListener('click', () => {
            if (activePath) activePath.classList.remove('active-state');
            activePath = path;
            path.classList.add('active-state');

            const stateId = path.id;
            const stateName = path.getAttribute('name');
            panelTitle.textContent = stateName || "Region";

            const products = giData[stateId] || [];
            
            giList.innerHTML = '';
            if (products.length === 0) {
                giList.innerHTML = '<li class="empty-state">More GI products from this region will be added soon.</li>';
            } else {
                products.forEach(p => {
                    const li = document.createElement('li');
                    li.className = 'gi-item';
                    li.innerHTML = `
                        <h4>${p.name}</h4>
                        <span class="category">${p.category}</span>
                        <p>${p.desc}</p>
                    `;
                    giList.appendChild(li);
                });
            }

            panel.classList.remove('hidden');
        });
    });

    // Filter Logic
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            const category = e.target.value;
            paths.forEach(path => {
                const stateId = path.id;
                const products = giData[stateId] || [];
                if (category === 'all') {
                    path.classList.remove('dimmed');
                } else {
                    const hasCategory = products.some(p => p.category === category);
                    if (hasCategory) {
                        path.classList.remove('dimmed');
                    } else {
                        path.classList.add('dimmed');
                    }
                }
            });
        });
    }

    // Search Logic
    const searchInput = document.getElementById('state-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            paths.forEach(path => {
                const stateName = (path.getAttribute('name') || '').toLowerCase();
                if (searchTerm === '' || stateName.includes(searchTerm)) {
                    path.classList.remove('dimmed');
                } else {
                    path.classList.add('dimmed');
                }
            });
        });
    }
}

// --- Online Store Logic ---
const storeProducts = [
    {
        id: 1,
        name: "Darjeeling Tea",
        category: "Agriculture",
        price: "₹850 / 250g",
        basePrice: 850,
        origin: "Darjeeling, West Bengal",
        desc: "The champagne of teas, famous for its muscatel flavor and exquisite aroma.",
        image: "https://images.unsplash.com/photo-1576092762791-dd9e2220afa1?w=600&q=80"
    },
    {
        id: 2,
        name: "Banarasi Saree",
        category: "Textile",
        price: "₹12,500",
        basePrice: 12500,
        origin: "Varanasi, Uttar Pradesh",
        desc: "Opulent pure silk sarees intricately woven with gold and silver zari work.",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80"
    },
    {
        id: 3,
        name: "Pashmina Shawl",
        category: "Textile",
        price: "₹18,000",
        basePrice: 18000,
        origin: "Kashmir",
        desc: "Incredibly soft, hand-spun cashmere wool shawls from the Himalayas.",
        image: "https://images.unsplash.com/photo-1606240212001-fc7636e7ec5d?w=600&q=80"
    },
    {
        id: 4,
        name: "Alphonso Mango",
        category: "Agriculture",
        price: "₹1,200 / Dozen",
        basePrice: 1200,
        origin: "Ratnagiri, Maharashtra",
        desc: "The king of mangoes, known for its rich taste, golden saffron hue, and aroma.",
        image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80"
    },
    {
        id: 5,
        name: "Mysore Silk",
        category: "Textile",
        price: "₹8,500",
        basePrice: 8500,
        origin: "Mysuru, Karnataka",
        desc: "High-quality pure silk renowned for its smooth texture, luster, and minimalistic zari.",
        image: "https://images.unsplash.com/photo-1584346884674-d4b8e21a24d0?w=600&q=80"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const storeNavBtn = document.getElementById('open-store-nav');
    const storeModal = document.getElementById('store-modal');
    const closeStoreBtn = document.getElementById('close-store-btn');
    const storeGrid = document.getElementById('store-grid');
    const storeSearch = document.getElementById('store-search');
    const storeCategoryFilter = document.getElementById('store-category-filter');

    if (storeNavBtn && storeModal) {
        storeNavBtn.addEventListener('click', (e) => {
            e.preventDefault();
            renderStoreProducts(storeProducts);
            storeModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
        closeStoreBtn.addEventListener('click', () => {
            storeModal.classList.add('hidden');
            document.body.style.overflow = '';
        });
        storeModal.addEventListener('click', (e) => {
            if (e.target === storeModal) { storeModal.classList.add('hidden'); document.body.style.overflow = ''; }
        });
        const filterProducts = () => {
            const searchTerm = storeSearch.value.toLowerCase();
            const category = storeCategoryFilter.value;
            const filtered = storeProducts.filter(p => {
                const matchesSearch = p.name.toLowerCase().includes(searchTerm) || p.desc.toLowerCase().includes(searchTerm);
                const matchesCategory = category === 'all' || p.category === category;
                return matchesSearch && matchesCategory;
            });
            renderStoreProducts(filtered);
        };
        storeSearch.addEventListener('input', filterProducts);
        storeCategoryFilter.addEventListener('change', filterProducts);
    }

    function renderStoreProducts(products) {
        storeGrid.innerHTML = '';
        if (products.length === 0) {
            storeGrid.innerHTML = '<p class="empty-state" style="grid-column:1/-1;font-size:1.2rem;">No products found.</p>';
            return;
        }
        products.forEach((p, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <div class="product-image-wrapper" style="cursor:pointer;">
                    <span class="product-tag">${p.category}</span>
                    <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-title" style="cursor:pointer;">${p.name}</h3>
                    <p class="product-desc" style="cursor:pointer;">${p.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${p.price}</span>
                        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:flex-end;">
                            <button class="add-cart-btn">Add to Cart</button>
                            <button class="buy-btn">Buy Now</button>
                        </div>
                    </div>
                </div>`;
            card.querySelector('.product-image-wrapper').addEventListener('click', () => openProductDetail(p));
            card.querySelector('.product-title').addEventListener('click', () => openProductDetail(p));
            card.querySelector('.product-desc').addEventListener('click', () => openProductDetail(p));
            card.querySelector('.buy-btn').addEventListener('click', (e) => { e.stopPropagation(); openCheckout([{ product: p, qty: 1 }]); });
            card.querySelector('.add-cart-btn').addEventListener('click', (e) => { e.stopPropagation(); addToCart(p); });
            storeGrid.appendChild(card);
        });
    }

    // ===== CART STATE =====
    let cart = [];

    function addToCart(product) {
        const existing = cart.find(i => i.product.id === product.id);
        if (existing) { existing.qty++; } else { cart.push({ product, qty: 1 }); }
        updateCartBadge();
        renderCartDrawer();
        showToast(`<i class="uil uil-check-circle"></i> <strong>${product.name}</strong> added to cart!`);
    }

    function removeFromCart(productId) {
        cart = cart.filter(i => i.product.id !== productId);
        updateCartBadge(); renderCartDrawer();
    }

    function changeQty(productId, delta) {
        const item = cart.find(i => i.product.id === productId);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) { removeFromCart(productId); } else { updateCartBadge(); renderCartDrawer(); }
    }

    function getCartTotal() {
        return cart.reduce((sum, i) => sum + i.product.basePrice * i.qty, 0);
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (!badge) return;
        const total = cart.reduce((s, i) => s + i.qty, 0);
        badge.textContent = total;
        total === 0 ? badge.classList.add('hidden') : badge.classList.remove('hidden');
    }

    // ===== TOAST =====
    function showToast(html) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = html;
        container.appendChild(toast);
        setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 400); }, 2800);
    }

    // ===== CART DRAWER =====
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartNavBtn = document.getElementById('cart-nav-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

    const openCartDrawer = () => { cartDrawer.classList.add('open'); cartOverlay.classList.remove('hidden'); document.body.style.overflow = 'hidden'; };
    const closeCartDrawer = () => { cartDrawer.classList.remove('open'); cartOverlay.classList.add('hidden'); document.body.style.overflow = ''; };

    if (cartNavBtn) cartNavBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
    if (cartCheckoutBtn) {
        cartCheckoutBtn.addEventListener('click', () => {
            if (cart.length === 0) { showToast('<i class="uil uil-exclamation-circle"></i> Your cart is empty!'); return; }
            closeCartDrawer();
            openCheckout(cart);
        });
    }

    function renderCartDrawer() {
        const container = document.getElementById('cart-items-container');
        const subtotalEl = document.getElementById('cart-subtotal');
        const totalEl = document.getElementById('cart-total');
        if (!container) return;
        if (cart.length === 0) {
            container.innerHTML = `<div class="cart-empty-state"><i class="uil uil-shopping-bag" style="font-size:3rem;color:var(--text-muted);"></i><p>Your cart is empty.</p><p style="font-size:0.85rem;">Browse the GI Market and add items!</p></div>`;
        } else {
            container.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.product.name}</div>
                        <div class="cart-item-price">&#8377;${(item.product.basePrice * item.qty).toLocaleString('en-IN')}</div>
                        <div class="cart-item-controls">
                            <button class="cart-qty-btn" data-action="dec" data-id="${item.product.id}">&#8722;</button>
                            <span class="cart-qty-num">${item.qty}</span>
                            <button class="cart-qty-btn" data-action="inc" data-id="${item.product.id}">+</button>
                        </div>
                    </div>
                    <button class="cart-remove-btn" data-id="${item.product.id}"><i class="uil uil-trash-alt"></i></button>
                </div>`).join('');
            container.querySelectorAll('.cart-qty-btn').forEach(btn => btn.addEventListener('click', () => changeQty(parseInt(btn.dataset.id), btn.dataset.action === 'inc' ? 1 : -1)));
            container.querySelectorAll('.cart-remove-btn').forEach(btn => btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id))));
        }
        const total = getCartTotal();
        if (subtotalEl) subtotalEl.textContent = '&#8377;' + total.toLocaleString('en-IN');
        if (totalEl) totalEl.textContent = '&#8377;' + total.toLocaleString('en-IN');
    }

    // ===== PRODUCT DETAIL MODAL =====
    const detailModal = document.getElementById('product-detail-modal');
    const closeDetailBtn = document.getElementById('close-detail-btn');
    const detailBuyBtn = document.getElementById('detail-buy-btn');
    const detailCartBtn = document.getElementById('detail-cart-btn');
    let currentProduct = null;

    if (detailModal) {
        closeDetailBtn.addEventListener('click', () => detailModal.classList.add('hidden'));
        detailModal.addEventListener('click', (e) => { if (e.target === detailModal) detailModal.classList.add('hidden'); });
        detailBuyBtn.addEventListener('click', () => { detailModal.classList.add('hidden'); if (currentProduct) openCheckout([{ product: currentProduct, qty: 1 }]); });
        detailCartBtn.addEventListener('click', () => { if (currentProduct) { addToCart(currentProduct); detailModal.classList.add('hidden'); } });
    }

    function openProductDetail(product) {
        currentProduct = product;
        document.getElementById('detail-image').src = product.image;
        document.getElementById('detail-tag').textContent = product.category;
        document.getElementById('detail-title').textContent = product.name;
        document.getElementById('detail-origin').textContent = product.origin;
        document.getElementById('detail-price').textContent = product.price;
        document.getElementById('detail-description').textContent = product.desc;
        detailModal.classList.remove('hidden');
    }

    // ===== CHECKOUT MODAL =====
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout-btn');
    const cancelOrderBtn = document.getElementById('cancel-order-btn');
    const confirmOrderBtn = document.getElementById('confirm-order-btn');

    if (checkoutModal) {
        const closeCheckout = () => { checkoutModal.classList.add('hidden'); document.body.style.overflow = ''; };
        closeCheckoutBtn.addEventListener('click', closeCheckout);
        cancelOrderBtn.addEventListener('click', closeCheckout);
        checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) closeCheckout(); });
        confirmOrderBtn.addEventListener('click', () => {
            const form = document.getElementById('checkout-form');
            if (!form.checkValidity()) { form.reportValidity(); return; }
            closeCheckout();
            cart = []; updateCartBadge(); renderCartDrawer();
            setTimeout(() => showToast('<i class="uil uil-check-circle"></i> Order Confirmed! Thank you for your purchase.'), 200);
        });
    }

    function openCheckout(items) {
        const listEl = document.getElementById('checkout-items-list');
        const totalEl = document.getElementById('checkout-total');
        const form = document.getElementById('checkout-form');
        if (form) form.reset();
        let grandTotal = 0;
        listEl.innerHTML = items.map(item => {
            const subtotal = item.product.basePrice * item.qty;
            grandTotal += subtotal;
            return `<div class="checkout-item-row"><span class="item-name">${item.product.name} &times; ${item.qty}</span><span class="item-subtotal">&#8377;${subtotal.toLocaleString('en-IN')}</span></div>`;
        }).join('');
        totalEl.textContent = '\u20b9' + grandTotal.toLocaleString('en-IN');
        checkoutModal.classList.remove('hidden');
    }
});
