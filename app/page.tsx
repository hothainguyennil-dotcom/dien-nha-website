"use client";

import { FormEvent, useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: "Xe máy điện" | "Xe đạp điện";
  price: number;
  range: string;
  speed: string;
  badge: string;
  tone: string;
};

const products: Product[] = [
  { id: 1, name: "E-Swift 01", category: "Xe máy điện", price: 28900000, range: "Tầm hoạt động mẫu: 80 km", speed: "Tốc độ mẫu: 50 km/h", badge: "Dễ đi hằng ngày", tone: "coral" },
  { id: 2, name: "E-Urban S", category: "Xe máy điện", price: 35900000, range: "Tầm hoạt động mẫu: 110 km", speed: "Tốc độ mẫu: 60 km/h", badge: "Được quan tâm", tone: "teal" },
  { id: 3, name: "E-Mini 02", category: "Xe máy điện", price: 21900000, range: "Tầm hoạt động mẫu: 65 km", speed: "Tốc độ mẫu: 45 km/h", badge: "Gọn nhẹ", tone: "sand" },
  { id: 4, name: "City Ride", category: "Xe đạp điện", price: 16900000, range: "Trợ lực mẫu: 70 km", speed: "Khung bước thấp", badge: "Đi phố thoải mái", tone: "mint" },
  { id: 5, name: "Daily Cargo", category: "Xe đạp điện", price: 19900000, range: "Trợ lực mẫu: 80 km", speed: "Baga chở đồ", badge: "Hợp gia đình", tone: "ochre" },
  { id: 6, name: "Young Move", category: "Xe đạp điện", price: 12900000, range: "Trợ lực mẫu: 55 km", speed: "Thiết kế nhỏ gọn", badge: "Dễ làm quen", tone: "blue" },
];

const formatPrice = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value) + "₫";

