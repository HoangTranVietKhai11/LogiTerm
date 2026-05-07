/* ============================================================
   LogiTerm – Logistics & SCM Dictionary
   script.js
   ============================================================ */

// ==================== DỮ LIỆU THUẬT NGỮ ====================
const termsData = [
  // 1. Shipping
  {
    abbr: "BL",
    fullname: "Bill of Lading",
    vietnamese: "Vận đơn đường biển",
    category: "Shipping",
    desc: "Chứng từ vận tải do người vận chuyển (carrier) cấp cho người gửi hàng (shipper), xác nhận việc nhận hàng để vận chuyển và làm bằng chứng sở hữu hàng hóa.",
    example: "The shipping line issued the Original BL after the vessel departed."
  },
  {
    abbr: "ETA",
    fullname: "Estimated Time of Arrival",
    vietnamese: "Thời gian dự kiến đến",
    category: "Shipping",
    desc: "Thời gian dự kiến mà tàu, chuyến bay hoặc phương tiện vận tải sẽ đến cảng hoặc điểm đích.",
    example: "The ETA of the vessel at Cát Lái port is October 25th."
  },
  {
    abbr: "ETD",
    fullname: "Estimated Time of Departure",
    vietnamese: "Thời gian dự kiến khởi hành",
    category: "Shipping",
    desc: "Thời gian dự kiến mà phương tiện vận tải sẽ rời khỏi cảng hoặc điểm xuất phát.",
    example: "Due to bad weather, the ETD has been delayed by 24 hours."
  },
  {
    abbr: "FCL",
    fullname: "Full Container Load",
    vietnamese: "Hàng nguyên container",
    category: "Shipping",
    desc: "Lô hàng mà người gửi hàng thuê trọn một hoặc nhiều container để đóng hàng, không chung đụng với hàng của người khác.",
    example: "We booked 2x40HC FCL for the next shipment to Hamburg."
  },
  {
    abbr: "LCL",
    fullname: "Less than Container Load",
    vietnamese: "Hàng lẻ",
    category: "Shipping",
    desc: "Lô hàng không đủ số lượng để đóng đầy một container, người vận chuyển sẽ gom chung với hàng của nhiều người gửi khác trong cùng một container.",
    example: "Since we only have 3 CBM of cargo, we will ship it as LCL."
  },
  {
    abbr: "POD",
    fullname: "Port of Discharge",
    vietnamese: "Cảng dỡ hàng",
    category: "Shipping",
    desc: "Cảng nơi hàng hóa được dỡ xuống từ tàu.",
    example: "The POD on the Bill of Lading is Los Angeles, USA."
  },
  {
    abbr: "POL",
    fullname: "Port of Loading",
    vietnamese: "Cảng xếp hàng",
    category: "Shipping",
    desc: "Cảng nơi hàng hóa được bốc lên tàu để bắt đầu hành trình.",
    example: "The shipment will depart from POL Hai Phong."
  },
  {
    abbr: "CY",
    fullname: "Container Yard",
    vietnamese: "Bãi container",
    category: "Shipping",
    desc: "Khu vực trong cảng hoặc ICD dùng để chứa, giao nhận và lưu trữ container.",
    example: "The empty containers must be returned to the designated CY before the cutoff time."
  },
  {
    abbr: "CFS",
    fullname: "Container Freight Station",
    vietnamese: "Trạm đóng rút hàng lẻ",
    category: "Shipping",
    desc: "Kho bãi chuyên dụng dùng để gom hàng lẻ (LCL) vào container hoặc rút hàng từ container chia cho nhiều chủ hàng.",
    example: "The LCL cargo needs to be delivered to the CFS warehouse by Friday."
  },
  {
    abbr: "AWB",
    fullname: "Air Waybill",
    vietnamese: "Vận đơn hàng không",
    category: "Shipping",
    desc: "Chứng từ vận tải hàng không do hãng hàng không hoặc đại lý cấp, làm bằng chứng cho hợp đồng vận chuyển.",
    example: "Please track the shipment using the Master AWB number provided."
  },

  // 2. Customs
  {
    abbr: "COO",
    fullname: "Certificate of Origin",
    vietnamese: "Giấy chứng nhận xuất xứ",
    category: "Customs",
    desc: "Tài liệu xác nhận nguồn gốc xuất xứ của hàng hóa, thường dùng để hưởng ưu đãi thuế quan.",
    example: "We need a Form E COO to enjoy zero import tax in China."
  },
  {
    abbr: "HS Code",
    fullname: "Harmonized System Code",
    vietnamese: "Mã HS",
    category: "Customs",
    desc: "Hệ thống mã hóa hàng hóa quốc tế do WCO phát hành, dùng để phân loại hàng hóa xuất nhập khẩu và áp dụng mức thuế.",
    example: "Please confirm the 8-digit HS Code for these electronic parts."
  },
  {
    abbr: "CQ",
    fullname: "Certificate of Quality",
    vietnamese: "Giấy chứng nhận chất lượng",
    category: "Customs",
    desc: "Chứng từ xác nhận chất lượng hàng hóa phù hợp với tiêu chuẩn hoặc hợp đồng thỏa thuận.",
    example: "The buyer requests a CQ issued by SGS before loading."
  },
  {
    abbr: "C/A",
    fullname: "Customs Clearance",
    vietnamese: "Thông quan hải quan",
    category: "Customs",
    desc: "Quá trình hoàn thành các thủ tục hải quan để hàng hóa được phép xuất khẩu hoặc nhập khẩu hợp pháp.",
    example: "The customs clearance process took longer than expected due to red channel inspection."
  },
  {
    abbr: "VAT",
    fullname: "Value Added Tax",
    vietnamese: "Thuế giá trị gia tăng",
    category: "Customs",
    desc: "Loại thuế gián thu đánh vào phần giá trị tăng thêm của hàng hóa, dịch vụ phát sinh trong quá trình từ sản xuất, lưu thông đến tiêu dùng.",
    example: "Import VAT of 10% is applicable to this machinery."
  },

  // 3. Incoterms
  {
    abbr: "FOB",
    fullname: "Free On Board",
    vietnamese: "Giao lên tàu",
    category: "Incoterms",
    desc: "Điều kiện giao hàng mà người bán hoàn thành trách nhiệm khi hàng đã được xếp lên tàu tại cảng xuất. Người mua chịu mọi rủi ro và chi phí từ điểm này.",
    example: "Our price is based on FOB Shanghai terms."
  },
  {
    abbr: "CIF",
    fullname: "Cost, Insurance and Freight",
    vietnamese: "Tiền hàng, Bảo hiểm và Cước phí",
    category: "Incoterms",
    desc: "Điều kiện giao hàng mà người bán phải trả cước phí vận chuyển và phí bảo hiểm hàng hóa đến cảng đích.",
    example: "We are quoting you USD 15,000 CIF Ho Chi Minh port."
  },
  {
    abbr: "EXW",
    fullname: "Ex Works",
    vietnamese: "Giao tại xưởng",
    category: "Incoterms",
    desc: "Người bán giao hàng tại cơ sở của mình. Người mua chịu toàn bộ chi phí và rủi ro từ xưởng người bán về đến đích.",
    example: "Under EXW terms, the buyer is responsible for export customs clearance."
  },
  {
    abbr: "DDP",
    fullname: "Delivered Duty Paid",
    vietnamese: "Giao hàng đã nộp thuế",
    category: "Incoterms",
    desc: "Người bán chịu mọi chi phí, rủi ro và thủ tục hải quan nhập khẩu (bao gồm cả đóng thuế) để giao hàng đến tận điểm đích mà người mua chỉ định.",
    example: "The supplier offers DDP door-to-door service to our warehouse in Berlin."
  },
  {
    abbr: "CFR",
    fullname: "Cost and Freight",
    vietnamese: "Tiền hàng và Cước phí",
    category: "Incoterms",
    desc: "Người bán trả cước phí để đưa hàng đến cảng đích, nhưng rủi ro chuyển sang người mua khi hàng qua lan can tàu tại cảng xếp hàng.",
    example: "The cargo was sold under CFR Rotterdam conditions."
  },

  // 4. Warehouse & Inventory
  {
    abbr: "SKU",
    fullname: "Stock Keeping Unit",
    vietnamese: "Đơn vị lưu kho",
    category: "Warehouse",
    desc: "Mã định danh duy nhất cho từng loại sản phẩm cụ thể (theo màu, size...) để quản lý tồn kho.",
    example: "We currently hold over 5,000 active SKUs in our distribution center."
  },
  {
    abbr: "FIFO",
    fullname: "First In, First Out",
    vietnamese: "Nhập trước, Xuất trước",
    category: "Warehouse",
    desc: "Phương pháp quản lý tồn kho trong đó hàng nhập vào kho trước sẽ được xuất ra trước, thường dùng cho hàng có hạn sử dụng (FMCG).",
    example: "Food products must be strictly managed using the FIFO method."
  },
  {
    abbr: "LIFO",
    fullname: "Last In, First Out",
    vietnamese: "Nhập sau, Xuất trước",
    category: "Warehouse",
    desc: "Hàng nhập vào sau sẽ được xuất ra trước. Ít phổ biến hơn, thường áp dụng cho vật liệu xây dựng như cát, sỏi.",
    example: "LIFO is sometimes used for non-perishable goods stacked in deep lanes."
  },
  {
    abbr: "WMS",
    fullname: "Warehouse Management System",
    vietnamese: "Hệ thống quản lý kho",
    category: "Warehouse",
    desc: "Phần mềm chuyên dụng dùng để quản lý toàn bộ các hoạt động vận hành trong kho từ nhận hàng, lưu trữ, nhặt hàng đến xuất kho.",
    example: "We just implemented a new WMS to optimize order picking efficiency."
  },
  {
    abbr: "BOM",
    fullname: "Bill of Materials",
    vietnamese: "Định mức nguyên vật liệu",
    category: "Warehouse",
    desc: "Danh sách chi tiết các nguyên vật liệu, thành phần, linh kiện cần thiết để sản xuất ra một thành phẩm.",
    example: "The manufacturing BOM for this smartphone includes over 200 components."
  },

  // 5. Documentation
  {
    abbr: "PL",
    fullname: "Packing List",
    vietnamese: "Phiếu đóng gói",
    category: "Documentation",
    desc: "Chứng từ liệt kê chi tiết quy cách đóng gói hàng hóa (số lượng, trọng lượng, kích thước...).",
    example: "Customs requires the Commercial Invoice and Packing List for clearance."
  },
  {
    abbr: "CI",
    fullname: "Commercial Invoice",
    vietnamese: "Hóa đơn thương mại",
    category: "Documentation",
    desc: "Chứng từ do người bán phát hành, ghi rõ giá trị hàng hóa làm cơ sở thanh toán và tính thuế nhập khẩu.",
    example: "Ensure the unit price on the CI matches the sales contract."
  },
  {
    abbr: "PO",
    fullname: "Purchase Order",
    vietnamese: "Đơn đặt hàng",
    category: "Documentation",
    desc: "Văn bản ràng buộc pháp lý do người mua gửi cho người bán để đặt mua hàng hóa/dịch vụ.",
    example: "Please issue the Proforma Invoice based on our PO #12345."
  },
  {
    abbr: "PI",
    fullname: "Proforma Invoice",
    vietnamese: "Hóa đơn chiếu lệ",
    category: "Documentation",
    desc: "Bản nháp của hóa đơn thương mại, được gửi trước để xác nhận chi tiết đơn hàng hoặc để người mua xin giấy phép nhập khẩu/chuyển tiền.",
    example: "We transferred the 30% advance payment against the PI."
  },
  {
    abbr: "DO",
    fullname: "Delivery Order",
    vietnamese: "Lệnh giao hàng",
    category: "Documentation",
    desc: "Chứng từ do hãng tàu hoặc đại lý vận tải cấp để chỉ thị cho cảng/kho bãi giao hàng cho người nhận hàng hợp pháp.",
    example: "You need to present the Original BL to get the DO from the shipping line."
  },

  // 6. SCM & Others
  {
    abbr: "SCM",
    fullname: "Supply Chain Management",
    vietnamese: "Quản trị chuỗi cung ứng",
    category: "Import/Export",
    desc: "Quản lý toàn bộ dòng chảy của hàng hóa, dữ liệu, tài chính từ nhà cung cấp nguyên vật liệu đầu tiên đến tay người tiêu dùng cuối cùng.",
    example: "Effective SCM helps reduce costs and improve customer satisfaction."
  },
  {
    abbr: "KPI",
    fullname: "Key Performance Indicator",
    vietnamese: "Chỉ số đánh giá hiệu suất",
    category: "Import/Export",
    desc: "Thước đo định lượng dùng để đánh giá hiệu quả thực hiện công việc của cá nhân, phòng ban hoặc toàn bộ chuỗi cung ứng.",
    example: "On-time delivery (OTD) is a critical KPI for our logistics team."
  },
  {
    abbr: "ERP",
    fullname: "Enterprise Resource Planning",
    vietnamese: "Hệ thống hoạch định nguồn lực doanh nghiệp",
    category: "Import/Export",
    desc: "Phần mềm tích hợp dùng để quản lý toàn bộ hoạt động kinh doanh (tài chính, nhân sự, sản xuất, chuỗi cung ứng...).",
    example: "SAP and Oracle are popular ERP systems used by large corporations."
  },
  {
    abbr: "Lead Time",
    fullname: "Lead Time",
    vietnamese: "Thời gian chu kỳ",
    category: "Import/Export",
    desc: "Tổng thời gian từ khi bắt đầu một quy trình (ví dụ: đặt hàng) cho đến khi quy trình đó hoàn tất (ví dụ: nhận hàng).",
    example: "The manufacturing lead time for this customized product is 45 days."
  },
  {
    abbr: "3PL",
    fullname: "Third-Party Logistics",
    vietnamese: "Logistics bên thứ ba",
    category: "Import/Export",
    desc: "Doanh nghiệp cung cấp dịch vụ logistics thuê ngoài cho một phần hoặc toàn bộ chuỗi cung ứng (vận tải, lưu kho...).",
    example: "We outsourced our warehousing and distribution to a 3PL provider."
  },
  {
    abbr: "NVOCC",
    fullname: "Non-Vessel Operating Common Carrier",
    vietnamese: "Người vận tải công cộng không có tàu",
    category: "Shipping",
    desc: "Đơn vị cung cấp dịch vụ vận tải đường biển nhưng không sở hữu tàu. Họ mua cước số lượng lớn từ hãng tàu và bán lại cho chủ hàng.",
    example: "Our forwarder acts as an NVOCC and issues their own House Bill of Lading."
  },
  {
    abbr: "TEU",
    fullname: "Twenty-foot Equivalent Unit",
    vietnamese: "Đơn vị quy đổi tương đương 20 foot",
    category: "Shipping",
    desc: "Đơn vị đo lường sức chứa hàng hóa theo container 20 feet. Một container 40 feet được tính là 2 TEU.",
    example: "The new mega-ship has a capacity of over 24,000 TEU."
  },
  {
    abbr: "O/F",
    fullname: "Ocean Freight",
    vietnamese: "Cước vận tải biển",
    category: "Shipping",
    desc: "Phí mà chủ hàng phải trả cho hãng tàu để vận chuyển hàng hóa bằng đường biển.",
    example: "O/F rates from Asia to Europe have dropped significantly this quarter."
  },
  {
    abbr: "THC",
    fullname: "Terminal Handling Charge",
    vietnamese: "Phí xếp dỡ tại cảng",
    category: "Shipping",
    desc: "Phụ phí do cảng thu cho các hoạt động bốc xếp container từ bãi lên tàu (hoặc ngược lại).",
    example: "THC is usually collected locally at both the origin and destination ports."
  },
  {
    abbr: "BAF",
    fullname: "Bunker Adjustment Factor",
    vietnamese: "Phụ phí biến động giá nhiên liệu",
    category: "Shipping",
    desc: "Phụ phí hãng tàu thu thêm để bù đắp sự biến động của giá nhiên liệu trên thị trường thế giới.",
    example: "The carrier announced a BAF increase starting next month."
  },
  {
    abbr: "G.W.",
    fullname: "Gross Weight",
    vietnamese: "Trọng lượng cả bì",
    category: "Documentation",
    desc: "Tổng trọng lượng của hàng hóa bao gồm cả bao bì đóng gói.",
    example: "The G.W. listed on the Packing List is 12,500 kgs."
  },
  {
    abbr: "N.W.",
    fullname: "Net Weight",
    vietnamese: "Trọng lượng tịnh",
    category: "Documentation",
    desc: "Trọng lượng thực tế của hàng hóa, không bao gồm bao bì.",
    example: "Each carton has an N.W. of 20 kgs and a G.W. of 21.5 kgs."
  },
  {
    abbr: "CBM",
    fullname: "Cubic Meter",
    vietnamese: "Mét khối",
    category: "Documentation",
    desc: "Đơn vị đo thể tích. Phổ biến để tính cước phí hàng LCL hoặc hàng không.",
    example: "The total volume of the shipment is 15.5 CBM."
  },
  {
    abbr: "VGM",
    fullname: "Verified Gross Mass",
    vietnamese: "Trọng lượng tổng xác nhận",
    category: "Shipping",
    desc: "Trọng lượng chính xác của container hàng hóa (bao gồm hàng và vỏ cont), bắt buộc phải khai báo trước khi xếp lên tàu.",
    example: "The shipper must submit the VGM declaration before the cutoff time."
  },
  {
    abbr: "JIT",
    fullname: "Just-in-Time",
    vietnamese: "Đúng thời điểm",
    category: "Warehouse",
    desc: "Chiến lược quản lý hàng tồn kho nhằm cung cấp vật tư/hàng hóa đúng lúc cần thiết, giảm thiểu tồn kho.",
    example: "Toyota pioneered the JIT manufacturing approach."
  },
  {
    abbr: "CIQ",
    fullname: "Customs Inspection & Quarantine",
    vietnamese: "Kiểm dịch và kiểm tra hải quan",
    category: "Customs",
    desc: "Quá trình kiểm tra hàng hóa, động thực vật của cơ quan hải quan để đảm bảo an toàn sinh học và chất lượng.",
    example: "The agricultural products must pass CIQ before entering the market."
  },
  {
    abbr: "Phyto",
    fullname: "Phytosanitary Certificate",
    vietnamese: "Giấy chứng nhận kiểm dịch thực vật",
    category: "Documentation",
    desc: "Chứng từ do cơ quan bảo vệ thực vật cấp, xác nhận lô hàng không mang theo dịch bệnh hay côn trùng gây hại.",
    example: "A Phytosanitary Certificate is strictly required for exporting rice."
  },
  {
    abbr: "HC",
    fullname: "Health Certificate",
    vietnamese: "Chứng nhận y tế",
    category: "Documentation",
    desc: "Chứng từ đảm bảo hàng hóa (thường là thực phẩm, phụ gia) đạt tiêu chuẩn an toàn sức khỏe con người.",
    example: "Please submit the original Health Certificate to clear customs."
  },
  {
    abbr: "Insurance",
    fullname: "Insurance Policy/Certificate",
    vietnamese: "Đơn/Giấy chứng nhận bảo hiểm",
    category: "Documentation",
    desc: "Bản hợp đồng hoặc chứng nhận xác nhận hàng hóa đã được mua bảo hiểm cho những rủi ro trong quá trình vận chuyển.",
    example: "Under CIF terms, the seller must provide the Insurance Certificate."
  },
  {
    abbr: "Booking",
    fullname: "Booking Note",
    vietnamese: "Lệnh đặt chỗ",
    category: "Shipping",
    desc: "Xác nhận từ hãng tàu hoặc forwarder về việc giữ chỗ cho lô hàng trên một chuyến tàu cụ thể.",
    example: "We received the Booking Note confirming the space on vessel Voyage 123."
  },
  {
    abbr: "S/I",
    fullname: "Shipping Instruction",
    vietnamese: "Hướng dẫn gửi hàng",
    category: "Documentation",
    desc: "Chi tiết hàng hóa do shipper gửi cho hãng tàu/forwarder để làm cơ sở phát hành Vận đơn (B/L).",
    example: "Please submit the S/I before the document cutoff time."
  },
  {
    abbr: "FCR",
    fullname: "Forwarder's Certificate of Receipt",
    vietnamese: "Giấy chứng nhận giao hàng của Forwarder",
    category: "Documentation",
    desc: "Chứng từ do forwarder cấp, xác nhận đã nhận hàng từ người gửi để vận chuyển theo chỉ định.",
    example: "The supplier presented the FCR to the bank to draw payment."
  },
  {
    abbr: "S/O",
    fullname: "Shipping Order",
    vietnamese: "Lệnh giao hàng cho tàu",
    category: "Shipping",
    desc: "Lệnh do hãng tàu cấp cho chủ hàng hoặc forwarder yêu cầu cảng xếp hàng lên tàu.",
    example: "The truck driver handed the S/O to the terminal operator."
  },
  {
    abbr: "MBL",
    fullname: "Master Bill of Lading",
    vietnamese: "Vận đơn chủ",
    category: "Shipping",
    desc: "Vận đơn do chính hãng tàu (người vận tải thực tế) cấp cho forwarder hoặc chủ hàng trực tiếp.",
    example: "The MBL shows the forwarder as both the shipper and consignee."
  },
  {
    abbr: "HBL",
    fullname: "House Bill of Lading",
    vietnamese: "Vận đơn nhà",
    category: "Shipping",
    desc: "Vận đơn do công ty giao nhận (forwarder/NVOCC) cấp cho khách hàng (chủ hàng thực tế).",
    example: "Our forwarder issued the HBL after receiving the cargo at the CFS."
  },
  {
    abbr: "CD",
    fullname: "Customs Declaration",
    vietnamese: "Tờ khai hải quan",
    category: "Customs",
    desc: "Văn bản khai báo thông tin lô hàng cho cơ quan hải quan để tính thuế và xin phép thông quan.",
    example: "The customs declaration form was submitted electronically via the VNACCS system."
  },
  {
    abbr: "D/N",
    fullname: "Debit Note",
    vietnamese: "Giấy báo nợ",
    category: "Finance",
    desc: "Chứng từ yêu cầu thanh toán do người bán (hoặc đại lý) gửi cho người mua khi có khoản tiền phát sinh.",
    example: "We will issue a Debit Note for the additional storage charges."
  },
  {
    abbr: "C/N",
    fullname: "Credit Note",
    vietnamese: "Giấy báo có",
    category: "Finance",
    desc: "Chứng từ do người bán gửi cho người mua, thông báo giảm trừ công nợ do hàng lỗi, giảm giá hoặc tính nhầm.",
    example: "A Credit Note was sent to offset the invoice error."
  },
  {
    abbr: "Draft",
    fullname: "Bill of Exchange",
    vietnamese: "Hối phiếu",
    category: "Finance",
    desc: "Mệnh lệnh trả tiền vô điều kiện do người ký phát yêu cầu người bị ký phát trả một số tiền nhất định.",
    example: "The bank requires a Draft at 60 days sight under the L/C."
  },
  {
    abbr: "ISF",
    fullname: "Importer Security Filing",
    vietnamese: "Khai báo an ninh hàng nhập khẩu",
    category: "Customs",
    desc: "Quy định khai báo an ninh bắt buộc (10+2) của Hải quan Mỹ cho hàng nhập khẩu bằng đường biển.",
    example: "Failure to file ISF 24 hours before loading may result in a $5,000 fine."
  },
  {
    abbr: "AMS",
    fullname: "Advanced Manifest System",
    vietnamese: "Hệ thống khai báo chi tiết hàng hóa trước",
    category: "Customs",
    desc: "Hệ thống khai báo thông tin lô hàng tự động vào Mỹ, Trung Quốc, Nhật Bản... trước khi tàu chạy.",
    example: "We must submit the AMS data to US Customs 24 hours prior to loading."
  },
  {
    abbr: "CoC",
    fullname: "Certificate of Conformity",
    vietnamese: "Chứng nhận hợp quy",
    category: "Documentation",
    desc: "Giấy chứng nhận sản phẩm đáp ứng các tiêu chuẩn kỹ thuật hoặc quy chuẩn bắt buộc của quốc gia nhập khẩu.",
    example: "Electronic goods entering this country need a valid CoC."
  },
  {
    abbr: "Original B/L",
    fullname: "Original Bill of Lading",
    vietnamese: "Vận đơn gốc",
    category: "Documentation",
    desc: "Bộ vận đơn bản gốc có chữ ký sống, mang chức năng sở hữu hàng hóa. Bắt buộc để lấy lệnh giao hàng.",
    example: "Please courier the full set of Original B/L (3/3) to the buyer."
  },
  {
    abbr: "Surrendered B/L",
    fullname: "Surrendered Bill of Lading",
    vietnamese: "Vận đơn xuất trình",
    category: "Documentation",
    desc: "Vận đơn đã được đóng dấu 'Surrendered' sau khi chủ hàng trả lại bản gốc cho hãng tàu ở cảng xuất, cho phép nhận hàng nhanh.",
    example: "The supplier opted for a Surrendered B/L to save courier time and costs."
  },
  {
    abbr: "DOC",
    fullname: "Documentation Fee",
    vietnamese: "Phí chứng từ",
    category: "Shipping",
    desc: "Phụ phí do hãng tàu hoặc forwarder thu để bù đắp chi phí phát hành B/L hoặc lệnh giao hàng D/O.",
    example: "The local charges invoice includes THC, Seal fee, and DOC fee."
  },
  {
    abbr: "Endorsement",
    fullname: "Endorsement",
    vietnamese: "Ký hậu",
    category: "Documentation",
    desc: "Việc ký tên ở mặt sau của Vận đơn (hoặc hối phiếu) để chuyển nhượng quyền sở hữu hàng hóa/tiền cho người khác.",
    example: "The bank's endorsement is required on the back of the Bill of Lading."
  },
  {
    abbr: "Consignee",
    fullname: "Consignee",
    vietnamese: "Người nhận hàng",
    category: "Shipping",
    desc: "Tổ chức hoặc cá nhân có quyền hợp pháp nhận lô hàng ở cảng đích, được ghi rõ trên B/L.",
    example: "The Consignee details must match the commercial invoice exactly."
  },
  {
    abbr: "Shipper",
    fullname: "Shipper",
    vietnamese: "Người gửi hàng",
    category: "Shipping",
    desc: "Bên ký kết hợp đồng vận tải với hãng tàu/forwarder để gửi hàng đi.",
    example: "The Shipper is responsible for paying origin local charges under FOB terms."
  },
  {
    abbr: "Notify Party",
    fullname: "Notify Party",
    vietnamese: "Bên nhận thông báo",
    category: "Shipping",
    desc: "Bên sẽ được hãng tàu gửi thông báo hàng đến (Arrival Notice) khi tàu chuẩn bị cập cảng đích.",
    example: "The Notify Party is usually the buyer or their designated customs broker."
  },
  {
    abbr: "L/C",
    fullname: "Letter of Credit",
    vietnamese: "Tín dụng thư",
    category: "Finance",
    desc: "Thư do ngân hàng phát hành cam kết thanh toán cho người bán nếu họ xuất trình đúng bộ chứng từ yêu cầu.",
    example: "We only accept payment by irrevocable L/C at sight."
  },
  {
    abbr: "Fumigation",
    fullname: "Fumigation Certificate",
    vietnamese: "Giấy chứng nhận hun trùng",
    category: "Documentation",
    desc: "Giấy xác nhận bao bì gỗ đã được xử lý hóa chất để tiêu diệt sâu mọt trước khi xuất khẩu.",
    example: "The wooden pallets were treated with Methyl Bromide, as shown in the Fumigation Certificate."
  },
  {
    abbr: "C/A",
    fullname: "Certificate of Analysis",
    vietnamese: "Giấy chứng nhận phân tích",
    category: "Documentation",
    desc: "Tài liệu kiểm định chi tiết các thành phần hóa học/vật lý của lô hàng, thường áp dụng cho hóa chất, dược phẩm.",
    example: "The buyer rejected the batch because the C/A showed high impurity levels."
  },
  {
    abbr: "EIR",
    fullname: "Equipment Interchange Receipt",
    vietnamese: "Phơi giao nhận container",
    category: "Warehouse",
    desc: "Biên bản ghi nhận tình trạng và việc bàn giao container giữa hãng tàu, cảng và tài xế xe tải.",
    example: "The driver noted the dent on the container door on the EIR."
  },
  {
    abbr: "Seaway Bill",
    fullname: "Seaway Bill",
    vietnamese: "Vận đơn đường biển",
    category: "Documentation",
    desc: "Một loại vận đơn không có tính năng sở hữu, dùng để giao hàng thẳng cho người nhận mà không cần xuất trình bản gốc.",
    example: "For transactions between inter-company branches, a Seaway Bill is often preferred."
  },
  {
    abbr: "Telex Release",
    fullname: "Telex Release",
    vietnamese: "Điện giao hàng",
    category: "Documentation",
    desc: "Thông báo điện tử nội bộ giữa các văn phòng hãng tàu cho phép giao hàng tại cảng đích không cần vận đơn gốc.",
    example: "The origin agent sent the Telex Release message immediately after receiving payment."
  },
  {
    abbr: "Manifest",
    fullname: "Cargo Manifest",
    vietnamese: "Bản lược khai hàng hóa",
    category: "Customs",
    desc: "Bản kê chi tiết toàn bộ hàng hóa đang được chở trên một chuyến tàu hoặc chuyến bay, dùng để nộp cho hải quan.",
    example: "Any discrepancy between the BL and the Manifest will cause customs delays."
  }
];

