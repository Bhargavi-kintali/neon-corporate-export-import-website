import './App.css'

function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="logo">
          NEON<span>.</span>
        </div>

        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#products">Products</a>
          <a href="#global-network">Global Network</a>
        </nav>

        <a href="#contact" className="contact-btn">
          Contact Us ↗
        </a>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-container">

          {/* Hero Left Content */}
          <div className="hero-content">

            <p className="hero-tag">
              GLOBAL TRADE · WORLDWIDE CONNECTIONS
            </p>

            <h1>
              Connecting Businesses.
              <br />
              <span>Beyond Borders.</span>
            </h1>

            <p className="hero-description">
              Simplifying international trade through
              procurement, shipping and logistics coordination.
              Connecting businesses with opportunities across
              global markets.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="primary-btn">
                Explore Our Services →
              </a>

              <a href="#contact" className="secondary-btn">
                Talk to Our Team
              </a>
            </div>

            {/* Transport Highlights */}
            <div className="hero-highlights">

              <div className="hero-highlight">
                <span>🚢</span>
                <div>
                  <strong>Sea Freight</strong>
                  <p>International Ocean Shipping</p>
                </div>
              </div>

              <div className="hero-highlight">
                <span>✈️</span>
                <div>
                  <strong>Air Freight</strong>
                  <p>Air Cargo Transportation</p>
                </div>
              </div>

              <div className="hero-highlight">
                <span>🚛</span>
                <div>
                  <strong>Land Logistics</strong>
                  <p>Road Transportation</p>
                </div>
              </div>

            </div>

          </div>

          {/* Shipment Enquiry Panel */}
          <div className="hero-enquiry-wrapper">

            <div className="hero-enquiry-card">

              <div className="hero-enquiry-heading">
                <span>NEON GLOBAL TRADE</span>
                <h2>Plan Your Shipment</h2>
                <p>
                  Tell us about your international trade requirements.
                </p>
              </div>

              <form
                className="hero-enquiry-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >

                <div className="hero-form-group">
                  <label htmlFor="shipment-type">
                    Shipment Type
                  </label>

                  <select id="shipment-type" required defaultValue="">
                    <option value="" disabled>
                      Select shipment type
                    </option>
                    <option value="Import">Import</option>
                    <option value="Export">Export</option>
                  </select>
                </div>

                <div className="hero-form-row">

                  <div className="hero-form-group">
                    <label htmlFor="origin">
                      Origin
                    </label>

                    <input
                      id="origin"
                      type="text"
                      placeholder="Origin country"
                      required
                    />
                  </div>

                  <div className="hero-form-group">
                    <label htmlFor="destination">
                      Destination
                    </label>

                    <input
                      id="destination"
                      type="text"
                      placeholder="Destination country"
                      required
                    />
                  </div>

                </div>

                <div className="hero-form-group">
                  <label htmlFor="transport-mode">
                    Transportation Mode
                  </label>

                  <select id="transport-mode" required defaultValue="">
                    <option value="" disabled>
                      Choose transportation
                    </option>
                    <option value="Sea Freight">Sea Freight</option>
                    <option value="Air Freight">Air Freight</option>
                    <option value="Land Transportation">
                      Land Transportation
                    </option>
                  </select>
                </div>

                <button type="submit" className="hero-enquiry-btn">
                  Continue to Business Enquiry →
                </button>

              </form>

              <div className="hero-enquiry-footer">
                <span>✓</span>
                Discuss your requirements with NEON
              </div>

            </div>

            <div className="hero-floating-label">
              <span>🌍</span>
              <div>
                <strong>Global Trade</strong>
                <p>Connecting Markets</p>
              </div>
            </div>

          </div>

        </div>

      </section>

{/* About Us Section */}
<section className="about-section" id="about">
  <div className="about-container">

    <div className="about-content">
      <p className="about-tag">ABOUT NEON</p>

      <h2>
        Connecting Businesses
        <span> Across Global Markets</span>
      </h2>

      <p>
        NEON focuses on supporting businesses with
        international trade, procurement, and logistics
        coordination. We aim to simplify cross-border
        business operations through structured coordination
        and clear communication.
      </p>

      <p>
        From product sourcing and supplier coordination
        to shipping and documentation support, our approach
        brings essential trade activities together in one
        connected process.
      </p>

      <a href="#services" className="about-btn">
        Explore Our Services →
      </a>
    </div>

    <div className="about-visual">
      <div className="about-visual-card">
        <span>NEON</span>
        <h3>Global Trade</h3>
        <p>Connecting Opportunities Across Borders</p>
        <div className="about-orange-line"></div>
        <div className="about-symbols">
          <span>🌍</span>
          <span>🚢</span>
          <span>✈️</span>
        </div>
      </div>
    </div>

  </div>
