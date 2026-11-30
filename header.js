/* =====================================================================
   HEADER DÙNG CHUNG CHO TOÀN BỘ WEBSITE
   Sửa menu / logo / thanh tìm kiếm / giỏ hàng ở ĐÂY MỘT LẦN DUY NHẤT,
   tất cả các trang (đã gắn <script src="header.js"></script>) sẽ tự đổi theo.
   Giao diện (CSS) của header nằm trong style.css, khối "HEADER GIỐNG WINECELLAR.VN".
   ===================================================================== */
/* Font Inter giống winecellar.vn (nạp cho mọi trang) */
(function(){
  if(document.querySelector('link[data-wc-inter]'))return;
  var l=document.createElement('link');l.rel='stylesheet';l.setAttribute('data-wc-inter','1');
  l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
  document.head.appendChild(l);
})();
document.write(`
<header id="header" class="header header-wc">
		<div class="header-wrapper">
			<div id="top-bar" class="header-top hide-for-sticky nav-dark flex-has-center">
				<div class="flex-row container">
					<div class="flex-col show-for-medium wc-topbar-m"><p>Xì Gà Vàng cam kết 100% xì gà nhập khẩu chính hãng từ châu Âu và Cuba. Hoàn tiền 100% nếu phát hiện hàng giả, hàng nhái. <a class="wc-topbar-more" href="ve-xi-ga-vang.html">Xem chi tiết</a></p></div>
					<div class="flex-col hide-for-medium flex-left"><ul class="nav nav-left medium-nav-center nav-small nav-divided"></ul></div>
					<div class="flex-col hide-for-medium flex-center">
						<ul class="nav nav-center nav-small nav-divided">
							<li class="html custom html_topbar_left"><p>Xì Gà Vàng cam kết 100% xì gà nhập khẩu chính hãng từ châu Âu và Cuba. Hoàn tiền 100% nếu phát hiện hàng giả, hàng nhái. <a class="wc-topbar-more" href="ve-xi-ga-vang.html">Xem chi tiết</a></p></li>
						</ul>
					</div>
					<div class="flex-col hide-for-medium flex-right">
						<ul class="nav top-bar-nav nav-right nav-small nav-divided">
							<li class="menu-item wpml-ls-item"><a href="#" class="nav-top-link"><svg class="wpml-ls-flag" width="16" height="11" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="8"/></svg><span class="wpml-ls-native">English</span></a></li>
							<li class="menu-item wpml-ls-item"><a href="#" class="nav-top-link"><svg class="wpml-ls-flag" width="16" height="11" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#da251d"/><polygon points="15,4 16.76,9.42 22.46,9.42 17.85,12.77 19.61,18.19 15,14.84 10.39,18.19 12.15,12.77 7.54,9.42 13.24,9.42" fill="#ff0"/></svg><span class="wpml-ls-native">Tiếng Việt</span></a></li>
						</ul>
					</div>
				</div>
			</div>
			<div id="masthead" class="header-main hide-for-sticky nav-dark">
				<div class="header-inner flex-row container logo-left medium-logo-center" role="navigation">
					<!-- Logo -->
          <div id="logo" class="flex-col logo">
            
<!-- Header logo -->
<a href="index.html" title="Xì Gà Vàng - Chất lượng hàng đầu, được đảm bảo uy tín. Các chuyên gia chia sẽ những trải nhiệm hay giúp bạn nâng tầm bản thân" rel="home">
		<img width="400" height="340" src="xi-ga-vang-logo.webp" class="header_logo header-logo" alt="Xì Gà Vàng"><img width="400" height="340" src="xi-ga-vang-logo.webp" class="header-logo-dark" alt="Xì Gà Vàng"></a>
          </div>

          
					<!-- Mobile Left Elements -->
          <div class="flex-col show-for-medium flex-left">
            <ul class="mobile-nav nav nav-left">
              <li class="header-search has-icon"><a href="#" class="wc-msearch-toggle is-small" aria-label="Tìm kiếm"><i class="icon-search"></i></a></li>
            </ul>
          </div>

          <!-- Left Elements -->
					<div class="flex-col hide-for-medium flex-left flex-grow">
						<ul class="header-nav header-nav-main nav nav-left nav-size-large">
							<li class="header-search-form search-form html relative has-icon">
								<div class="header-search-form-wrapper">
									<div class="searchform-wrapper ux-search-box relative form-flat is-normal"><form role="search" method="get" class="searchform" action="#">
										<div class="flex-row relative">
											<div class="flex-col flex-grow">
												<label class="screen-reader-text" for="woocommerce-product-search-field-0">Tìm kiếm:</label>
												<input type="search" id="woocommerce-product-search-field-0" class="search-field mb-0" value="" name="s">
												<input type="hidden" name="post_type" value="product">
											</div>
											<div class="flex-col">
												<button type="submit" value="Search" class="ux-search-submit submit-button secondary button icon mb-0" aria-label="Gửi"><i class="icon-search"></i></button>
											</div>
										</div>
										<div class="live-search-results text-left z-top"></div>
									</form></div>
								</div>
								<div class="wc-search-tags"><a href="tag-ban-xi-ga-ha-noi.html">bán xì gà hà nội</a><a href="tag-ban-xi-ga-uy-tin.html">bán xì gà uy tín</a><a href="tag-cua-hang-ban-xi-ga.html">cửa hàng bán xì gà</a><a href="tag-dia-chi-ban-xi-ga.html">địa chỉ bán xì gà</a><a href="tag-mua-xi-ga-o-tphcm.html">mua xì gà ở tphcm</a></div>
							</li>
						</ul>
					</div>
					<!-- Right Elements -->
					<div class="flex-col hide-for-medium flex-right">
						<ul class="header-nav header-nav-main nav nav-right nav-size-large">
							<li class="cart-item has-icon has-dropdown">
<div class="header-button">
<a href="gio-hang.html" title="Giỏ hàng" class="header-cart-link icon primary button round is-small">


<span class="header-cart-title">
   Giỏ hàng     </span>

    <i class="icon-shopping-bag" data-icon-label="0">
  </i>
  </a>
</div>
 <ul class="nav-dropdown nav-dropdown-default">
    <li class="html widget_shopping_cart">
      <div class="widget_shopping_cart_content">
        

	<p class="woocommerce-mini-cart__empty-message">Chưa có sản phẩm nào trong giỏ hàng.</p>


      </div>
    </li>
     </ul>

</li>
						</ul>
					</div>
					<!-- Mobile Right Elements -->
          <div class="flex-col show-for-medium flex-right">
            <ul class="mobile-nav nav nav-right ">
              <li class="cart-item has-icon">

<div class="header-button">      <a href="gio-hang.html" class="header-cart-link nav-top-link icon primary button round is-small" title="Giỏ hàng">
  
    <i class="icon-shopping-bag" data-icon-label="0">
  </i>
  </a>
</div>

  <!-- Cart Sidebar Popup -->
  <div id="cart-popup" class="mfp-hide widget_shopping_cart">
  <div class="cart-popup-inner inner-padding">
      <div class="cart-popup-title text-center">
          <h4 class="uppercase">Giỏ hàng</h4>
          <div class="is-divider"></div>
      </div>
      <div class="widget_shopping_cart_content">
          

	<p class="woocommerce-mini-cart__empty-message">Chưa có sản phẩm nào trong giỏ hàng.</p>


      </div>
             <div class="cart-sidebar-content relative"></div>  </div>
  </div>

</li>
            </ul>
          </div>

				</div>
			</div>
			<div id="wide-nav" class="header-bottom wide-nav nav-dark flex-has-center hide-for-medium">
				<div class="flex-row container">
					<div class="flex-col hide-for-medium flex-center">
						<ul class="nav header-nav header-bottom-nav nav-center nav-size-medium">
							<li class="menu-item wc-home active"><a href="index.html" class="nav-top-link" aria-label="Trang chủ"><svg class="wc-home-icon" width="21" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6 1.5 11.9l1.3 1.5L4 12.3V21h6.2v-6h3.6v6H20v-8.7l1.2 1.1 1.3-1.5z"/></svg><span class="wc-home-label">Home</span></a></li>
							<li class="menu-item wc-mega"><a href="danh-muc-xi-ga-tong-hop.html" class="nav-top-link">Xì gà<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Cuba</span></div><ul><li><a href="danh-muc-xi-ga-cu-ba-cohiba.html">Cohiba</a></li><li><a href="danh-muc-xi-ga-cu-ba-h-upmann.html">H.Upmann</a></li><li><a href="danh-muc-xi-ga-cu-ba-bolivar.html">Bolivar</a></li><li><a href="danh-muc-xi-ga-cu-ba-juan-lopez.html">Juan Lopez</a></li><li><a href="danh-muc-xi-ga-cu-ba-montecristo.html">Montecristo</a></li><li><a href="danh-muc-xi-ga-cu-ba-hoyo-de-monterrey.html">Hoyo De Monterrey</a></li><li><a href="danh-muc-xi-ga-cu-ba-por-larranaga.html">Por Larranaga</a></li><li><a href="danh-muc-xi-ga-cu-ba-ramon-allones.html">Ramon Allones</a></li><li><a href="danh-muc-xi-ga-cu-ba-trinidad.html">Trinidad</a></li><li><a href="danh-muc-xi-ga-cu-ba-partagas.html">Partagas</a></li><li><a href="danh-muc-xi-ga-cu-ba-romeo-y-julieta.html">Romeo Y Julieta</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-cu-ba.html">Tất cả Xì Gà Cuba</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Việt Nam</span></div><ul><li><a href="danh-muc-xi-ga-viet-nam-hanos.html">Hanos</a></li><li><a href="danh-muc-xi-ga-viet-nam-lotus.html">Lotus</a></li><li><a href="danh-muc-xi-ga-viet-nam-vinaboss.html">Vinaboss</a></li><li><a href="danh-muc-xi-ga-viet-nam-neonlis.html">Neonlis</a></li><li><a href="danh-muc-xi-ga-viet-nam-monte-calo.html">Monte Calo</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-viet-nam.html">Tất cả Xì Gà Việt Nam</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Tổng Hợp</span></div><ul><li><a href="danh-muc-xi-ga-tong-hop-xi-ga-dieu-le.html">Xì Gà Điếu Lẻ</a></li><li><a href="danh-muc-xi-ga-tong-hop-xi-ga-mini.html">Xì Gà Mini</a></li><li><a href="danh-muc-xi-ga-tong-hop-xi-ga-gia-re.html">Xì Gà Giá Rẻ</a></li><li><a href="danh-muc-xi-ga-tong-hop-xi-ga-non-cuba.html">Xì Gà Non Cuba</a></li><li><a href="danh-muc-xi-ga-tong-hop-cigar-dat-vang.html">Cigar Dát Vàng</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-tong-hop.html">Tất cả Xì Gà Tổng Hợp</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Nicaragua</span></div><ul><li><a href="danh-muc-xi-ga-nicaragua-oliva.html">Oliva</a></li><li><a href="danh-muc-xi-ga-nicaragua-bossner.html">Bossner</a></li><li><a href="danh-muc-xi-ga-nicaragua-my-father.html">My Father</a></li><li><a href="danh-muc-xi-ga-nicaragua-padron.html">Padron</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-nicaragua.html">Tất cả Xì Gà Nicaragua</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Dominican</span></div><ul><li><a href="danh-muc-xi-ga-dominican-arturo-fuente.html">Arturo Fuente</a></li><li><a href="danh-muc-xi-ga-dominican-davidoff.html">Davidoff</a></li><li><a href="danh-muc-xi-ga-dominican-don-diego.html">Don Diego</a></li><li><a href="danh-muc-xi-ga-dominican-principes.html">Principes</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-dominican.html">Tất cả Xì Gà Dominican</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Xì Gà Honduras</span></div><ul><li><a href="danh-muc-xi-ga-honduras-camacho.html">Camacho</a></li><li><a href="danh-muc-xi-ga-honduras-maya-selva.html">Maya Selva</a></li><li><a href="danh-muc-xi-ga-honduras-leaf-by-oscar.html">Leaf by Oscar</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-honduras.html">Tất cả Xì Gà Honduras</a></li></ul></div></div></div></li>
							<li class="menu-item wc-mega wc-mega-sm"><a href="danh-muc-xi-ga-cu-ba.html" class="nav-top-link">Xì gà Cuba<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Thương hiệu nổi bật</span></div><ul><li><a href="danh-muc-xi-ga-cu-ba-cohiba.html">Cohiba</a></li><li><a href="danh-muc-xi-ga-cu-ba-montecristo.html">Montecristo</a></li><li><a href="danh-muc-xi-ga-cu-ba-romeo-y-julieta.html">Romeo Y Julieta</a></li><li><a href="danh-muc-xi-ga-cu-ba-partagas.html">Partagas</a></li><li><a href="danh-muc-xi-ga-cu-ba-h-upmann.html">H.Upmann</a></li><li><a href="danh-muc-xi-ga-cu-ba-bolivar.html">Bolivar</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-cu-ba.html">Tất cả xì gà Cuba</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Thương hiệu khác</span></div><ul><li><a href="danh-muc-xi-ga-cu-ba-hoyo-de-monterrey.html">Hoyo De Monterrey</a></li><li><a href="danh-muc-xi-ga-cu-ba-juan-lopez.html">Juan Lopez</a></li><li><a href="danh-muc-xi-ga-cu-ba-por-larranaga.html">Por Larranaga</a></li><li><a href="danh-muc-xi-ga-cu-ba-ramon-allones.html">Ramon Allones</a></li><li><a href="danh-muc-xi-ga-cu-ba-trinidad.html">Trinidad</a></li></ul></div></div></div></li>
							<li class="menu-item wc-mega wc-mega-sm"><a href="danh-muc-xi-ga-viet-nam.html" class="nav-top-link">Xì gà Việt Nam<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Thương hiệu</span></div><ul><li><a href="danh-muc-xi-ga-viet-nam-hanos.html">Hanos</a></li><li><a href="danh-muc-xi-ga-viet-nam-lotus.html">Lotus</a></li><li><a href="danh-muc-xi-ga-viet-nam-vinaboss.html">Vinaboss</a></li><li><a href="danh-muc-xi-ga-viet-nam-neonlis.html">Neonlis</a></li><li><a href="danh-muc-xi-ga-viet-nam-monte-calo.html">Monte Calo</a></li><li class="wc-mega-all"><a href="danh-muc-xi-ga-viet-nam.html">Tất cả xì gà Việt Nam</a></li></ul></div></div></div></li>
							<li class="menu-item wc-mega wc-mega-sm"><a href="kien-thuc-xi-ga.html" class="nav-top-link">Kiến thức<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Kiến thức</span></div><ul><li><a href="kien-thuc-xi-ga.html">Kiến Thức Xì Gà</a></li><li><a href="kien-thuc-ruou.html">Kiến Thức Rượu</a></li><li><a href="category-tin-tuc.html">Tin Tức</a></li></ul></div></div></div></li>
							<li class="menu-item wc-mega wc-mega-sm"><a href="danh-muc-phu-kien-xi-ga.html" class="nav-top-link">Phụ kiện<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Phụ Kiện Xì Gà</span></div><ul><li><a href="danh-muc-phu-kien-xi-ga-bat-lua.html">Bật Lửa Xì Gà</a></li><li><a href="danh-muc-phu-kien-xi-ga-dao-cat.html">Dao Cắt Xì Gà</a></li><li><a href="danh-muc-phu-kien-xi-ga-tau-xi-ga.html">Tẩu Xì Gà</a></li><li><a href="danh-muc-phu-kien-xi-ga-gat-tan.html">Gạt Tàn Xì Gà</a></li><li><a href="danh-muc-phu-kien-xi-ga-bao-da.html">Bao Da – Ống Đựng Xì Gà</a></li><li><a href="danh-muc-phu-kien-xi-ga-tu-hop-giu-am.html">Tủ – Hộp Giữ Ẩm Xì Gà</a></li><li class="wc-mega-all"><a href="danh-muc-phu-kien-xi-ga.html">Tất cả phụ kiện</a></li></ul></div></div></div></li>
							<li class="menu-item wc-mega wc-mega-sm"><a href="ve-xi-ga-vang.html" class="nav-top-link">Giới thiệu<i class="icon-angle-down"></i></a><div class="wc-mega-panel"><div class="wc-mega-row"><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Về Xì Gà Vàng</span></div><ul><li><a href="ve-xi-ga-vang.html">Về Xigavang</a></li><li><a href="khach-hang-noi-ve-chung-toi.html">Những Chia Sẻ Từ Khách Hàng</a></li><li><a href="tuyen-dung-xi-ga-vang.html">Tuyển Dụng</a></li></ul></div><div class="wc-mega-col"><div class="wc-mega-title"><svg class="wc-mega-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c59949" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 19.8 17.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L6.2 22.8a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4z" transform="translate(-.6 -2.2) scale(.97)"/><path d="m15.6 7.4 3 3"/><path d="m9.6 13.4 3 3" /><path d="M16 2.5c.9.9.9 1.7 0 2.6M19 1.5c.9.9.9 1.7 0 2.6" stroke-width="1.3"/></svg><span>Chính sách</span></div><ul><li><a href="chinh-sach-giao-hang.html">Chính Sách Giao Hàng</a></li><li><a href="huong-dan-thanh-toan.html">Hướng Dẫn Thanh Toán</a></li><li><a href="chinh-sach-bao-mat.html">Chính Sách Bảo Mật</a></li></ul></div></div></div></li>

						</ul>
					</div>
				</div>
			</div>
			<div class="header-bottom wide-nav nav-dark show-for-medium wc-mobile-bar">
				<div class="flex-row container">
					<div class="flex-col show-for-medium flex-grow">
						<ul class="nav header-bottom-nav nav-center mobile-nav nav-size-medium">
							<li class="nav-icon has-icon">
  <div class="header-button">		<a href="#" data-wc-menu="1" class="icon primary button round is-small" aria-label="Menu" aria-expanded="false">

		  <i class="icon-menu"></i>
		  		</a>
	 </div> </li>
							<li class="menu-item wc-mlink"><a href="danh-muc-xi-ga-cu-ba.html" class="nav-top-link" data-mdrop="cuba">Xì gà Cuba</a></li>
							<li class="menu-item wc-mlink"><a href="danh-muc-xi-ga-viet-nam.html" class="nav-top-link" data-mdrop="vn">Xì gà Việt Nam</a></li>
							<li class="menu-item wc-mlink"><a href="danh-muc-xi-ga-cu-ba-cohiba.html" class="nav-top-link" data-mdrop="cohiba">Xì gà Cohiba</a></li>
						</ul>
					</div>
				</div>
			</div>
			<div class="show-for-medium wc-msearch"><div class="container"><ul class="nav mobile-nav"><li class="header-search-form search-form html relative has-icon">
	<div class="header-search-form-wrapper">
		<div class="searchform-wrapper ux-search-box relative is-normal"><form role="search" method="get" class="searchform" action="#">
	<div class="flex-row relative">
						<div class="flex-col flex-grow">
			<label class="screen-reader-text" for="woocommerce-product-search-field-m">Tìm kiếm:</label>
			<input type="search" id="woocommerce-product-search-field-m" class="search-field mb-0" value="" name="s">
			<input type="hidden" name="post_type" value="product">
					</div>
		<div class="flex-col">
			<button type="submit" value="Search" class="ux-search-submit submit-button secondary button  icon mb-0" aria-label="Gửi">
				<i class="icon-search"></i>			</button>
		</div>
	</div>
	<div class="live-search-results text-left z-top"></div>
</form>
</div>	</div>
</li></ul></div></div>
			<div class="header-bg-container fill"><div class="header-bg-image fill"></div><div class="header-bg-color fill"></div></div>
		</div>
	</header>

<div id="main-menu" class="mobile-sidebar no-scrollbar mfp-hide">

	
	<div class="sidebar-menu no-scrollbar text-center">

		
					<ul class="nav nav-sidebar nav-vertical nav-uppercase nav-anim" data-tab="1">
				<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-2560"><a href="#">Xì Gà</a>
<ul class="sub-menu nav-sidebar-ul children">
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1325"><a href="danh-muc-xi-ga-cu-ba.html">Xì Gà Cuba</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1348"><a href="danh-muc-xi-ga-cu-ba-cohiba.html">Cohiba</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1349"><a href="danh-muc-xi-ga-cu-ba-h-upmann.html">H.Upmann</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1347"><a href="danh-muc-xi-ga-cu-ba-bolivar.html">Bolivar</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1350"><a href="danh-muc-xi-ga-cu-ba-juan-lopez.html">Juan Lopez</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1351"><a href="danh-muc-xi-ga-cu-ba-montecristo.html">Montecristo</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-2677"><a href="danh-muc-xi-ga-cu-ba-hoyo-de-monterrey.html">Hoyo De Monterrey</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-2678"><a href="danh-muc-xi-ga-cu-ba-por-larranaga.html">Por Larranaga</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-2679"><a href="danh-muc-xi-ga-cu-ba-ramon-allones.html">Ramon Allones</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1411"><a href="danh-muc-xi-ga-cu-ba-trinidad.html">Trinidad</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1352"><a href="danh-muc-xi-ga-cu-ba-partagas.html">Partagas</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1353"><a href="danh-muc-xi-ga-cu-ba-romeo-y-julieta.html">Romeo Y Julieta</a></li>
	</ul>
</li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1330"><a href="danh-muc-xi-ga-viet-nam.html">Xì Gà Việt Nam</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1365"><a href="danh-muc-xi-ga-viet-nam-hanos.html">Hanos</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1366"><a href="danh-muc-xi-ga-viet-nam-lotus.html">Lotus</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1367"><a href="danh-muc-xi-ga-viet-nam-vinaboss.html">Vinaboss</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1368"><a href="danh-muc-xi-ga-viet-nam-neonlis.html">Neonlis</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-8653"><a href="danh-muc-xi-ga-viet-nam-monte-calo.html">Monte Calo</a></li>
	</ul>
</li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1328"><a href="danh-muc-xi-ga-tong-hop.html">Xì Gà Tổng Hợp</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1399"><a href="danh-muc-xi-ga-tong-hop-xi-ga-dieu-le.html">Xì Gà Điếu Lẻ</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1400"><a href="danh-muc-xi-ga-tong-hop-xi-ga-mini.html">Xì Gà Mini</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-2680"><a href="danh-muc-xi-ga-tong-hop-xi-ga-gia-re.html">Xì Gà Giá Rẻ</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1401"><a href="danh-muc-xi-ga-tong-hop-xi-ga-non-cuba.html">Xì Gà Non Cuba</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-2544"><a href="danh-muc-xi-ga-tong-hop-cigar-dat-vang.html">Cigar Dát Vàng</a></li>
	</ul>
</li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1329"><a href="danh-muc-xi-ga-nicaragua.html">Xì Gà Nicaragua</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1363"><a href="danh-muc-xi-ga-nicaragua-oliva.html">Oliva</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1361"><a href="danh-muc-xi-ga-nicaragua-bossner.html">Bossner</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1362"><a href="danh-muc-xi-ga-nicaragua-my-father.html">My Father</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1364"><a href="danh-muc-xi-ga-nicaragua-padron.html">Padron</a></li>
	</ul>
</li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1326"><a href="danh-muc-xi-ga-dominican.html">Xì Gà Dominican</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1354"><a href="danh-muc-xi-ga-dominican-arturo-fuente.html">Arturo Fuente</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1355"><a href="danh-muc-xi-ga-dominican-davidoff.html">Davidoff</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1356"><a href="danh-muc-xi-ga-dominican-don-diego.html">Don Diego</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1357"><a href="danh-muc-xi-ga-dominican-principes.html">Principes</a></li>
	</ul>
</li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1327"><a href="danh-muc-xi-ga-honduras.html">Xì Gà Honduras</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1358"><a href="danh-muc-xi-ga-honduras-camacho.html">Camacho</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1359"><a href="danh-muc-xi-ga-honduras-maya-selva.html">Maya Selva</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1360"><a href="danh-muc-xi-ga-honduras-leaf-by-oscar.html">Leaf by Oscar</a></li>
	</ul>
</li>
</ul>
</li>
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-4541"><a href="#">Kiến Thức</a>
<ul class="sub-menu nav-sidebar-ul children">
	<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-6280"><a href="kien-thuc-xi-ga.html">Kiến Thức Xì Gà</a></li>
	<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-6281"><a href="kien-thuc-ruou.html">Kiến Thức Rượu</a></li>
	<li class="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-4542"><a href="category-tin-tuc.html">Tin Tức</a></li>
</ul>
</li>
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-2562"><a href="#">Phụ Kiện</a>
<ul class="sub-menu nav-sidebar-ul children">
	<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-has-children menu-item-1342"><a href="danh-muc-phu-kien-xi-ga.html">Phụ Kiện Xì Gà</a>
	<ul class="sub-menu nav-sidebar-ul">
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-3177"><a href="danh-muc-phu-kien-xi-ga-bat-lua.html">Bật Lửa Xì Gà</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-3178"><a href="danh-muc-phu-kien-xi-ga-dao-cat.html">Dao Cắt Xì Gà</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-1344"><a href="danh-muc-phu-kien-xi-ga-tau-xi-ga.html">Tẩu Xì Gà</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-3179"><a href="danh-muc-phu-kien-xi-ga-gat-tan.html">Gạt Tàn Xì Gà</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-3176"><a href="danh-muc-phu-kien-xi-ga-bao-da.html">Bao Da – Ống Đựng Xì Gà</a></li>
		<li class="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-3180"><a href="danh-muc-phu-kien-xi-ga-tu-hop-giu-am.html">Tủ – Hộp Giữ Ẩm Xì Gà</a></li>
	</ul>
</li>
</ul>
</li>
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-1323"><a href="#">Giới Thiệu</a>
<ul class="sub-menu nav-sidebar-ul children">
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1324"><a href="ve-xi-ga-vang.html">Về Xigavang</a></li>
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-4848"><a href="khach-hang-noi-ve-chung-toi.html">Những Chia Sẻ Từ Khách Hàng</a></li>
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1385"><a href="chinh-sach-giao-hang.html">Chính Sách Giao Hàng</a></li>
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-1384"><a href="huong-dan-thanh-toan.html">Hướng Dẫn Thanh Toán</a></li>
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-4278"><a href="tuyen-dung-xi-ga-vang.html">Tuyển Dụng</a></li>
	<li class="menu-item menu-item-type-post_type menu-item-object-page menu-item-privacy-policy menu-item-1386"><a href="chinh-sach-bao-mat.html">Chính Sách Bảo Mật</a></li>
</ul>
</li>
			</ul>
		
		
	</div>

	
</div>
`);