// ==================== GLOBAL VARIABLES & DOM ====================
let customTerms = JSON.parse(localStorage.getItem('logiCustomTerms')) || [];
let allTerms = [...termsData, ...customTerms];
let currentTerms = [...allTerms];
let bookmarks = JSON.parse(localStorage.getItem('logiBookmarks')) || [];
let currentCategory = 'All';
let isFavoritesView = false;

// DOM Elements
const grid = document.getElementById('terms-grid');
const favGrid = document.getElementById('fav-grid');
const searchInput = document.getElementById('search-input');
const searchClearBtn = document.getElementById('search-clear');
const filtersRow = document.getElementById('filters-row');
const resultCount = document.getElementById('result-count');
const sectionTitle = document.getElementById('section-title');
const emptyState = document.getElementById('empty-state');
const favEmptyState = document.getElementById('fav-empty');
const btnReset = document.getElementById('btn-reset');
const sortSelect = document.getElementById('sort-select');

// Views
const mainView = document.querySelector('main:not(#favorites-view)');
const favView = document.getElementById('favorites-view');
const btnHome = document.getElementById('btn-home');
const btnFav = document.getElementById('btn-favorites');
const brandLink = document.getElementById('brand-link');

// Dashboard Elements
const statTotal = document.getElementById('stat-total-num');
const statBookmarks = document.getElementById('stat-bookmark-num');
const statCat = document.getElementById('stat-cat-num');
const statPopular = document.getElementById('stat-popular-cat');