</section>

{/* Services Section */}

      <section className="services-section" id="services">

        <div className="section-heading">
          <p className="section-tag">WHAT WE DO</p>

          <h2>
            Comprehensive <span>Trade Solutions</span>
          </h2>

          <p className="section-description">
            From international shipping to final delivery,
            we provide reliable solutions to simplify your
            global trade operations.
          </p>
        </div>

        <div className="services-grid">

          {/* Service 1 */}
          <div className="service-card">
            <div className="service-icon">🚢</div>
            <h3>Sea Freight</h3>
            <p>
              Efficient ocean freight solutions for international
              cargo transportation and bulk shipments.
            </p>
            <a href="#contact">Learn More →</a>
          </div>

          {/* Service 2 */}
          <div className="service-card">
            <div className="service-icon">✈️</div>
            <h3>Air Freight</h3>
            <p>
              Air cargo transportation solutions for businesses
              that need efficient international shipping.
            </p>
            <a href="#contact">Learn More →</a>
          </div>

          {/* Service 3 */}
          <div className="service-card">
            <div className="service-icon">🚛</div>
            <h3>Land Transportation</h3>
            <p>
              Road transportation and cargo movement solutions
              for domestic and cross-border logistics.
            </p>
            <a href="#contact">Learn More →</a>
          </div>

          {/* Service 4 */}
          <div className="service-card">
            <div className="service-icon">🏭</div>
            <h3>Warehouse & Distribution</h3>
            <p>
              Warehousing, cargo storage, inventory coordination
              and distribution support for supply chains.
            </p>
            <a href="#contact">Learn More →</a>
          </div>

          {/* Service 5 */}
          <div className="service-card">
            <div className="service-icon">📋</div>
            <h3>Customs Clearance</h3>
            <p>
              Documentation and customs clearance coordination
              to support international import and export operations.
            </p>
            <a href="#contact">Learn More →</a>
          </div>

        </div>

      </section>
            {/* Products Section */}

      <section className="products-section" id="products">

        <div className="section-heading">
          <p className="section-tag">OUR PRODUCT PORTFOLIO</p>

          <h2>
            Explore Our <span>Global Products</span>
          </h2>

          <p className="section-description">
            Discover a diverse range of product categories
            supporting international sourcing, imports and exports.
          </p>
        </div>

        <div className="products-grid">

          <div className="product-card">
            <div className="product-image agricultural">
              🌾
            </div>
            <div className="product-info">
              <span>01 / AGRICULTURE</span>
              <h3>Agricultural Products</h3>
              <p>
                Agricultural commodities and products for
                international trade and sourcing.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image machinery">
              ⚙️
            </div>
            <div className="product-info">
              <span>02 / INDUSTRIAL</span>
              <h3>Industrial Machinery</h3>
              <p>
                Industrial equipment, machinery and
                manufacturing-related products.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image textiles">
              🧵
            </div>
            <div className="product-info">
              <span>03 / TEXTILES</span>
              <h3>Textiles & Garments</h3>
              <p>
                Textile materials, fabrics, garments and
                apparel-related products.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image electronics">
              💻
            </div>
            <div className="product-info">
              <span>04 / TECHNOLOGY</span>
              <h3>Electronics & Electrical</h3>
              <p>
                Electronic components, electrical equipment
                and related products.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image materials">
              🧱
            </div>
            <div className="product-info">
              <span>05 / MATERIALS</span>
              <h3>Raw Materials</h3>
              <p>
                Essential raw materials and industrial
                inputs for various industries.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image consumer">
              📦
            </div>
            <div className="product-info">
              <span>06 / CONSUMER</span>
              <h3>Consumer Goods</h3>
              <p>
                Everyday consumer products and merchandise
                for international markets.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image other">
              🌍
            </div>
            <div className="product-info">
              <span>07 / MORE CATEGORIES</span>
              <h3>Other Products</h3>
              <p>
                Additional product categories based on
                specific buyer and supplier requirements.
              </p>
              <a href="#contact">Explore Category →</a>
            </div>
          </div>

        </div>

      </section>
            {/* Procurement Solutions Section */}

      <section className="procurement-section" id="procurement">

        <div className="procurement-content">

          <div className="procurement-text">

            <p className="section-tag">
              SMART SOURCING & PROCUREMENT
            </p>

            <h2>
              Simplifying Global
              <span> Procurement</span>
            </h2>

            <p className="procurement-description">
              We support businesses in identifying suitable
              suppliers, coordinating purchases and managing
              procurement requirements for international trade.
            </p>

            <div className="procurement-features">

              <div className="procurement-feature">
                <span>✓</span>
                <div>
                  <h3>Supplier Identification</h3>
                  <p>
                    Identify potential suppliers based on
                    product and business requirements.
                  </p>
                </div>
              </div>

              <div className="procurement-feature">
                <span>✓</span>
                <div>
                  <h3>Product Sourcing</h3>
                  <p>
                    Support sourcing activities across
                    different product categories.
                  </p>
                </div>
              </div>

              <div className="procurement-feature">
                <span>✓</span>
                <div>
                  <h3>Negotiation Support</h3>
                  <p>
                    Coordinate communication and commercial
                    discussions between buyers and suppliers.
                  </p>
                </div>
              </div>

              <div className="procurement-feature">
                <span>✓</span>
                <div>
                  <h3>Purchase Coordination</h3>
                  <p>
                    Coordinate purchase requirements and
                    bulk order arrangements.
                  </p>
                </div>
              </div>

            </div>

            <a href="#contact" className="primary-btn">
              Discuss Your Requirements →
            </a>

          </div>

          <div className="procurement-visual">

            <div className="procurement-main-card">

              <div className="procurement-card-icon">
                🌐
              </div>

              <p>GLOBAL SOURCING</p>

              <h3>Right Products.<br />Right Connections.</h3>

              <div className="procurement-divider"></div>

              <div className="procurement-stats">

                <div>
                  <span>01</span>
                  <p>Source</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Coordinate</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Deliver</p>
                </div>

              </div>

            </div>

            <div className="procurement-floating-icon">
              📦
            </div>

          </div>

        </div>

      </section>
            {/* Why Choose Our Procurement Network */}

      <section className="procurement-benefits" id="procurement-benefits">

        <div className="section-heading">
          <p className="section-tag">OUR PROCUREMENT ADVANTAGE</p>

          <h2>
            Why Choose Our <span>Network?</span>
          </h2>

          <p className="section-description">
            We simplify sourcing and procurement through
            structured coordination, transparent communication
            and business-focused solutions.
          </p>
        </div>

        <div className="benefits-grid">

          <div className="benefit-card">
            <div className="benefit-icon">✓</div>
            <h3>Verified Supplier Focus</h3>
            <p>
              Support in identifying and evaluating potential
              suppliers according to business requirements.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">◇</div>
            <h3>Competitive Sourcing</h3>
            <p>
              Explore suitable sourcing options based on
              product specifications and purchasing needs.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">▦</div>
            <h3>Multiple Product Categories</h3>
            <p>
              Procurement support across agricultural,
              industrial, textile and consumer product categories.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">↔</div>
            <h3>Business Coordination</h3>
            <p>
              Coordinate communication between buyers,
              suppliers and other trade partners.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">◎</div>
            <h3>Transparent Communication</h3>
            <p>
              Clear communication throughout sourcing,
              negotiation and purchase coordination.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">⌘</div>
            <h3>Flexible Solutions</h3>
            <p>
              Procurement coordination based on individual
              product, quantity and business requirements.
            </p>
          </div>

        </div>

        <div className="benefits-cta">
          <div>
            <h3>Looking for the right sourcing partner?</h3>
            <p>Let's discuss your procurement requirements.</p>
          </div>

          <a href="#contact" className="primary-btn">
            Connect With Us →
          </a>
        </div>

      </section>
            {/* Documentation & Compliance Section */}
      <section className="documentation-section" id="documentation">
        <div className="documentation-content">

          <div className="documentation-intro">
            <span className="section-tag">TRADE DOCUMENTATION</span>

            <h2>
              Documentation & <span>Compliance</span>
            </h2>

            <p>
              Accurate documentation plays an important role in
              international trade. NEON supports businesses with
              trade documentation coordination and guidance for
              smoother import and export operations.
            </p>

            <a href="#contact" className="documentation-btn">
              Discuss Your Requirements →
            </a>
          </div>

          <div className="documents-grid">

            <div className="document-card">
              <div className="document-icon">📄</div>
              <h3>Commercial Invoice</h3>
              <p>
                Supports international transactions with details
                of products, quantities and declared values.
              </p>
            </div>

            <div className="document-card">
              <div className="document-icon">📋</div>
              <h3>Packing List</h3>
              <p>
                Provides shipment details including package
                quantities, weights and dimensions.
              </p>
            </div>

            <div className="document-card">
              <div className="document-icon">🌍</div>
              <h3>Certificate of Origin</h3>
              <p>
                A document used to indicate the country where
                exported goods originate.
              </p>
            </div>

            <div className="document-card">
              <div className="document-icon">🚢</div>
              <h3>Bill of Lading / Air Waybill</h3>
              <p>
                Transport documents associated with sea and
                air cargo shipments.
              </p>
            </div>

            <div className="document-card">
              <div className="document-icon">📑</div>
              <h3>Export & Import Documents</h3>
              <p>
                Coordination support for documents required
                during international trade activities.
              </p>
            </div>

            <div className="document-card">
              <div className="document-icon">🤝</div>
              <h3>Documentation Guidance</h3>
              <p>
                Guidance to help businesses understand
                applicable trade documentation requirements.
              </p>
            </div>

          </div>
        </div>
      </section>
            {/* Customs & Trade Compliance Section */}
      <section className="customs-section" id="customs">
        <div className="customs-container">

          <div className="customs-heading">
            <span className="section-tag">TRADE REGULATIONS</span>

            <h2>
              Customs & <span>Trade Compliance</span>
            </h2>

            <p>
              Navigate international trade requirements with
              organized documentation support and customs
              coordination throughout your shipment journey.
            </p>
          </div>

          <div className="customs-content">

            <div className="customs-main-card">
              <div className="customs-main-icon">🌐</div>

              <h3>Simplifying International Trade</h3>

              <p>
                International shipments involve various customs
                procedures and regulatory requirements. NEON
                supports businesses through documentation
                coordination and communication with relevant
                logistics and customs partners.
              </p>

              <a href="#contact">
                Connect With Our Team →
              </a>
            </div>

            <div className="customs-features">

              <div className="customs-feature">
                <span>📦</span>
                <div>
                  <h3>Customs Clearance Coordination</h3>
                  <p>
                    Coordination support for customs-related
                    shipment procedures.
                  </p>
                </div>
              </div>

              <div className="customs-feature">
                <span>📋</span>
                <div>
                  <h3>Trade Regulations</h3>
                  <p>
                    Guidance on understanding applicable
                    import and export requirements.
                  </p>
                </div>
              </div>

              <div className="customs-feature">
                <span>🔎</span>
                <div>
                  <h3>HS Classification Support</h3>
                  <p>
                    Assistance with understanding product
                    classification requirements.
                  </p>
                </div>
              </div>

              <div className="customs-feature">
                <span>💰</span>
                <div>
                  <h3>Duties & Tax Information</h3>
                  <p>
                    General information about applicable
                    customs duties and taxes.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
            {/* Quality Assurance Section */}
      <section className="quality-section" id="quality">
        <div className="quality-container">

          <div className="quality-heading">
            <span className="section-tag">QUALITY & RELIABILITY</span>

            <h2>
              Quality Assurance <span>at Every Step</span>
            </h2>

            <p>
              Maintaining product quality is an important part
              of international trade. We support businesses
              through supplier coordination and quality
              inspection arrangements.
            </p>
          </div>

          <div className="quality-content">

            <div className="quality-visual">
              <div className="quality-visual-card">
                <div className="quality-check-icon">✓</div>
                <h3>Quality Comes First</h3>
                <p>
                  Supporting better coordination between
                  suppliers, buyers and inspection partners.
                </p>

                <div className="quality-progress">
                  <div className="quality-progress-line"></div>
                </div>

                <span>QUALITY FOCUSED APPROACH</span>
              </div>
            </div>

            <div className="quality-features">

              <div className="quality-feature">
                <span>🔍</span>
                <div>
                  <h3>Product Inspection</h3>
                  <p>
                    Coordination of product inspection
                    arrangements before shipment.
                  </p>
                </div>
              </div>

              <div className="quality-feature">
                <span>🤝</span>
                <div>
                  <h3>Supplier Verification</h3>
                  <p>
                    Support in reviewing supplier information
                    and business requirements.
                  </p>
                </div>
              </div>

              <div className="quality-feature">
                <span>📐</span>
                <div>
                  <h3>Product Specifications</h3>
                  <p>
                    Coordination to understand product
                    specifications and buyer expectations.
                  </p>
                </div>
              </div>

              <div className="quality-feature">
                <span>📦</span>
                <div>
                  <h3>Packaging Verification</h3>
                  <p>
                    Support in reviewing packaging requirements
                    for international transportation.
                  </p>
                </div>
              </div>

              <div className="quality-feature">
                <span>📋</span>
                <div>
                  <h3>Pre-Shipment Inspection</h3>
                  <p>
                    Coordination with inspection partners
                    before goods are dispatched.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
            {/* End-to-End Logistics Section */}
      <section className="logistics-section" id="logistics">
        <div className="logistics-container">

          <div className="logistics-heading">
            <span className="section-tag">OUR SUPPLY CHAIN PROCESS</span>

            <h2>
              End-to-End <span>Logistics Operations</span>
            </h2>

            <p>
              From product sourcing to final delivery, we support
              businesses with coordinated supply chain operations
              across international markets.
            </p>
          </div>

          <div className="logistics-flow">

            <div className="logistics-step">
              <div className="logistics-icon">🔎</div>
              <span className="step-number">01</span>
              <h3>Product Sourcing</h3>
              <p>
                Identifying suitable suppliers and products
                based on business requirements.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">🤝</div>
              <span className="step-number">02</span>
              <h3>Supplier Coordination</h3>
              <p>
                Coordinating with suppliers for product
                availability and purchase requirements.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">🛒</div>
              <span className="step-number">03</span>
              <h3>Purchase Coordination</h3>
              <p>
                Supporting order confirmation and purchase
                coordination between business partners.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">📋</div>
              <span className="step-number">04</span>
              <h3>Documentation</h3>
              <p>
                Coordinating relevant export and import
                documentation requirements.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">🛃</div>
              <span className="step-number">05</span>
              <h3>Customs Coordination</h3>
              <p>
                Supporting communication and coordination
                related to customs procedures.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">🚢</div>
              <span className="step-number">06</span>
              <h3>International Shipping</h3>
              <p>
                Coordinating cargo movement through suitable
                transportation channels.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">🏬</div>
              <span className="step-number">07</span>
              <h3>Warehousing</h3>
              <p>
                Supporting storage and distribution
                coordination when required.
              </p>
            </div>

            <div className="logistics-step">
              <div className="logistics-icon">📍</div>
              <span className="step-number">08</span>
              <h3>Final Delivery</h3>
              <p>
                Coordinating the final stage of cargo
                delivery to its destination.
              </p>
            </div>

          </div>

          <div className="logistics-bottom">
            <h3>One Connected Supply Chain. Multiple Possibilities.</h3>
            <a href="#contact">
              Discuss Your Logistics Needs →
            </a>
          </div>

        </div>
      </section>
            {/* How NEON Global Trade Works Section */}
      <section className="process-section" id="how-it-works">
        <div className="process-container">

          <div className="process-heading">
            <span className="section-tag">SIMPLE & TRANSPARENT PROCESS</span>

            <h2>
              How NEON <span>Global Trade Works</span>
            </h2>

            <p>
              We follow a structured approach to help businesses
              manage their international trade requirements,
              from the first enquiry to shipment delivery.
            </p>
          </div>

          <div className="process-grid">

            <div className="process-card">
              <span className="process-number">01</span>
              <div className="process-icon">📩</div>
              <h3>Submit Your Enquiry</h3>
              <p>
                Share your import, export or product sourcing
                requirements with our team.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">02</span>
              <div className="process-icon">📝</div>
              <h3>Understand Requirements</h3>
              <p>
                We review your product details, quantities,
                destination and business expectations.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">03</span>
              <div className="process-icon">🤝</div>
              <h3>Supplier & Buyer Coordination</h3>
              <p>
                Coordinate with relevant suppliers and
                business partners based on your requirements.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">04</span>
              <div className="process-icon">💼</div>
              <h3>Quotation & Confirmation</h3>
              <p>
                Discuss pricing, product details and
                shipment arrangements before confirmation.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">05</span>
              <div className="process-icon">🚢</div>
              <h3>Documentation & Shipment</h3>
              <p>
                Coordinate relevant documentation,
                customs procedures and cargo transportation.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">06</span>
              <div className="process-icon">📍</div>
              <h3>Delivery & Follow-up</h3>
              <p>
                Coordinate the final delivery process
                and follow up on shipment requirements.
              </p>
            </div>

          </div>

          <div className="process-cta">
            <div>
              <h3>Ready to Start Your Global Trade Journey?</h3>
              <p>Let's discuss your business requirements.</p>
            </div>

            <a href="#contact">Start Your Enquiry →</a>
          </div>

        </div>
      </section>
            {/* Warehousing & Distribution Section */}
      <section className="warehouse-section" id="warehousing">
        <div className="warehouse-container">

          <div className="warehouse-heading">
            <span className="section-tag">STORAGE & DISTRIBUTION</span>

            <h2>
              Warehousing & <span>Distribution</span>
            </h2>

            <p>
              Efficient storage and distribution coordination
              helps businesses manage their goods throughout
              the supply chain and reach their destinations.
            </p>
          </div>

          <div className="warehouse-content">

            <div className="warehouse-visual">
              <div className="warehouse-visual-card">
                <div className="warehouse-icon">🏭</div>

                <h3>Smarter Storage Solutions</h3>

                <p>
                  Supporting organized cargo storage,
                  inventory coordination and distribution
                  requirements for international businesses.
                </p>

                <div className="warehouse-tags">
                  <span>Storage</span>
                  <span>Inventory</span>
                  <span>Distribution</span>
                </div>
              </div>
            </div>

            <div className="warehouse-services">

              <div className="warehouse-service">
                <div className="warehouse-service-icon">🏬</div>
                <div>
                  <h3>Warehouse Coordination</h3>
                  <p>
                    Coordination with warehouse partners
                    for cargo storage requirements.
                  </p>
                </div>
              </div>

              <div className="warehouse-service">
                <div className="warehouse-service-icon">📦</div>
                <div>
                  <h3>Inventory Management Support</h3>
                  <p>
                    Support for organizing inventory details
                    and stock-related coordination.
                  </p>
                </div>
              </div>

              <div className="warehouse-service">
                <div className="warehouse-service-icon">🚚</div>
                <div>
                  <h3>Cargo Storage</h3>
                  <p>
                    Coordination of suitable storage
                    arrangements for cargo when required.
                  </p>
                </div>
              </div>

              <div className="warehouse-service">
                <div className="warehouse-service-icon">🌍</div>
                <div>
                  <h3>Distribution & Tracking</h3>
                  <p>
                    Support for distribution coordination
                    and shipment tracking communication.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="warehouse-bottom">
            <h3>Organized Storage. Connected Distribution.</h3>
            <a href="#contact">Explore Our Solutions →</a>
          </div>

        </div>
      </section>
            {/* Global Buyers & Suppliers Section */}
      <section className="global-network-section" id="global-network">
        <div className="global-network-container">

          <div className="global-network-heading">
            <span className="section-tag">OUR GLOBAL NETWORK</span>

            <h2>
              Connecting Global <span>Buyers & Suppliers</span>
            </h2>

            <p>
              We support international business connections
              by helping buyers and suppliers coordinate their
              product sourcing and trade requirements.
            </p>
          </div>

          <div className="network-cards">

            <div className="network-card buyer-card">
              <div className="network-card-icon">🌍</div>

              <span className="network-label">FOR INTERNATIONAL BUYERS</span>

              <h3>Find the Right Products for Your Business</h3>

              <p>
                Looking for reliable product sourcing options?
                Share your requirements and explore opportunities
                across different product categories.
              </p>

              <ul>
                <li>✓ Product sourcing support</li>
                <li>✓ Supplier coordination</li>
                <li>✓ Bulk purchase enquiries</li>
                <li>✓ Import coordination support</li>
              </ul>

              <a href="#contact">Submit Buyer Enquiry →</a>
            </div>

            <div className="network-card supplier-card">
              <div className="network-card-icon">🤝</div>

              <span className="network-label">FOR GLOBAL SUPPLIERS</span>

              <h3>Explore International Business Opportunities</h3>

              <p>
                Are you a supplier interested in international
                trade? Connect with us to discuss your products
                and potential business requirements.
              </p>

              <ul>
                <li>✓ Supplier introductions</li>
                <li>✓ Product category enquiries</li>
                <li>✓ Business coordination</li>
                <li>✓ Export opportunity discussions</li>
              </ul>

              <a href="#contact">Submit Supplier Enquiry →</a>
            </div>

          </div>

          <div className="network-bottom">
            <h3>Building Business Connections Beyond Borders.</h3>
            <p>
              Let's explore opportunities for international trade.
            </p>
          </div>

        </div>
      </section>
            {/* Why Businesses Choose NEON Section */}
      <section className="why-neon-section" id="why-neon">
        <div className="why-neon-container">

          <div className="why-neon-heading">
            <span className="section-tag">THE NEON ADVANTAGE</span>

            <h2>
              Why Businesses <span>Choose NEON</span>
            </h2>

            <p>
              We focus on connecting businesses through
              organized coordination, transparent communication
              and flexible international trade support.
            </p>
          </div>

          <div className="why-neon-grid">

            <div className="why-neon-card">
              <div className="why-neon-icon">💼</div>
              <h3>Professional Approach</h3>
              <p>
                A structured and business-focused approach
                to international trade requirements.
              </p>
            </div>

            <div className="why-neon-card">
              <div className="why-neon-icon">🌍</div>
              <h3>Global Connectivity</h3>
              <p>
                Supporting connections between international
                buyers, suppliers and business partners.
              </p>
            </div>

            <div className="why-neon-card">
              <div className="why-neon-icon">⭐</div>
              <h3>Quality Focus</h3>
              <p>
                Emphasis on product specifications,
                supplier coordination and quality requirements.
              </p>
            </div>

            <div className="why-neon-card">
              <div className="why-neon-icon">🔍</div>
              <h3>Transparency</h3>
              <p>
                Clear communication and organized coordination
                throughout business discussions.
              </p>
            </div>

            <div className="why-neon-card">
              <div className="why-neon-icon">🤝</div>
              <h3>Customer-Oriented Solutions</h3>
              <p>
                Understanding individual business needs
                and discussing suitable trade solutions.
              </p>
            </div>

            <div className="why-neon-card">
              <div className="why-neon-icon">🚢</div>
              <h3>Reliable Coordination</h3>
              <p>
                Supporting coordination across sourcing,
                documentation and logistics activities.
              </p>
            </div>

          </div>

          <div className="why-neon-bottom">
            <h3>Your Business Goals. Our Trade Coordination.</h3>
            <a href="#contact">Connect With NEON →</a>
          </div>

        </div>
      </section>
            {/* Trusted by Businesses Worldwide Section */}
      <section className="trust-section" id="testimonials">
        <div className="trust-container">

          <div className="trust-heading">
            <span className="section-tag">BUILT ON BUSINESS RELATIONSHIPS</span>

            <h2>
              Trusted by Businesses <span>Worldwide</span>
            </h2>

            <p>
              Strong international business relationships
              begin with transparency, communication and
              a clear understanding of business requirements.
            </p>
          </div>

          <div className="trust-content">

            <div className="trust-main">
              <div className="trust-quote">“</div>

              <h3>
                Building Connections Through Trust & Transparency
              </h3>

              <p>
                International trade is more than moving products
                across borders. It is about understanding business
                needs, coordinating with the right partners and
                maintaining clear communication at every stage.
              </p>

              <span className="trust-label">
                OUR BUSINESS APPROACH
              </span>
            </div>

            <div className="trust-values">

              <div className="trust-value-card">
                <div className="trust-value-icon">🤝</div>
                <div>
                  <h3>Strong Partnerships</h3>
                  <p>
                    Encouraging meaningful connections between
                    buyers, suppliers and business partners.
                  </p>
                </div>
              </div>

              <div className="trust-value-card">
                <div className="trust-value-icon">🔍</div>
                <div>
                  <h3>Transparent Communication</h3>
                  <p>
                    Clear discussions about requirements,
                    expectations and coordination.
                  </p>
                </div>
              </div>

              <div className="trust-value-card">
                <div className="trust-value-icon">🌍</div>
                <div>
                  <h3>Global Business Opportunities</h3>
                  <p>
                    Supporting conversations that connect
                    businesses across international markets.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="trust-bottom">
            <h3>Every Successful Partnership Starts With a Conversation.</h3>
            <a href="#contact">Start a Conversation →</a>
          </div>

        </div>
      </section>
            {/* Global Business Enquiry Section */}
      <section className="enquiry-section" id="contact">
        <div className="enquiry-container">

          <div className="enquiry-heading">
            <span className="section-tag">LET'S CONNECT</span>

            <h2>
              Start Your <span>Global Business Journey</span>
            </h2>

            <p>
              Have an import, export or product sourcing requirement?
              Share your details with us and let's discuss
              potential business opportunities.
            </p>
          </div>

          <div className="enquiry-content">

            <div className="enquiry-info">
              <h3>Let's Discuss Your Business Requirements</h3>

              <p>
                Connect with NEON for international trade,
                procurement and logistics coordination enquiries.
              </p>

              <div className="enquiry-info-item">
                <span>🌍</span>
                <div>
                  <h4>Global Trade</h4>
                  <p>Import & Export Enquiries</p>
                </div>
              </div>

              <div className="enquiry-info-item">
                <span>📦</span>
                <div>
                  <h4>Product Sourcing</h4>
                  <p>Supplier & Procurement Enquiries</p>
                </div>
              </div>

              <div className="enquiry-info-item">
                <span>🚢</span>
                <div>
                  <h4>Logistics Solutions</h4>
                  <p>Shipping & Transportation Enquiries</p>
                </div>
              </div>

              <div className="enquiry-highlight">
                <h4>Let's Build Business Connections.</h4>
                <p>
                  Your next international business opportunity
                  can start with a simple conversation.
                </p>
              </div>
            </div>

            <div className="enquiry-form-card">
              <h3>Send Us an Enquiry</h3>
              <p>Fill in your details below.</p>

    <form
  onSubmit={(e) => {
    e.preventDefault();
    alert(
      "Thank you for your interest. This demo form is not connected to a backend yet, so your enquiry has not been sent or stored."
    );
  }}