/* Tự đánh dấu mục menu của trang đang xem */
(function () {
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var nav = document.querySelector('#wide-nav .header-bottom-nav');
  if (!nav) return;
  var items = nav.querySelectorAll(':scope > li');
  var matched = false;
  items.forEach(function (li) {
    li.classList.remove('active', 'current-menu-item');
    var links = li.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var h = (links[i].getAttribute('href') || '').split('#')[0].split('?')[0].split('/').pop().toLowerCase();
      if (h && h === file) { li.classList.add('active'); matched = true; break; }
    }
  });
  if (!matched && (file === 'index.html' || file === '')) {
    var home = nav.querySelector('.wc-home'); if (home) home.classList.add('active');
  }
})();

/* Mobile: bấm biểu tượng kính lúp để sổ/đóng ô tìm kiếm xuống */
(function () {
  var box = document.querySelector('.wc-msearch');
  if (!box) return;
  function setSearch(v) {
    box.classList.toggle('is-open', v);
    document.body.classList.toggle('wc-search-open', v);
    var t = document.querySelector('.wc-msearch-toggle');
    if (t) t.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) {
      /* đưa về đầu trang để thanh tìm kiếm hiện ngay dưới thanh menu */
      if (window.pageYOffset > 0) window.scrollTo(0, 0);
      var i = box.querySelector('input[type=search]');
      if (i) setTimeout(function () { try { i.focus(); } catch (e) {} }, 50);
    }
  }
  /* bắt ở giai đoạn capture để JS của theme không chen vào được */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.wc-msearch-toggle');
    if (t) { e.preventDefault(); e.stopPropagation(); setSearch(!box.classList.contains('is-open')); }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSearch(false); });
})();