export default function Home() {
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("all");
  const [submitted, setSubmitted] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = category === "Tất cả" || product.category === category;
      const matchQuery = product.name.toLowerCase().includes(query.toLowerCase());
      const matchBudget =
        budget === "all" ||
        (budget === "under20" && product.price < 20000000) ||
        (budget === "20to30" && product.price >= 20000000 && product.price <= 30000000) ||
        (budget === "over30" && product.price > 30000000);
      return matchCategory && matchQuery && matchBudget;
    });
  }, [category, query, budget]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <div className="demo-strip">
        <span>●</span> Bản MVP dùng thử — tên xe, giá và thông số hiện là dữ liệu minh họa
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Về đầu trang">
          <span className="brand-mark">Đ</span>
          <span>ĐIỆN NHÀ<small>CỬA HÀNG MẪU</small></span>
        </a>
        <nav aria-label="Điều hướng chính">
          <a href="#products">Chọn xe</a>
          <a href="#services">Dịch vụ</a>
          <a href="#guide">Cách mua</a>
          <a href="#about">Về cửa hàng</a>
        </nav>
        <a className="header-cta" href="#consult">Đặt lịch xem xe <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> DI CHUYỂN ÊM HƠN, SỐNG NHẸ HƠN</p>
          <h1>An tâm chọn xe.<br /><em>Vững tin mỗi ngày.</em></h1>
          <p className="hero-lead">
            Xe máy điện và xe đạp điện được tư vấn theo đúng nhu cầu,
            dễ hiểu về chi phí và thuận tiện để trải nghiệm ngay tại cửa hàng.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#products">Khám phá xe phù hợp <span>→</span></a>
            <a className="text-link" href="#consult">Tôi cần được tư vấn <span>↗</span></a>
          </div>
          <div className="trust-row" aria-label="Cam kết dịch vụ">
            <div><strong>01</strong><span>Tư vấn rõ ràng<br />không gây áp lực</span></div>
            <div><strong>02</strong><span>Hỗ trợ kiểm tra<br />trước khi nhận xe</span></div>
            <div><strong>03</strong><span>Đồng hành sau bán<br />tại cửa hàng</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Hình minh họa xe điện">
          <img src="/og.png" alt="Xe máy điện và xe đạp điện trong không gian cửa hàng hiện đại" />
          <div className="hero-note">
            <span className="note-icon">✓</span>
            <div><strong>Hẹn xem xe trong 2 phút</strong><small>Chọn khung giờ phù hợp với bạn</small></div>
          </div>
          <div className="hero-index">01 / LỰA CHỌN THÔNG MINH</div>
        </div>
      </section>

      <section className="ticker" aria-label="Danh mục nổi bật">
        <span>XE MÁY ĐIỆN</span><i>✦</i><span>XE ĐẠP ĐIỆN</span><i>✦</i>
        <span>ĐẶT LỊCH XEM XE</span><i>✦</i><span>TƯ VẤN TẬN TÂM</span>
      </section>

      <section className="products-section section-shell" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> DANH MỤC DỄ CHỌN</p>
            <h2>Tìm chiếc xe <em>hợp với bạn</em></h2>
          </div>
          <p>Bắt đầu từ nhu cầu thực tế. Bạn có thể lọc nhanh, sau đó đặt lịch để xem và thử xe tại cửa hàng.</p>
        </div>

        <div className="catalog-tools">
          <div className="category-tabs" role="group" aria-label="Lọc theo loại xe">
            {["Tất cả", "Xe máy điện", "Xe đạp điện"].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="search-tools">
            <label className="search-box">
              <span>⌕</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm theo tên xe"
                aria-label="Tìm theo tên xe"
              />
            </label>
            <label className="budget-select">
              <span className="sr-only">Lọc theo khoảng giá</span>
              <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                <option value="all">Mọi khoảng giá</option>
                <option value="under20">Dưới 20 triệu</option>
                <option value="20to30">Từ 20–30 triệu</option>
                <option value="over30">Trên 30 triệu</option>
              </select>
            </label>
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className={`product-art ${product.tone}`}>
                <span className="sample-pill">ẢNH SẢN PHẨM MẪU</span>
                <span className="vehicle-glyph">{product.category === "Xe máy điện" ? "E–MOTO" : "E–BIKE"}</span>
                <span className="card-number">0{product.id}</span>
              </div>
              <div className="product-content">
                <div className="product-meta"><span>{product.category}</span><span>•</span><span>{product.badge}</span></div>
                <h3>{product.name}</h3>
                <p className="product-price">{formatPrice(product.price)} <small>giá minh họa</small></p>
                <div className="product-specs">
                  <span>{product.range}</span>
                  <span>{product.speed}</span>
                </div>
                <a href="#consult" className="card-link">Đặt lịch xem mẫu xe này <span>→</span></a>
              </div>
            </article>
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <strong>Chưa tìm thấy xe phù hợp</strong>
            <p>Hãy đổi bộ lọc hoặc để lại nhu cầu, cửa hàng sẽ gợi ý cho bạn.</p>
            <button onClick={() => { setCategory("Tất cả"); setBudget("all"); setQuery(""); }}>Xóa bộ lọc</button>
          </div>
        )}
      </section>

      <section className="services section-shell" id="services">
        <div className="section-heading light">
          <div>
            <p className="eyebrow"><span /> KHÔNG CHỈ LÀ MUA XE</p>
            <h2>Một nơi để bạn <em>yên tâm lâu dài</em></h2>
          </div>
          <p>Từ lúc cân nhắc đến khi sử dụng mỗi ngày, mọi bước đều được giải thích bằng ngôn ngữ dễ hiểu.</p>
        </div>
        <div className="service-grid">
          {[
            ["01", "Tư vấn đúng nhu cầu", "So sánh lựa chọn theo quãng đường, thói quen, người sử dụng và ngân sách."],
            ["02", "Trải nghiệm tại cửa hàng", "Xem xe trực tiếp, kiểm tra tư thế ngồi và đặt lịch thử xe theo khung giờ."],
            ["03", "Hỗ trợ thủ tục", "Chuẩn bị hồ sơ mua xe, yêu cầu giao tận nơi hoặc đăng ký tư vấn trả góp."],
            ["04", "Chăm sóc sau bán", "Nhắc lịch kiểm tra, hướng dẫn sử dụng pin và tiếp nhận yêu cầu bảo hành."],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span className="service-number">{number}</span>
              <div className="service-icon">{number === "01" ? "◎" : number === "02" ? "⌖" : number === "03" ? "≡" : "↻"}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a href="#consult">Tìm hiểu <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1665731727919-13eda4a0b26b?auto=format&fit=crop&fm=jpg&q=82&w=1600"
            alt="Người dùng trải nghiệm xe đạp điện trong thành phố"
          />
          <span>Ảnh phong cách sống minh họa</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span /> CỬA HÀNG GẦN BẠN</p>
          <h2>Chọn xe không cần <em>quá phức tạp</em></h2>
          <p>
            Chúng tôi xây trải nghiệm mua xe quanh ba điều: thông tin phải rõ,
            lựa chọn phải phù hợp và hỗ trợ phải có người chịu trách nhiệm.
          </p>
          <ul>
            <li><span>✓</span>Giải thích ưu nhược điểm trước khi bạn quyết định</li>
            <li><span>✓</span>Thông tin giá, tồn kho và ưu đãi được xác nhận tại cửa hàng</li>
            <li><span>✓</span>Có đầu mối tiếp nhận hỗ trợ sau khi nhận xe</li>
          </ul>
          <div className="about-facts">
            <div><strong>2</strong><span>nhóm xe<br />chuyên biệt</span></div>
            <div><strong>1–1</strong><span>tư vấn theo<br />nhu cầu</span></div>
            <div><strong>3</strong><span>bước chọn xe<br />dễ hiểu</span></div>
          </div>
        </div>
      </section>

      <section className="guide section-shell" id="guide">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> QUY TRÌNH RÕ RÀNG</p>
            <h2>Từ quan tâm đến <em>nhận xe</em></h2>
          </div>
          <p>Phiên bản này tiếp nhận nhu cầu và đặt lịch. Đặt cọc, thanh toán và trả góp thật sẽ chỉ được bật sau kiểm tra bảo mật.</p>
        </div>
        <div className="steps">
          <article><span>01</span><div><strong>Chia sẻ nhu cầu</strong><p>Loại xe, quãng đường, ngân sách và người sử dụng.</p></div></article>
          <article><span>02</span><div><strong>Xem và thử xe</strong><p>Chọn khung giờ, đến cửa hàng và kiểm tra trực tiếp.</p></div></article>
          <article><span>03</span><div><strong>Xác nhận phương án</strong><p>Kiểm tra giá, tồn kho, thủ tục và điều kiện giao xe.</p></div></article>
        </div>
      </section>

      <section className="consult section-shell" id="consult">
        <div className="consult-copy">
          <p className="eyebrow"><span /> HẸN TƯ VẤN MIỄN PHÍ</p>
          <h2>Bạn đang tìm <em>chiếc xe nào?</em></h2>
          <p>Để lại nhu cầu trong khoảng một phút. Bản MVP chỉ hiển thị xác nhận trên thiết bị này và chưa gửi dữ liệu ra ngoài.</p>
          <div className="privacy-note"><span>⌁</span><div><strong>Biểu mẫu dùng thử an toàn</strong><small>Không thu thanh toán • Không tạo tài khoản • Không gửi dữ liệu</small></div></div>
        </div>
        <div className="consult-card">
          {submitted ? (
            <div className="success-state" role="status">
              <span>✓</span>
              <h3>Đã ghi nhận bản nháp</h3>
              <p>Đây là bản dùng thử nên thông tin chưa được gửi tới cửa hàng. Khi kết nối hệ thống thật, bạn sẽ nhận xác nhận lịch hẹn tại đây.</p>
              <button onClick={() => setSubmitted(false)}>Tạo yêu cầu khác</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Họ và tên<input required name="name" placeholder="Ví dụ: Nguyễn An" /></label>
                <label>Số điện thoại<input required name="phone" inputMode="tel" placeholder="Nhập số liên hệ" /></label>
              </div>
              <div className="form-row">
                <label>Loại xe quan tâm
                  <select name="vehicle" defaultValue="">
                    <option value="" disabled>Chọn loại xe</option>
                    <option>Xe máy điện</option>
                    <option>Xe đạp điện</option>
                    <option>Chưa xác định</option>
                  </select>
                </label>
                <label>Ngân sách dự kiến
                  <select name="budget" defaultValue="">
                    <option value="" disabled>Chọn khoảng giá</option>
                    <option>Dưới 20 triệu</option>
                    <option>20–30 triệu</option>
                    <option>Trên 30 triệu</option>
                    <option>Cần tư vấn</option>
                  </select>
                </label>
              </div>
              <label>Nhu cầu chính<textarea name="message" rows={4} placeholder="Ví dụ: đi làm 20 km/ngày, cần xe dễ sạc tại nhà..." /></label>
              <label className="consent"><input required type="checkbox" /> <span>Tôi hiểu đây là biểu mẫu dùng thử và dữ liệu chưa được gửi đi.</span></label>
              <button className="button button-primary submit-button" type="submit">Tạo yêu cầu tư vấn <span>→</span></button>
            </form>
          )}
        </div>
      </section>

      <section className="faq section-shell">
        <div>
          <p className="eyebrow"><span /> CÂU HỎI THƯỜNG GẶP</p>
          <h2>Hiểu rõ trước khi <em>quyết định</em></h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>Giá trên website đã là giá bán thật chưa?<span>+</span></summary>
            <p>Chưa. Bản MVP đang dùng giá minh họa. Giá bán, ưu đãi và tồn kho sẽ được nhập từ danh sách chính thức của cửa hàng trước khi vận hành thật.</p>
          </details>
          <details>
            <summary>Tôi có thể đặt cọc hoặc thanh toán ngay không?<span>+</span></summary>
            <p>Chưa ở bản MVP. Chức năng giao dịch thật chỉ được mở sau khi chốt nhà cung cấp thanh toán, quy trình đối soát và hoàn thành kiểm tra bảo mật.</p>
          </details>
          <details>
            <summary>Website đã có đăng ký mua trả góp chưa?<span>+</span></summary>
            <p>Hiện tại chỉ tiếp nhận nhu cầu tư vấn. Luồng trả góp thật cần nhà cung cấp, điều kiện hồ sơ và nội dung pháp lý được cửa hàng phê duyệt.</p>
          </details>
          <details>
            <summary>Làm sao thay dữ liệu mẫu bằng sản phẩm thật?<span>+</span></summary>
            <p>Giai đoạn tiếp theo sẽ chuẩn hóa tệp Excel sản phẩm, kiểm tra dữ liệu rồi nhập vào hệ thống quản trị với bước xem trước và phê duyệt.</p>
          </details>
        </div>
      </section>

      <footer>
        <div className="footer-main">
          <a className="brand footer-brand" href="#top"><span className="brand-mark">Đ</span><span>ĐIỆN NHÀ<small>CỬA HÀNG MẪU</small></span></a>
          <p>Website MVP cho cửa hàng xe máy điện và xe đạp điện. Thương hiệu, địa chỉ và thông tin liên hệ sẽ được thay bằng dữ liệu thật.</p>
          <a className="button button-light" href="#consult">Bắt đầu tư vấn <span>↗</span></a>
        </div>
        <div className="footer-links">
          <div><strong>Khám phá</strong><a href="#products">Chọn xe</a><a href="#services">Dịch vụ</a><a href="#guide">Cách mua</a></div>
          <div><strong>Thông tin</strong><a href="#about">Về cửa hàng</a><a href="#consult">Đặt lịch</a><a href="#top">Chính sách (sắp có)</a></div>
          <div><strong>Liên hệ mẫu</strong><span>Địa chỉ: Chưa cập nhật</span><span>Điện thoại: Chưa cập nhật</span><span>Giờ mở cửa: Chưa cập nhật</span></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ĐIỆN NHÀ — BẢN MẪU MVP</span>
          <span>Thiết kế ưu tiên điện thoại • Dữ liệu minh họa</span>
        </div>
      </footer>
    </main>
  );
}