>
  <div className="form-row">
    <div className="form-group">
      <label htmlFor="full-name">Full Name</label>
      <input
        id="full-name"
        name="fullName"
        type="text"
        placeholder="Enter your name"
        autoComplete="name"
        required
      />
    </div>

    <div className="form-group">
      <label htmlFor="email">Email Address</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        required
      />
    </div>
  </div>

  <div className="form-row">
    <div className="form-group">
      <label htmlFor="company-name">Company Name</label>
      <input
        id="company-name"
        name="companyName"
        type="text"
        placeholder="Enter company name"
        autoComplete="organization"
      />
    </div>

    <div className="form-group">
      <label htmlFor="phone">Phone Number</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        placeholder="Enter phone number"
        autoComplete="tel"
        required
      />
    </div>
  </div>

  <div className="form-group">
    <label htmlFor="enquiry-type">Enquiry Type</label>

    <select
      id="enquiry-type"
      name="enquiryType"
      required
      defaultValue=""
    >
      <option value="" disabled>
        Select enquiry type
      </option>
      <option value="Import Enquiry">Import Enquiry</option>
      <option value="Export Enquiry">Export Enquiry</option>
      <option value="Product Sourcing">Product Sourcing</option>
      <option value="Logistics Services">Logistics Services</option>
      <option value="Supplier Partnership">Supplier Partnership</option>
      <option value="Other">Other</option>
    </select>
  </div>

  <div className="form-group">
    <label htmlFor="message">Your Message</label>

    <textarea
      id="message"
      name="message"
      rows="4"
      placeholder="Tell us about your requirements..."
      required
    ></textarea>
  </div>

  <button type="submit" className="enquiry-submit">
    Submit Enquiry →
  </button>