/* Chỉ thanh menu (thanh dưới cùng của header) dính khi cuộn; thanh thông báo + thanh đỏ cuộn đi bình thường */
(function () {
  function makeSticky(el) {
    if (!el) return;
    var ph = document.createElement('div');
    ph.className = 'wc-sticky-ph';
    el.parentNode.insertBefore(ph, el);
    function visible() { return el.offsetParent !== null || getComputedStyle(el).position === 'fixed'; }
    function update() {
      if (!visible()) { el.classList.remove('wc-stuck'); ph.style.height = '0'; return; }
      var top = ph.getBoundingClientRect().top;
      if (top <= 0 && !el.classList.contains('wc-stuck')) { ph.style.height = el.offsetHeight + 'px'; el.classList.add('wc-stuck'); }
      else if (top > 0 && el.classList.contains('wc-stuck')) { el.classList.remove('wc-stuck'); ph.style.height = '0'; }
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
  makeSticky(document.getElementById('wide-nav'));
  makeSticky(document.querySelector('.wc-mobile-bar'));
})();


/* Mobile: menu trượt từ trái sang (giống winecellar.vn). Tự dựng danh sách sạch,
   KHÔNG dùng class của Flatsome để JS của theme không chen vào. */
(function () {
  var src = document.getElementById('main-menu');
  var srcUl = src && src.querySelector('ul.nav-sidebar');
  if (!srcUl) return;
  function clean(li) {
    var a = li.querySelector(':scope > a');
    var out = document.createElement('li');
    var link = document.createElement('a');
    link.setAttribute('href', a.getAttribute('href') || '#');
    link.appendChild(document.createTextNode(a.textContent.replace(/\s+/g, ' ').trim()));
    out.appendChild(link);
    var sub = li.querySelector(':scope > ul');
    if (sub) {
      var ul = document.createElement('ul');
      [].forEach.call(sub.children, function (c) { if (c.tagName === 'LI') ul.appendChild(clean(c)); });
      if (ul.children.length) out.appendChild(ul);
    }
    return out;
  }
  var items = [].slice.call(srcUl.children).filter(function (x) { return x.tagName === 'LI'; }).map(clean);
  var list = document.createElement('ul'); list.className = 'wc-d-list';
  var home = document.createElement('li'); home.className = 'wc-d-home';
  home.innerHTML = '<a href="index.html"><svg width="18" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6 1.5 11.9l1.3 1.5L4 12.3V21h6.2v-6h3.6v6H20v-8.7l1.2 1.1 1.3-1.5z"/></svg>Trang chủ</a>';
  list.appendChild(home);
  items.forEach(function (li, idx) {
    list.appendChild(li);
    if (idx === 0) {
      /* tách Xì Gà Cuba / Xì Gà Việt Nam ra cấp ngoài, đồng bộ với menu máy tính */
      ['danh-muc-xi-ga-cu-ba.html', 'danh-muc-xi-ga-viet-nam.html'].forEach(function (h) {
        var a = li.querySelector(':scope > ul > li > a[href="' + h + '"]');
        if (a) list.appendChild(a.parentNode.cloneNode(true));
      });
    }
  });
  var drawer = document.createElement('div'); drawer.className = 'wc-drawer'; drawer.id = 'wc-drawer';
  drawer.innerHTML = '<div class="wc-d-search"><form role="search" action="index.html" method="get"><input type="search" name="s" aria-label="Tìm kiếm"><button type="submit" aria-label="Tìm"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button></form></div>';
  drawer.appendChild(list);
  [].forEach.call(drawer.querySelectorAll('li'), function (li) {
    if (!li.querySelector(':scope > ul')) return;
    li.classList.add('wc-d-has');
    var a = li.querySelector(':scope > a');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wc-d-tg'; b.setAttribute('aria-label', 'Mở rộng');
    a.appendChild(b);
    a.addEventListener('click', function (e) {
      if (e.target === b || a.getAttribute('href') === '#') { e.preventDefault(); li.classList.toggle('is-open'); }
    });
  });
  var ov = document.createElement('div'); ov.className = 'wc-d-overlay';
  var cl = document.createElement('button'); cl.type = 'button'; cl.className = 'wc-d-close'; cl.setAttribute('aria-label', 'Đóng'); cl.innerHTML = '&times;';
  document.body.appendChild(ov); document.body.appendChild(drawer); document.body.appendChild(cl);
  src.parentNode.removeChild(src);   /* bỏ menu gốc của Flatsome */
  function setOpen(v) { document.body.classList.toggle('wc-drawer-open', v); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-wc-menu]');
    if (t) { e.preventDefault(); e.stopPropagation(); setOpen(!document.body.classList.contains('wc-drawer-open')); }
  }, true);
  ov.addEventListener('click', function () { setOpen(false); });
  cl.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();


/* Điện thoại: 3 mục Xì gà Cuba / Việt Nam / Cohiba trên thanh menu, bấm sổ xuống danh sách thương hiệu
   (lấy từ menu máy tính; Cohiba dùng các trang Cohiba có sẵn). */
(function(){
  var bar=document.querySelector('.wc-mobile-bar'); if(!bar) return;
  function fromDesktop(href){
    var a=document.querySelector('.header-nav li.wc-mega > a[href="'+href+'"]'); if(!a) return [];
    var seen={},out=[],all=null;
    [].forEach.call(a.parentNode.querySelectorAll('.wc-mega-panel li a'),function(x){
      var u=x.getAttribute('href'); if(seen[u]) return; seen[u]=1;
      var item=[u,x.textContent.trim()];
      if(x.parentNode.classList.contains('wc-mega-all')) all=item; else out.push(item);
    });
    if(all) out.push(all); return out;
  }
  var data={
    cuba:fromDesktop('danh-muc-xi-ga-cu-ba.html'),
    vn:fromDesktop('danh-muc-xi-ga-viet-nam.html'),
    cohiba:[['danh-muc-xi-ga-cu-ba-cohiba-siglo-6.html','Cohiba Siglo 6'],['danh-muc-xi-ga-cu-ba-cohiba.html','Tất cả xì gà Cohiba']]
  };
  var panel=document.createElement('div'); panel.className='wc-mdrop'; panel.hidden=true; bar.appendChild(panel);
  var cur=null;
  function reflow(){window.dispatchEvent(new Event('resize'));}
  function close(){var was=!panel.hidden;panel.hidden=true;bar.classList.remove('has-drop');cur=null;if(was)reflow();[].forEach.call(bar.querySelectorAll('[data-mdrop]'),function(a){a.classList.remove('is-on')});}
  [].forEach.call(bar.querySelectorAll('[data-mdrop]'),function(a){
    a.addEventListener('click',function(e){
      var k=a.getAttribute('data-mdrop'); if(!data[k]||!data[k].length) return;
      e.preventDefault();
      if(cur===k){close();return;}
      close(); cur=k; a.classList.add('is-on');
      panel.innerHTML='<ul>'+data[k].map(function(i){return '<li><a href="'+i[0]+'">'+i[1]+'</a></li>';}).join('')+'</ul>';
      panel.hidden=false;bar.classList.add('has-drop');reflow();
    });
  });
  document.addEventListener('click',function(e){ if(cur && !bar.contains(e.target)) close(); });
})();


/* Ô tìm kiếm: chữ gợi ý "Tìm kiếm..." tự gõ rồi xóa, lặp lại (dừng khi khách bấm vào ô / đang gõ) */
(function(){
  var TXT='Tìm kiếm...';
  var inputs=document.querySelectorAll('#masthead input.search-field, .wc-msearch input.search-field');
  if(!inputs.length) return;
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(inputs,function(inp){
    var i=0,dir=1,t=null,paused=false;
    function show(s){inp.setAttribute('placeholder',s);}
    function tick(){
      if(paused||inp.value){t=setTimeout(tick,400);return;}
      var wait=dir>0?110:55;
      i+=dir;
      if(i>=TXT.length){i=TXT.length;dir=-1;wait=1400;}
      else if(i<=0){i=0;dir=1;wait=450;}
      show(TXT.slice(0,i)||'\u00a0');
      t=setTimeout(tick,wait);
    }
    inp.addEventListener('focus',function(){paused=true;show('Tìm kiếm');});
    inp.addEventListener('blur',function(){paused=false;i=0;dir=1;});
    if(still){show('Tìm kiếm');return;}
    show('\u00a0'); t=setTimeout(tick,500);
  });
})();