// Modal Elements
const modal = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalAbbr = document.getElementById('modal-abbr');
const modalFullname = document.getElementById('modal-title');
const modalVn = document.getElementById('modal-vn');
const modalCatBadge = document.getElementById('modal-cat-badge');
const modalDesc = document.getElementById('modal-desc');
const modalExample = document.getElementById('modal-example');
const modalRelated = document.getElementById('modal-related');
const btnSpeak = document.getElementById('btn-speak');
const modalCopyBtn = document.getElementById('modal-copy-btn');
const modalCopyText = document.getElementById('modal-copy-text');
const modalBookmarkBtn = document.getElementById('modal-bookmark-btn');
const modalBookmarkText = document.getElementById('modal-bookmark-text');

// ==================== INITIALIZATION ====================

// Simulate loading
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    initApp();
  }, 1500); // 1.5s loading simulation
});

function initApp() {
  initTheme();
  renderCategories();
  renderTerms(currentTerms);
  updateDashboard();
  updateBookmarksBadge();
  populateAddTermCategories();
}

// ==================== CORE FUNCTIONS ====================

// Create Term Card HTML
function createTermCard(term) {
  const isBookmarked = bookmarks.includes(term.abbr);
  const colorVar = `var(--cat-${term.category.toLowerCase().replace(/[^a-z0-9]/g, '')})`;
  const isCustom = term.isCustom;
  
  return `
    <div class="term-card" style="--cat-color: ${colorVar}" onclick="openModal('${term.abbr}')">
      <div class="card-top">
        <div>
          <span class="card-abbr">${term.abbr}</span>
          ${isCustom ? '<span class="custom-badge">Từ của bạn</span>' : ''}
        </div>
        <div class="card-actions">
          ${isCustom ? `<button class="card-delete-btn" onclick="event.stopPropagation(); deleteCustomTerm('${term.abbr}')" title="Xóa từ này"><i class="fas fa-trash"></i></button>` : ''}
          <button class="card-bookmark-btn ${isBookmarked ? 'saved' : ''}" 
                  onclick="event.stopPropagation(); toggleBookmark('${term.abbr}')" 
                  title="${isBookmarked ? 'Bỏ lưu' : 'Lưu thuật ngữ'}">
            <i class="${isBookmarked ? 'fas' : 'far'} fa-bookmark"></i>
          </button>
        </div>
      </div>
      <div class="card-fullname">${term.fullname}</div>
      <div class="card-vietnamese">${term.vietnamese}</div>
      <div class="card-desc">${term.desc}</div>
      <div class="card-footer">
        <span class="card-cat">${term.category}</span>
        <span class="card-more">Chi tiết <i class="fas fa-chevron-right"></i></span>
      </div>
    </div>
  `;
}