</form>
            </div>

          </div>
        </div>
      </section>
            {/* Corporate Footer */}
      <footer className="footer">

        <div className="footer-container">

          {/* Company Information */}
          <div className="footer-about">
            <h2 className="footer-logo">
              NE<span>ON</span>
            </h2>

            <p>
              Connecting businesses beyond borders through
              international trade, procurement and logistics
              coordination.
            </p>

            <div className="footer-socials">
              <a href="#home" aria-label="Home">H</a>
              <a href="#contact" aria-label="Contact">C</a>
              <a href="#global-network" aria-label="Global Network">G</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#products">Products</a>
            <a href="#global-network">Global Network</a>
            <a href="#contact">Contact Us</a>
          </div>

          {/* Our Services */}
          <div className="footer-links">
            <h3>Our Services</h3>

            <a href="#services">Sea Freight</a>
            <a href="#services">Air Freight</a>
            <a href="#services">Land Transportation</a>
            <a href="#services">Warehousing</a>
            <a href="#customs">Customs Clearance</a>
            <a href="#procurement">Procurement Solutions</a>
          </div>

          {/* Contact Information */}
          <div className="footer-contact">
            <h3>Business Enquiries</h3>

            <p>
              Have an import, export or logistics requirement?
              Connect with us to discuss your business needs.
            </p>

            <a href="#contact" className="footer-contact-btn">
              Send an Enquiry →
            </a>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © 2026 NEON. All Rights Reserved.
          </p>

          <p>
            Connecting Businesses. Beyond Borders.
          </p>

        </div>

      </footer>
    </div>
  )
}

export default App