

function Footer() {
  const customerCare = [
    "Help Center",
    "How to Buy",
    "Corporate & Bulk Purchasing",
    "Returns & Refunds",
    "Contact Us",
    "Purchase Protection",
    "Daraz Pick up Points",
  ];

  const darazLinks = [
    "About Us",
    "Digital Payments",
    "Daraz Donates",
    "Daraz Blog",
    "Terms & Conditions",
    "Privacy Policy",
    "NTN Number : 40211218-6",
    "STRN Number : 1700401211818",
    "Online Shopping App",
    "Online Grocery Shopping",
    "Daraz Exclusive",
    "Daraz University",
    "Sell on Daraz",
    "Join Daraz Affiliate Program",
  ];

  const paymentMethods = [
    {
      id: 1,
      image: "/images/cash-on-delivery.png",
    },
    {
      id: 2,
      image: "/images/visa.png",
    },
    {
      id: 3,
      image: "/images/mastercard.png",
    },
    {
      id: 4,
      image: "/images/easypaisa.png",
    },
    {
      id: 5,
      image: "/images/daraz-wallet.png",
    },
    {
      id: 6,
      image: "/images/jazzcash.png",
    },
    {
      id: 7,
      image: "/images/unionpay.png",
    },
    {
      id: 8,
      image: "/images/hbl.png",
    },
    {
      id: 9,
      image: "/images/easy-monthly.png",
    },
  ];

  return (
    <footer data-aos="fade-up" data-aos-delay="400">
      {/* TOP FOOTER */}

      <div className="bg-gray-100 py-8 sm:py-10">
        <div className="w-full px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* CUSTOMER CARE */}

            <div>
              <h3 className="text-blue-900 text-lg sm:text-xl font-normal mb-3">
                Customer Care
              </h3>

              <div className="flex flex-col gap-1">
                {customerCare.map((item, index) => (
                  <a
                    href="#"
                    key={index}
                    className="text-blue-900 font-medium sm:text-xs leading-3 transition-all duration-300 hover:text-orange-500 hover:translate-x-1 hover:underline"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* DARAZ */}

            <div>
              <h3 className="text-blue-900 text-lg sm:text-xl font-normal mb-3">
                Daraz
              </h3>

              <div className="flex flex-col gap-1">
                {darazLinks.map((item, index) => (
                  <a
                    href="#"
                    key={index}
                    className="text-blue-900 font-medium sm:text-xs leading-3 transition-all duration-300 hover:text-orange-500 hover:translate-x-1 hover:underline"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* DOWNLOAD APP */}

            <div className="lg:col-span-2">
              <div className="flex items-start gap-5">
                {/* Daraz App Icon */}

                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 hover:scale-105 hover:shadow-md">
                  <img
                    src="/images/daraz-app-icon.png"
                    alt="Daraz App"
                    className="w-10 h-10 object-contain"
                  />
                </div>

                {/* Happy Shopping Text */}

                <div className="shrink-0">
                  <h3 className="text-orange-500 text-xl sm:text-lg font-normal whitespace-nowrap transition-colors duration-300 hover:text-orange-600">
                    Happy Shopping
                  </h3>

                  <p className="text-blue-900 text-lg font-medium sm:text-sm whitespace-nowrap">
                    Download App
                  </p>
                </div>

                {/* App Store Buttons */}

                <div className="flex flex-col gap-3">
                  {/* First Row */}

                  <div className="md:flex items-center gap-3">
                    <img
                      src="/images/app-store.png"
                      alt="App Store"
                      className="w-44 sm:w-30 h-auto object-contain mb-3 md:mb-0 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                    />

                    <img
                      src="/images/google-play.png"
                      alt="Google Play"
                      className="w-44 sm:w-30 h-auto object-contain transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                    />
                  </div>

                  {/* Second Row */}

                  <img
                    src="/images/app-gallery.png"
                    alt="App Gallery"
                    className="w-44 sm:w-30 h-auto object-contain transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}

      <div className="bg-white py-8 sm:py-10">
        <div className="w-full px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* PAYMENT METHODS */}

            <div>
              <h3 className="text-black text-lg sm:text-lg font-normal mb-6">
                Payment Methods
              </h3>

              <div className="flex flex-wrap items-center gap-2 max-w-117.5">
                {paymentMethods.map((payment) => (
                  <div
                    key={payment.id}
                    className="w-12.5 h-10 flex items-center justify-center rounded-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-gray-50"
                  >
                    <img
                      src={payment.image}
                      alt="Payment Method"
                      className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* VERIFIED BY */}

            <div>
              <h3 className="text-black text-lg sm:text-lg font-normal mb-6">
                Verified by
              </h3>

              <div className="inline-block transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <img
                  src="/images/pcidss.png"
                  alt="PCI DSS"
                  className="w-28 sm:w-18 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