// Render Terms Grid
function renderTerms(data, isFavGrid = false) {
  const html = data.map(term => createTermCard(term)).join('');
  
  if (isFavGrid) {
    favGrid.innerHTML = html;
    if (data.length === 0) {
      favEmptyState.classList.remove('hidden');
      favGrid.classList.add('hidden');
    } else {
      favEmptyState.classList.add('hidden');
      favGrid.classList.remove('hidden');
    }
    document.getElementById('fav-count').textContent = `${data.length} thuật ngữ`;
  } else {
    grid.innerHTML = html;
    if (data.length === 0) {
      emptyState.classList.remove('hidden');
      grid.classList.add('hidden');
    } else {
      emptyState.classList.add('hidden');
      grid.classList.remove('hidden');
    }
    resultCount.textContent = `${data.length} thuật ngữ`;
  }
}

// Render Category Filters
function renderCategories() {
  const categories = ['All', ...new Set(allTerms.map(t => t.category))].sort();
  
  const html = categories.map(cat => {
    const count = cat === 'All' ? allTerms.length : allTerms.filter(t => t.category === cat).length;
    return `
      <button class="filter-btn ${cat === currentCategory ? 'active' : ''}" 
              data-cat="${cat}" 
              onclick="filterByCategory('${cat}')">
        ${cat === 'All' ? 'Tất cả' : cat}
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join('');
  
  filtersRow.innerHTML = html;
}

// Filter and Search Logic
function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();
  const sortValue = sortSelect ? sortSelect.value : 'default';
  
  currentTerms = allTerms.filter(term => {
    const matchCat = currentCategory === 'All' || term.category === currentCategory;
    const matchSearch = term.abbr.toLowerCase().includes(query) || 
                        term.fullname.toLowerCase().includes(query) || 
                        term.vietnamese.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });
  
  // Sorting logic
  if (sortValue === 'az') {
    currentTerms.sort((a, b) => a.abbr.localeCompare(b.abbr));
  } else if (sortValue === 'za') {
    currentTerms.sort((a, b) => b.abbr.localeCompare(a.abbr));
  }
  
  renderTerms(currentTerms);
  
  // Show clear button if there is text
  searchClearBtn.style.opacity = query.length > 0 ? '1' : '0';
  searchClearBtn.style.pointerEvents = query.length > 0 ? 'auto' : 'none';
}

function filterByCategory(cat) {
  currentCategory = cat;
  sectionTitle.textContent = cat === 'All' ? 'Tất cả thuật ngữ' : `Danh mục: ${cat}`;
  
  // Update UI buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  
  applyFilters();
}

// Search Inputs
searchInput.addEventListener('input', applyFilters);
searchClearBtn.addEventListener('click', () => {
  searchInput.value = '';
  applyFilters();
  searchInput.focus();
});
btnReset.addEventListener('click', () => {
  searchInput.value = '';
  if(sortSelect) sortSelect.value = 'default';
  filterByCategory('All');
});
if(sortSelect) sortSelect.addEventListener('change', applyFilters);

// ==================== BOOKMARK (LOCALSTORAGE) ====================

function toggleBookmark(abbr) {
  const index = bookmarks.indexOf(abbr);
  if (index > -1) {
    bookmarks.splice(index, 1);
  } else {
    bookmarks.push(abbr);
  }
  localStorage.setItem('logiBookmarks', JSON.stringify(bookmarks));
  
  // Update UI without full re-render
  updateBookmarksBadge();
  updateDashboard();
  
  // If modal is open, update its button
  if (!modal.classList.contains('hidden') && modalAbbr.textContent === abbr) {
    updateModalBookmarkBtn(abbr);
  }
  
  // Re-render relevant grids
  if (isFavoritesView) {
    renderFavorites();
  } else {
    renderTerms(currentTerms);
  }
}

function updateBookmarksBadge() {
  const badge = document.getElementById('fav-badge');
  badge.textContent = bookmarks.length;
}

// ==================== DASHBOARD ====================

function updateDashboard() {
  statTotal.textContent = allTerms.length;
  statBookmarks.textContent = bookmarks.length;
  
  const cats = new Set(allTerms.map(t => t.category));
  statCat.textContent = cats.size;
  
  // Find popular category (most terms)
  const catCounts = {};
  allTerms.forEach(t => {
    catCounts[t.category] = (catCounts[t.category] || 0) + 1;
  });
  let maxCat = '';
  let maxCount = 0;
  for (const cat in catCounts) {
    if (catCounts[cat] > maxCount) {
      maxCount = catCounts[cat];
      maxCat = cat;
    }
  }
  statPopular.textContent = maxCat || '—';
}

// ==================== NAVIGATION (VIEWS) ====================

function showHomeView() {
  isFavoritesView = false;
  btnHome.classList.add('active');
  btnFav.classList.remove('active');
  
  mainView.classList.remove('hidden');
  document.getElementById('hero-section').classList.remove('hidden');
  document.getElementById('dashboard-section').classList.remove('hidden');
  favView.classList.add('hidden');
  
  renderTerms(currentTerms);
}

function showFavoritesView() {
  isFavoritesView = true;
  btnFav.classList.add('active');
  btnHome.classList.remove('active');
  
  mainView.classList.add('hidden');
  document.getElementById('hero-section').classList.add('hidden');
  document.getElementById('dashboard-section').classList.add('hidden');
  favView.classList.remove('hidden');
  
  renderFavorites();
}

function renderFavorites() {
  const favData = allTerms.filter(t => bookmarks.includes(t.abbr));
  renderTerms(favData, true);
}

btnHome.addEventListener('click', showHomeView);
brandLink.addEventListener('click', (e) => { e.preventDefault(); showHomeView(); });
btnFav.addEventListener('click', showFavoritesView);
document.getElementById('btn-go-home').addEventListener('click', showHomeView);

// ==================== MODAL ====================

let currentModalTerm = null;

function openModal(abbr) {
  const term = allTerms.find(t => t.abbr === abbr);
  if (!term) return;
  
  currentModalTerm = term;
  const colorVar = `var(--cat-${term.category.toLowerCase().replace(/[^a-z0-9]/g, '')})`;
  
  modalAbbr.textContent = term.abbr;
  modalFullname.textContent = term.fullname;
  modalVn.textContent = term.vietnamese;
  
  modalCatBadge.textContent = term.category;
  modalCatBadge.style.background = colorVar;
  modalCatBadge.style.borderColor = colorVar;
  
  modalDesc.textContent = term.desc;
  modalExample.innerHTML = highlightTerms(term.example, term.abbr);
  
  updateModalBookmarkBtn(term.abbr);
  renderRelatedTerms(term);
  
  if (modalCopyBtn) {
    modalCopyBtn.classList.remove('copied');
    modalCopyText.textContent = 'Sao chép';
  }
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function renderRelatedTerms(currentTerm) {
  if (!modalRelated) return;
  
  // Find terms in the same category, excluding the current one
  const related = allTerms.filter(t => t.category === currentTerm.category && t.abbr !== currentTerm.abbr);
  
  // Shuffle and pick up to 4 terms
  const shuffled = related.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 4);
  
  const relatedSection = document.getElementById('modal-related-section');
  if (selected.length === 0) {
    if(relatedSection) relatedSection.classList.add('hidden');
  } else {
    if(relatedSection) relatedSection.classList.remove('hidden');
    modalRelated.innerHTML = selected.map(t => 
      `<span class="related-tag" onclick="openModal('${t.abbr}')">${t.abbr}</span>`
    ).join('');
  }
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  currentModalTerm = null;
}

function updateModalBookmarkBtn(abbr) {
  const isBookmarked = bookmarks.includes(abbr);
  if (isBookmarked) {
    modalBookmarkBtn.classList.add('saved');
    modalBookmarkBtn.innerHTML = '<i class="fas fa-bookmark"></i> <span id="modal-bookmark-text">Đã lưu thuật ngữ</span>';
  } else {
    modalBookmarkBtn.classList.remove('saved');
    modalBookmarkBtn.innerHTML = '<i class="far fa-bookmark"></i> <span id="modal-bookmark-text">Lưu thuật ngữ</span>';
  }
}

// Highlight the term in example
function highlightTerms(text, termToHighlight) {
  if (!text) return '';
  const regex = new RegExp(`\\b${termToHighlight}\\b`, 'gi');
  return text.replace(regex, `<span style="color: var(--primary); font-weight: bold;">$&</span>`);
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
modalBookmarkBtn.addEventListener('click', () => {
  if (currentModalTerm) toggleBookmark(currentModalTerm.abbr);
});

// ==================== TEXT TO SPEECH ====================
if (btnSpeak) {
  btnSpeak.addEventListener('click', () => {
    if (!currentModalTerm) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create new utterance with full name
    const textToSpeak = `${currentModalTerm.abbr}. ${currentModalTerm.fullname}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    
    // Visual feedback
    const icon = btnSpeak.querySelector('i');
    icon.classList.remove('fa-volume-up');
    icon.classList.add('fa-volume-down', 'fa-fade');
    
    utterance.onend = () => {
      icon.classList.remove('fa-volume-down', 'fa-fade');
      icon.classList.add('fa-volume-up');
    };
    
    utterance.onerror = () => {
      icon.classList.remove('fa-volume-down', 'fa-fade');
      icon.classList.add('fa-volume-up');
    };

    window.speechSynthesis.speak(utterance);
  });
}

// ==================== COPY TO CLIPBOARD ====================
if (modalCopyBtn) {
  modalCopyBtn.addEventListener('click', () => {
    if (!currentModalTerm) return;
    
    const textToCopy = `${currentModalTerm.abbr} - ${currentModalTerm.fullname} (${currentModalTerm.vietnamese})\nÝ nghĩa: ${currentModalTerm.desc}`;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      modalCopyBtn.classList.add('copied');
      modalCopyText.textContent = 'Đã sao chép!';
      
      setTimeout(() => {
        modalCopyBtn.classList.remove('copied');
        modalCopyText.textContent = 'Sao chép';
      }, 2000);
    }).catch(err => {
      console.error('Could not copy text: ', err);
    });
  });
}

// ==================== DARK MODE THEME ====================

const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function initTheme() {
  const savedTheme = localStorage.getItem('logiTheme') || 'light';
  document.body.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.body.setAttribute('data-theme', newTheme);
  localStorage.setItem('logiTheme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    themeToggleBtn.style.color = '#f59e0b'; // Sun color
  } else {
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
    themeToggleBtn.style.color = 'inherit';
  }
}
// ==================== CUSTOM TERMS ====================
const btnAdd = document.getElementById('btn-add');
const addModalOverlay = document.getElementById('add-modal-overlay');
const addModalClose = document.getElementById('add-modal-close');
const btnCancelAdd = document.getElementById('btn-cancel-add');
const addTermForm = document.getElementById('add-term-form');
const addCatSelect = document.getElementById('add-cat');

function populateAddTermCategories() {
  if (!addCatSelect) return;
  const categories = [...new Set(allTerms.map(t => t.category))].sort();
  addCatSelect.innerHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  // Allow user to add 'Others' manually or just stick to existing ones for now
}

function openAddModal() {
  addModalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAddModal() {
  addModalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
  addTermForm.reset();
}

if (btnAdd) btnAdd.addEventListener('click', openAddModal);
if (addModalClose) addModalClose.addEventListener('click', closeAddModal);
if (btnCancelAdd) btnCancelAdd.addEventListener('click', closeAddModal);
if (addModalOverlay) {
  addModalOverlay.addEventListener('click', (e) => {
    if (e.target === addModalOverlay) closeAddModal();
  });
}

if (addTermForm) {
  addTermForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const abbr = document.getElementById('add-abbr').value.trim().toUpperCase();
    const fullname = document.getElementById('add-fullname').value.trim();
    const vn = document.getElementById('add-vn').value.trim();
    let category = document.getElementById('add-cat').value;
    const desc = document.getElementById('add-desc').value.trim();
    const example = document.getElementById('add-example').value.trim();
    
    // Check if term already exists
    if (allTerms.some(t => t.abbr === abbr)) {
      alert(`Mã từ "${abbr}" đã tồn tại trong từ điển!`);
      return;
    }
    
    const newTerm = {
      abbr: abbr,
      fullname: fullname,
      vietnamese: vn,
      category: category,
      desc: desc,
      example: example,
      isCustom: true // Important to identify custom terms
    };
    
    // Save to local storage
    customTerms.push(newTerm);
    localStorage.setItem('logiCustomTerms', JSON.stringify(customTerms));
    
    // Update global state
    allTerms = [...termsData, ...customTerms];
    currentTerms = [...allTerms];
    
    // Re-render UI
    closeAddModal();
    renderCategories();
    applyFilters();
    updateDashboard();
  });
}

function deleteCustomTerm(abbr) {
  if (confirm(`Bạn có chắc chắn muốn xóa thuật ngữ "${abbr}" không?`)) {
    // Remove from custom terms
    customTerms = customTerms.filter(t => t.abbr !== abbr);
    localStorage.setItem('logiCustomTerms', JSON.stringify(customTerms));
    
    // Update global state
    allTerms = [...termsData, ...customTerms];
    currentTerms = [...allTerms];
    
    // If it was bookmarked, remove bookmark
    if (bookmarks.includes(abbr)) {
      bookmarks = bookmarks.filter(b => b !== abbr);
      localStorage.setItem('logiBookmarks', JSON.stringify(bookmarks));
      updateBookmarksBadge();
    }
    
    // Re-render UI
    renderCategories();
    applyFilters();
    updateDashboard();
  }
}

