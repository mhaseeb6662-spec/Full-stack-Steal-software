import { useState, useEffect, createContext, useContext } from "react";

// ─── Language Context ─────────────────────────────────────────────────────────
const LangCtx = createContext();
const useLang = () => useContext(LangCtx);

const T = {
  en: {
    appName: "STEELPOS", appSub: "Management System",
    dashboard: "Dashboard", inventory: "Inventory", products: "Products",
    purchase: "Purchase", sales: "Sales", staff: "Staff", billing: "Billing & Invoice",
    logout: "Logout", login: "Login", email: "Email", password: "Password",
    welcomeBack: "Welcome Back", demoCredentials: "Demo Credentials",
    authenticating: "Authenticating...", loading: "Loading...",
    save: "Save", saving: "Saving...", cancel: "Cancel", close: "Close",
    add: "Add", edit: "Edit", delete: "Delete", update: "Update",
    search: "Search products...", allCategories: "All Categories",
    totalProducts: "Total Products", inventoryValue: "Inventory Value",
    lowStockItems: "Low Stock Items", outOfStock: "Out of Stock",
    inStock: "In Stock", lowStock: "Low Stock",
    adjustStock: "Adjust Stock", currentStock: "Current Stock",
    addStock: "+ Add Stock", removeStock: "− Remove Stock",
    applyAdjustment: "Apply Adjustment", adjust: "Adjust",
    category: "Category", pipe: "Pipe", chader: "Chader",
    pipeDetails: "Pipe Details", inch1: "Inch 1", inch2: "Inch 2",
    gauge: "Gauge", unit: "Unit", length: "Length (optional)",
    weightPerPiece: "Weight/piece kg (optional)",
    productName: "Product Name (auto-generated, editable)",
    nameHint: "Select inches & gauge above — name builds automatically",
    percentagePricing: "Percentage Pricing (optional)",
    basePrice: "Base Price (PKR)", percentage: "% (e.g. -17.50)",
    applyPercent: "Apply %",
    pricePerPipe: "Price per Pipe (PKR)",
    pricePerPipeHint: "Set 1 pipe ka rate — quantity se total auto-banega",
    finalPrice: "Final Price per unit (PKR)",
    finalPriceHint: "Apply % above, or type directly",
    finalRate: "Final Rate",
    quantityCalc: "Quantity Calculator",
    numberOfPipes: "Number of Pipes",
    priceFor: "Price for",
    pipes: "pipes",
    chaderType: "Chader Type", productNameLabel: "Product Name",
    openingStock: "Opening Stock", pricePerUnit: "Price per unit (PKR)",
    rate: "Rate",
    addProduct: "Add Product", editProduct: "Edit Product", saveProduct: "Save Product",
    updateProduct: "Update Product", deleteConfirm: "Delete",
    totalSpent: "Total Spent", totalOrders: "Total Orders",
    supplier: "Supplier Name", selectProduct: "Select Product",
    invoiceNum: "Invoice #", date: "Date", quantity: "Quantity",
    ratePKR: "Rate (PKR)", totalAmount: "Total Amount",
    addPurchase: "Add Purchase", editPurchase: "Edit Purchase",
    totalRevenue: "Total Revenue", totalInvoices: "Total Invoices",
    customer: "Customer Name", addSale: "New Sale", editSale: "Edit Sale",
    invoiceTotal: "Invoice Total", availableStock: "Available",
    staffMembers: "staff members", addStaff: "Add Staff", editStaff: "Edit Staff",
    fullName: "Full Name", emailAddress: "Email Address",
    createStaff: "Create Staff", updateStaff: "Update Staff",
    administrator: "Administrator", staffRole: "Staff",
    todayRevenue: "Today's Revenue", myTotalSales: "Total My Sales",
    productsInStock: "Products In Stock", billingCounter: "Billing Counter",
    newSaleInvoice: "New Sale / Invoice", newSale: "New Sale — Create Invoice",
    saveCreateInvoice: "Save & Create Invoice", saleRate: "Sale Rate (PKR)",
    recentSales: "Recent Sales", recentProducts: "Recent Products",
    noSalesYet: "No sales yet", noProductsYet: "No products yet",
    netProfit: "Net Profit", profitable: "Profitable", loss: "Loss",
    transactions: "transactions", orders: "orders",
    inventoryItems: "Inventory Items", purchaseManagement: "Purchase Management",
    salesManagement: "Sales Management", staffManagement: "Staff Management",
    purchaseRecords: "purchase records", salesRecords: "sales records",
    noRecords: "No records found", noProductsFound: "No products found",
    actions: "Actions", number: "#", name: "Name", size: "Size / Type",
    stock: "Stock", status: "Status", priceUnit: "Price/Unit",
    currentStockLabel: "Current Stock",
    lowStockAlert: "Low Stock:",
    staffCreated: "Staff member created!",
    saleRecorded: "Sale recorded!",
    passwordHint: "(Leave empty to keep same)",
    passwordCreate: "Create a strong password",
    todayInvoices: "invoices today", totalLabel: "Total",
    all: "All",
    deleteProductConfirm: "Delete this product?",
    deletePurchaseConfirm: "Delete this purchase?",
    deleteSaleConfirm: "Delete this sale?",
    deleteStaffConfirm: "Remove this staff member?",
    serverError: "Cannot connect to server. Is backend running?",
    wrongCredentials: "Incorrect email or password",
    percentOptional: "(optional)",
  },
  ur: {
    appName: "اسٹیل پی او ایس", appSub: "مینجمنٹ سسٹم",
    dashboard: "ڈیش بورڈ", inventory: "انوینٹری", products: "مصنوعات",
    purchase: "خریداری", sales: "فروخت", staff: "عملہ", billing: "بلنگ",
    logout: "لاگ آؤٹ", login: "لاگ ان", email: "ای میل", password: "پاس ورڈ",
    welcomeBack: "خوش آمدید", demoCredentials: "ڈیمو معلومات",
    authenticating: "تصدیق ہو رہی ہے...", loading: "لوڈ ہو رہا ہے...",
    save: "محفوظ کریں", saving: "محفوظ ہو رہا ہے...", cancel: "منسوخ", close: "بند کریں",
    add: "شامل کریں", edit: "ترمیم", delete: "حذف", update: "اپڈیٹ",
    search: "مصنوعات تلاش کریں...", allCategories: "تمام اقسام",
    totalProducts: "کل مصنوعات", inventoryValue: "انوینٹری کی مالیت",
    lowStockItems: "کم اسٹاک اشیاء", outOfStock: "اسٹاک ختم",
    inStock: "اسٹاک موجود", lowStock: "کم اسٹاک",
    adjustStock: "اسٹاک درست کریں", currentStock: "موجودہ اسٹاک",
    addStock: "+ اسٹاک بڑھائیں", removeStock: "− اسٹاک کم کریں",
    applyAdjustment: "تبدیلی لگائیں", adjust: "درست کریں",
    category: "قسم", pipe: "پائپ", chader: "چادر",
    pipeDetails: "پائپ کی تفصیل", inch1: "انچ ۱", inch2: "انچ ۲",
    gauge: "گیج", unit: "اکائی", length: "لمبائی (اختیاری)",
    weightPerPiece: "وزن/ٹکڑا کلو (اختیاری)",
    productName: "مصنوع کا نام (خودکار، قابل ترمیم)",
    nameHint: "اوپر انچ اور گیج منتخب کریں — نام خودبخود بنے گا",
    percentagePricing: "فیصد قیمت (اختیاری)",
    basePrice: "بنیادی قیمت (PKR)", percentage: "فیصد (مثلاً -17.50)",
    applyPercent: "فیصد لگائیں",
    pricePerPipe: "ایک پائپ کی قیمت (PKR)",
    pricePerPipeHint: "ایک پائپ کا ریٹ لکھیں — مقدار سے کل قیمت خودبخود بنے گی",
    finalPrice: "فی اکائی آخری قیمت (PKR)",
    finalPriceHint: "اوپر فیصد لگائیں یا براہ راست یہاں لکھیں",
    finalRate: "آخری ریٹ",
    quantityCalc: "مقدار کیلکولیٹر",
    numberOfPipes: "پائپوں کی تعداد",
    priceFor: "قیمت",
    pipes: "پائپ",
    chaderType: "چادر کی قسم", productNameLabel: "مصنوع کا نام",
    openingStock: "ابتدائی اسٹاک", pricePerUnit: "فی اکائی قیمت (PKR)",
    rate: "ریٹ",
    addProduct: "مصنوع شامل کریں", editProduct: "مصنوع ترمیم کریں", saveProduct: "مصنوع محفوظ کریں",
    updateProduct: "مصنوع اپڈیٹ کریں", deleteConfirm: "حذف کریں",
    totalSpent: "کل خرچ", totalOrders: "کل آرڈر",
    supplier: "سپلائر کا نام", selectProduct: "مصنوع منتخب کریں",
    invoiceNum: "انوائس نمبر", date: "تاریخ", quantity: "مقدار",
    ratePKR: "ریٹ (PKR)", totalAmount: "کل رقم",
    addPurchase: "خریداری شامل کریں", editPurchase: "خریداری ترمیم کریں",
    totalRevenue: "کل آمدن", totalInvoices: "کل انوائس",
    customer: "گاہک کا نام", addSale: "نئی فروخت", editSale: "فروخت ترمیم کریں",
    invoiceTotal: "انوائس کی کل رقم", availableStock: "دستیاب اسٹاک",
    staffMembers: "عملے کے اراکین", addStaff: "عملہ شامل کریں", editStaff: "عملہ ترمیم کریں",
    fullName: "پورا نام", emailAddress: "ای میل پتہ",
    createStaff: "عملہ بنائیں", updateStaff: "عملہ اپڈیٹ کریں",
    administrator: "منتظم", staffRole: "عملہ",
    todayRevenue: "آج کی آمدن", myTotalSales: "میری کل فروخت",
    productsInStock: "دستیاب مصنوعات", billingCounter: "بلنگ کاؤنٹر",
    newSaleInvoice: "نئی فروخت / انوائس", newSale: "نئی فروخت — انوائس بنائیں",
    saveCreateInvoice: "محفوظ کریں اور انوائس بنائیں", saleRate: "فروخت ریٹ (PKR)",
    recentSales: "حالیہ فروخت", recentProducts: "حالیہ مصنوعات",
    noSalesYet: "ابھی کوئی فروخت نہیں", noProductsYet: "ابھی کوئی مصنوع نہیں",
    netProfit: "خالص منافع", profitable: "نفع میں", loss: "نقصان میں",
    transactions: "لین دین", orders: "آرڈر",
    inventoryItems: "انوینٹری اشیاء", purchaseManagement: "خریداری مینجمنٹ",
    salesManagement: "فروخت مینجمنٹ", staffManagement: "عملہ مینجمنٹ",
    purchaseRecords: "خریداری کے ریکارڈ", salesRecords: "فروخت کے ریکارڈ",
    noRecords: "کوئی ریکارڈ نہیں", noProductsFound: "کوئی مصنوع نہیں ملا",
    actions: "اقدامات", number: "#", name: "نام", size: "سائز / قسم",
    stock: "اسٹاک", status: "حالت", priceUnit: "فی اکائی قیمت",
    currentStockLabel: "موجودہ اسٹاک",
    lowStockAlert: "کم اسٹاک:",
    staffCreated: "عملہ رکن بنا دیا گیا!",
    saleRecorded: "فروخت ریکارڈ ہو گئی!",
    passwordHint: "(خالی چھوڑیں تو پرانا رہے گا)",
    passwordCreate: "مضبوط پاس ورڈ بنائیں",
    todayInvoices: "آج کے انوائس", totalLabel: "کل",
    all: "سب",
    deleteProductConfirm: "کیا یہ مصنوع حذف کریں؟",
    deletePurchaseConfirm: "کیا یہ خریداری حذف کریں؟",
    deleteSaleConfirm: "کیا یہ فروخت حذف کریں؟",
    deleteStaffConfirm: "کیا یہ عملہ رکن ہٹائیں؟",
    serverError: "سرور سے رابطہ نہیں ہو سکا۔ کیا بیک اینڈ چل رہا ہے؟",
    wrongCredentials: "ای میل یا پاس ورڈ غلط ہے",
    percentOptional: "(اختیاری)",
  }
};

function LangProvider({ children }) {
  const [lang, setLang] = useState("ur");
  const toggle = () => setLang(l => l === "ur" ? "en" : "ur");
  const t = T[lang];
  const isUrdu = lang === "ur";
  return (
    <LangCtx.Provider value={{ t, lang, toggle, isUrdu }}>
      <div dir={isUrdu ? "rtl" : "ltr"} style={{ fontFamily: isUrdu ? "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', serif" : "'Segoe UI',system-ui,sans-serif" }}>
        {children}
      </div>
    </LangCtx.Provider>
  );
}

// ─── Theme Context ────────────────────────────────────────────────────────────
const ThemeCtx = createContext();
const useTheme = () => useContext(ThemeCtx);

// ─── API ──────────────────────────────────────────────────────────────────────
const API = "http://localhost:5000/api";
const getToken = () => localStorage.getItem("steelpos_token");
const authHeaders = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` });

const api = {
  login: (email, password) => fetch(`${API}/auth/login`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}) }).then(r=>r.json()),
  getProducts:   () => fetch(`${API}/products`,  {headers:authHeaders()}).then(r=>r.json()),
  addProduct:    (d) => fetch(`${API}/products`,  {method:"POST",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  updateProduct: (id,d) => fetch(`${API}/products/${id}`,{method:"PUT",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  deleteProduct: (id) => fetch(`${API}/products/${id}`,{method:"DELETE",headers:authHeaders()}).then(r=>r.json()),
  adjustStock:   (id,type,qty) => fetch(`${API}/products/${id}/stock`,{method:"PATCH",headers:authHeaders(),body:JSON.stringify({type,qty})}).then(r=>r.json()),
  getPurchases:  () => fetch(`${API}/purchases`, {headers:authHeaders()}).then(r=>r.json()),
  addPurchase:   (d) => fetch(`${API}/purchases`,{method:"POST",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  updatePurchase:(id,d) => fetch(`${API}/purchases/${id}`,{method:"PUT",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  deletePurchase:(id) => fetch(`${API}/purchases/${id}`,{method:"DELETE",headers:authHeaders()}).then(r=>r.json()),
  getSales:      () => fetch(`${API}/sales`,     {headers:authHeaders()}).then(r=>r.json()),
  addSale:       (d) => fetch(`${API}/sales`,    {method:"POST",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  updateSale:    (id,d) => fetch(`${API}/sales/${id}`,{method:"PUT",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  deleteSale:    (id) => fetch(`${API}/sales/${id}`,{method:"DELETE",headers:authHeaders()}).then(r=>r.json()),
  getStaff:      () => fetch(`${API}/staff`,     {headers:authHeaders()}).then(r=>r.json()),
  addStaff:      (d) => fetch(`${API}/staff`,    {method:"POST",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  updateStaff:   (id,d) => fetch(`${API}/staff/${id}`,{method:"PUT",headers:authHeaders(),body:JSON.stringify(d)}).then(r=>r.json()),
  deleteStaff:   (id) => fetch(`${API}/staff/${id}`,{method:"DELETE",headers:authHeaders()}).then(r=>r.json()),
};

const formatPKR = (n) => "PKR " + Math.round(Number(n)||0).toLocaleString("en-PK");
const todayStr = () => new Date().toISOString().slice(0,10);

const UNIT_STYLES = {
  feet:   {bg:"rgba(55,138,221,0.15)", text:"#60a5fa", border:"rgba(55,138,221,0.3)"},
  meter:  {bg:"rgba(29,158,117,0.15)", text:"#34d399", border:"rgba(29,158,117,0.3)"},
  piece:  {bg:"rgba(127,119,221,0.15)",text:"#a78bfa", border:"rgba(127,119,221,0.3)"},
  kg:     {bg:"rgba(186,117,23,0.15)", text:"#fbbf24", border:"rgba(186,117,23,0.3)"},
  set:    {bg:"rgba(212,83,126,0.15)", text:"#f472b6", border:"rgba(212,83,126,0.3)"},
  bundle: {bg:"rgba(226,75,74,0.15)",  text:"#f87171", border:"rgba(226,75,74,0.3)"},
  ton:    {bg:"rgba(99,153,34,0.15)",  text:"#86efac", border:"rgba(99,153,34,0.3)"},
};
const unitStyle = (u) => UNIT_STYLES[u] || UNIT_STYLES.piece;

const CHADER_TYPES = [
  {key:"Dana",       label:"Dana",       labelUr:"دانہ",       emoji:"🔘",color:"#fbbf24",bg:"rgba(251,191,36,0.1)", border:"rgba(251,191,36,0.4)"},
  {key:"Angle Pari", label:"Angle Pari", labelUr:"اینگل پری",  emoji:"📐",color:"#60a5fa",bg:"rgba(96,165,250,0.1)", border:"rgba(96,165,250,0.4)"},
  {key:"Plain Sheet",label:"Plain Sheet",labelUr:"پلین شیٹ",  emoji:"📄",color:"#34d399",bg:"rgba(52,211,153,0.1)", border:"rgba(52,211,153,0.4)"},
  {key:"Topi Sheet", label:"Topi Sheet", labelUr:"ٹوپی شیٹ",  emoji:"🏠",color:"#f472b6",bg:"rgba(244,114,182,0.1)",border:"rgba(244,114,182,0.4)"},
  {key:"MS Sheet",   label:"MS Sheet",   labelUr:"ایم ایس شیٹ",emoji:"🔩",color:"#a78bfa",bg:"rgba(167,139,250,0.1)",border:"rgba(167,139,250,0.4)"},
];

const PIPE_INCHES = ["1/2\"","3/4\"","1\"","1-1/4\"","1-1/2\"","1-5/8\"","2\"","2-1/2\"","3\"","3-1/2\"","4\"","5\"","6\""];
const PIPE_GAUGES = ["14G","16G","18G","20G","21G","22G","24G"];
const PIPE_UNITS  = ["feet","meter","piece","bundle"];
const CHADER_UNITS= ["kg","piece","ton","bundle","feet","meter"];

const Icon = ({path,size=20}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path}/>
  </svg>
);
const ICONS = {
  dashboard:"M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  purchase: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z M3 6h18 M16 10a4 4 0 01-8 0",
  sales:    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2 M9 5a2 2 0 002 2h2a2 2 0 002-2 M9 5a2 2 0 012-2h2a2 2 0 012 2",
  product:  "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
  inventory:"M3 3h18v18H3z M9 3v18 M3 9h18 M3 15h18",
  staff:    "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  logout:   "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  plus:     "M12 5v14 M5 12h14",
  edit:     "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  trash:    "M3 6h18 M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2",
  close:    "M18 6L6 18 M6 6l12 12",
  steel:    "M2 12h20 M12 2v20 M7 7l10 10 M17 7L7 17",
  invoice:  "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  trend_up: "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  box:      "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
  eye:      "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z",
  mail:     "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  sun:      "M12 2v2 M12 20v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M2 12h2 M20 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42 M12 6a6 6 0 000 12 6 6 0 000-12z",
  moon:     "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  search:   "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  warning:  "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4 M12 17h.01",
  menu:     "M3 12h18 M3 6h18 M3 18h18",
  check:    "M20 6L9 17l-5-5",
  percent:  "M19 5L5 19 M6.5 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M17.5 15a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",
  calc:     "M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2z M8 10h.01 M12 10h.01 M16 10h.01 M8 14h.01 M12 14h.01 M16 14h.01 M8 18h.01 M12 18h.01 M16 18h.01 M8 6h8",
};

// ═══════════════════════════════════════════════════════════════════════════
// THEME PROVIDER
// ═══════════════════════════════════════════════════════════════════════════
function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);
  const th = dark ? {
    dark:true, bg:"#0d1117", bgCard:"rgba(255,255,255,0.03)", bgModal:"#1a1f2e",
    border:"rgba(255,255,255,0.06)", borderHover:"rgba(255,255,255,0.15)",
    text:"#e5e7eb", textMuted:"#9ca3af", textDim:"#6b7280",
    sidebar:"linear-gradient(180deg,#0d1117 0%,#161b22 100%)",
    header:"rgba(13,17,23,0.95)", input:"rgba(255,255,255,0.07)",
    inputBorder:"rgba(255,255,255,0.12)", rowHover:"rgba(255,255,255,0.025)",
    thHead:"rgba(255,255,255,0.04)",
  } : {
    dark:false, bg:"#f1f5f9", bgCard:"#ffffff", bgModal:"#ffffff",
    border:"rgba(0,0,0,0.08)", borderHover:"rgba(0,0,0,0.2)",
    text:"#1e293b", textMuted:"#64748b", textDim:"#94a3b8",
    sidebar:"linear-gradient(180deg,#1e293b 0%,#0f172a 100%)",
    header:"rgba(241,245,249,0.95)", input:"rgba(0,0,0,0.04)",
    inputBorder:"rgba(0,0,0,0.12)", rowHover:"rgba(0,0,0,0.02)",
    thHead:"rgba(0,0,0,0.03)",
  };
  return <ThemeCtx.Provider value={{...th, toggle:()=>setDark(d=>!d)}}>{children}</ThemeCtx.Provider>;
}

// ═══════════════════════════════════════════════════════════════════════════
// SHARED UI
// ═══════════════════════════════════════════════════════════════════════════
function Modal({ title, onClose, children, wide }) {
  const th = useTheme();
  return (
    <div style={{position:"fixed",inset:0,zIndex:50,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(4px)"}} onClick={onClose}/>
      <div style={{position:"relative",width:"100%",maxWidth:wide?720:500,borderRadius:20,border:`1px solid ${th.border}`,overflow:"hidden",background:th.bgModal,boxShadow:"0 25px 60px rgba(0,0,0,0.5)",maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 24px",borderBottom:`1px solid ${th.border}`}}>
          <h3 style={{color:th.text,fontWeight:700,fontSize:18,margin:0}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",color:th.textDim,padding:4}}>
            <Icon path={ICONS.close} size={20}/>
          </button>
        </div>
        <div style={{padding:"20px 24px"}}>{children}</div>
      </div>
    </div>
  );
}

function FInput({ label, type="text", value, onChange, placeholder, options, required, min, step, hint }) {
  const th = useTheme();
  const s = {background:th.input,border:`1px solid ${th.inputBorder}`,color:th.text,borderRadius:12,padding:"10px 14px",fontSize:14,outline:"none",width:"100%",boxSizing:"border-box"};
  return (
    <div>
      <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>
        {label}{required&&<span style={{color:"#f87171",marginLeft:3}}>*</span>}
      </label>
      {options ? (
        <select value={value} onChange={e=>onChange(e.target.value)} required={required} style={s}>
          <option value="">...</option>
          {options.map(o=><option key={o.value||o} value={o.value||o} style={{background:th.bgModal}}>{o.label||o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} required={required} min={min} step={step} style={s}
          onFocus={e=>e.target.style.borderColor="#1abc9c"} onBlur={e=>e.target.style.borderColor=th.inputBorder}/>
      )}
      {hint&&<p style={{color:th.textDim,fontSize:11,margin:"4px 0 0"}}>{hint}</p>}
    </div>
  );
}

function SaveBtn({ label, onClick, loading, color }) {
  return (
    <button onClick={onClick} disabled={loading} style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:loading?"not-allowed":"pointer",background:loading?"rgba(26,188,156,0.5)":color||"linear-gradient(135deg,#1abc9c,#2980b9)",boxShadow:"0 4px 15px rgba(26,188,156,0.3)",color:"#fff",fontWeight:700,fontSize:14,letterSpacing:"0.05em"}}>
      {loading ? "..." : label}
    </button>
  );
}

function StatCard({ label, value, icon, color, sub }) {
  const th = useTheme();
  return (
    <div style={{borderRadius:16,padding:20,border:`1px solid ${th.border}`,display:"flex",alignItems:"flex-start",justifyContent:"space-between",background:th.bgCard}}>
      <div>
        <p style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",margin:"0 0 4px"}}>{label}</p>
        <p style={{fontSize:22,fontWeight:900,color:th.text,margin:0}}>{value}</p>
        {sub&&<p style={{fontSize:12,marginTop:4,color,margin:"4px 0 0"}}>{sub}</p>}
      </div>
      <div style={{width:40,height:40,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",background:`${color}22`,color}}>
        <Icon path={icon} size={20}/>
      </div>
    </div>
  );
}

function Table({ cols, rows, onEdit, onDelete }) {
  const th = useTheme();
  const {t} = useLang();
  return (
    <div style={{borderRadius:16,border:`1px solid ${th.border}`,overflow:"hidden",background:th.bgCard}}>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",fontSize:14,borderCollapse:"collapse"}}>
          <thead>
            <tr style={{borderBottom:`1px solid ${th.border}`,background:th.thHead}}>
              {cols.map(c=><th key={c} style={{textAlign:"left",padding:"12px 16px",color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,whiteSpace:"nowrap"}}>{c}</th>)}
              {(onEdit||onDelete)&&<th style={{textAlign:"right",padding:"12px 16px",color:th.textMuted,fontSize:11,textTransform:"uppercase",fontWeight:600}}>{t.actions}</th>}
            </tr>
          </thead>
          <tbody>
            {rows.length===0&&<tr><td colSpan={cols.length+1} style={{textAlign:"center",padding:"48px",color:th.textDim}}>{t.noRecords}</td></tr>}
            {rows.map((row,i)=>(
              <tr key={i} style={{borderBottom:`1px solid ${th.border}`,transition:"background 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.background=th.rowHover}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                {row.cells.map((cell,j)=><td key={j} style={{padding:"12px 16px",color:th.text}}>{cell}</td>)}
                {(onEdit||onDelete)&&(
                  <td style={{padding:"12px 16px",textAlign:"right"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8}}>
                      {onEdit&&<button onClick={()=>onEdit(row.data)} style={{padding:"6px",borderRadius:8,border:"none",cursor:"pointer",background:"transparent",color:th.textDim}}
                        onMouseEnter={e=>{e.currentTarget.style.background="rgba(59,130,246,0.15)";e.currentTarget.style.color="#60a5fa"}}
                        onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=th.textDim}}>
                        <Icon path={ICONS.edit} size={15}/></button>}
                      {onDelete&&<button onClick={()=>onDelete(row.data)} style={{padding:"6px",borderRadius:8,border:"none",cursor:"pointer",background:"transparent",color:th.textDim}}
                        onMouseEnter={e=>{e.currentTarget.style.background="rgba(239,68,68,0.15)";e.currentTarget.style.color="#f87171"}}
                        onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=th.textDim}}>
                        <Icon path={ICONS.trash} size={15}/></button>}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LOGIN
// ═══════════════════════════════════════════════════════════════════════════
function LoginPage({ onLogin }) {
  const {t} = useLang();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  const [showPass,setShowPass]=useState(false);

  const handleLogin = async(e) => {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const data = await api.login(email,password);
      if(data.success) { localStorage.setItem("steelpos_token",data.token); onLogin(data.user); }
      else setError(data.message || t.wrongCredentials);
    } catch { setError(t.serverError); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,#0a0a0a 0%,#1a1a2e 40%,#16213e 70%,#0f3460 100%)"}}>
      <div style={{position:"relative",zIndex:10,width:"100%",maxWidth:460,padding:"0 16px"}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:72,height:72,borderRadius:16,marginBottom:12,background:"linear-gradient(135deg,#2980b9,#1abc9c)",boxShadow:"0 0 40px rgba(41,128,185,0.45)"}}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M2 12h20 M12 2v20 M7 7l10 10 M17 7L7 17"/></svg>
          </div>
          <div style={{color:"white",fontWeight:900,fontSize:28,letterSpacing:"0.2em",fontFamily:"monospace"}}>STEEL<span style={{color:"#1abc9c"}}>POS</span></div>
          <div style={{color:"#4b5563",fontSize:13,marginTop:2}}>{t.appSub}</div>
        </div>
        <div style={{borderRadius:20,padding:"28px 32px",border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",backdropFilter:"blur(20px)",boxShadow:"0 25px 50px rgba(0,0,0,0.5)"}}>
          <h2 style={{color:"#fff",fontSize:18,fontWeight:700,textAlign:"center",margin:"0 0 20px"}}>{t.welcomeBack}</h2>
          {error&&<div style={{marginBottom:14,padding:"10px 14px",borderRadius:10,background:"rgba(239,68,68,0.15)",border:"1px solid rgba(239,68,68,0.3)",color:"#f87171",fontSize:13}}>⚠ {error}</div>}
          <form onSubmit={handleLogin}>
            <div style={{marginBottom:14}}>
              <label style={{color:"#9ca3af",fontSize:10,textTransform:"uppercase",letterSpacing:"0.1em",display:"block",marginBottom:5}}>{t.email}</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="your@email.com"
                style={{width:"100%",padding:"10px 14px",borderRadius:12,boxSizing:"border-box",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",color:"#fff",fontSize:14,outline:"none"}}
                onFocus={e=>e.target.style.borderColor="#1abc9c"} onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"}/>
            </div>
            <div style={{marginBottom:6}}>
              <label style={{color:"#9ca3af",fontSize:10,textTransform:"uppercase",letterSpacing:"0.1em",display:"block",marginBottom:5}}>{t.password}</label>
              <div style={{position:"relative"}}>
                <input type={showPass?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="••••••••"
                  style={{width:"100%",padding:"10px 42px 10px 14px",borderRadius:12,boxSizing:"border-box",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",color:"#fff",fontSize:14,outline:"none"}}
                  onFocus={e=>e.target.style.borderColor="#1abc9c"} onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"}/>
                <button type="button" onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#6b7280",padding:0}}>
                  <Icon path={ICONS.eye} size={18}/>
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} style={{width:"100%",padding:"11px",borderRadius:12,border:"none",cursor:"pointer",marginTop:16,background:loading?"rgba(26,188,156,0.5)":"linear-gradient(135deg,#1abc9c,#2980b9)",color:"#fff",fontWeight:700,fontSize:12,letterSpacing:"0.15em",textTransform:"uppercase"}}>
              {loading ? t.authenticating : t.login}
            </button>
          </form>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.1)",marginTop:18,paddingTop:16}}>
            <p style={{color:"#6b7280",fontSize:11,textAlign:"center",marginBottom:10}}>{t.demoCredentials}</p>
            <button onClick={()=>{setEmail("admin@steelpos.com");setPassword("admin123")}} style={{width:"100%",fontSize:11,padding:"7px 10px",borderRadius:8,textAlign:"center",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",color:"#9ca3af",cursor:"pointer"}}>
              👑 Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════════════════════════
function Sidebar({ user, active, setActive, onLogout, open, setOpen }) {
  const th = useTheme();
  const {t} = useLang();
  const adminNav = [
    {key:"dashboard",label:t.dashboard,icon:ICONS.dashboard},
    {key:"inventory",label:t.inventory,icon:ICONS.inventory},
    {key:"products", label:t.products,  icon:ICONS.product},
    {key:"purchase", label:t.purchase,  icon:ICONS.purchase},
    {key:"sales",    label:t.sales,     icon:ICONS.sales},
    {key:"staff",    label:t.staff,     icon:ICONS.staff},
  ];
  const nav = user.role==="admin" ? adminNav : [{key:"billing",label:t.billing,icon:ICONS.invoice}];
  return (
    <>
      {open&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:20}} onClick={()=>setOpen(false)}/>}
      <aside style={{position:"fixed",top:0,left:0,height:"100%",zIndex:30,width:240,background:th.sidebar,borderRight:`1px solid ${th.border}`,display:"flex",flexDirection:"column",transform:open?"translateX(0)":"translateX(-100%)",transition:"transform 0.3s"}}>
        <div style={{padding:"24px",borderBottom:`1px solid ${th.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,#2980b9,#1abc9c)",color:"white"}}>
              <Icon path={ICONS.steel} size={18}/>
            </div>
            <div>
              <div style={{color:"white",fontWeight:900,fontSize:16,letterSpacing:"0.2em",fontFamily:"monospace"}}>STEEL<span style={{color:"#1abc9c"}}>POS</span></div>
              <div style={{color:"#4b5563",fontSize:10}}>{t.appSub}</div>
            </div>
          </div>
        </div>
        <div style={{padding:"16px 24px",borderBottom:`1px solid ${th.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:700,fontSize:14,background:"linear-gradient(135deg,#e74c3c,#c0392b)"}}>
              {user.name?.[0]||user.email?.[0]?.toUpperCase()}
            </div>
            <div style={{overflow:"hidden"}}>
              <div style={{color:"white",fontSize:14,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name||user.email}</div>
              <div style={{fontSize:12,color:user.role==="admin"?"#1abc9c":"#3498db"}}>{user.role==="admin"?t.administrator:t.staffRole}</div>
            </div>
          </div>
        </div>
        <nav style={{flex:1,padding:"16px 12px",overflowY:"auto"}}>
          {nav.map(item=>(
            <button key={item.key} onClick={()=>{setActive(item.key);setOpen(false)}} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,border:"none",cursor:"pointer",marginBottom:4,fontSize:14,fontWeight:500,transition:"all 0.2s",background:active===item.key?"linear-gradient(135deg,rgba(41,128,185,0.3),rgba(26,188,156,0.2))":"transparent",borderLeft:active===item.key?"3px solid #1abc9c":"3px solid transparent",color:active===item.key?"#ffffff":"#9ca3af"}}
              onMouseEnter={e=>{if(active!==item.key){e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.color="#e5e7eb"}}}
              onMouseLeave={e=>{if(active!==item.key){e.currentTarget.style.background="transparent";e.currentTarget.style.color="#9ca3af"}}}>
              <Icon path={item.icon} size={18}/>{item.label}
            </button>
          ))}
        </nav>
        <div style={{padding:"12px",borderTop:`1px solid ${th.border}`}}>
          <button onClick={onLogout} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,border:"none",cursor:"pointer",background:"transparent",color:"#6b7280",fontSize:14,fontWeight:500}}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(239,68,68,0.1)";e.currentTarget.style.color="#f87171"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#6b7280"}}>
            <Icon path={ICONS.logout} size={18}/>{t.logout}
          </button>
        </div>
      </aside>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TOPBAR — with Theme + Language buttons
// ═══════════════════════════════════════════════════════════════════════════
function Topbar({ active, user, setOpen }) {
  const th = useTheme();
  const {t, toggle: toggleLang, lang} = useLang();
  const titles = {
    dashboard:t.dashboard, inventory:t.inventory, purchase:t.purchaseManagement,
    sales:t.salesManagement, products:t.products, staff:t.staffManagement, billing:t.billing
  };
  return (
    <header style={{height:64,display:"flex",alignItems:"center",padding:"0 24px",borderBottom:`1px solid ${th.border}`,background:th.header,backdropFilter:"blur(10px)"}}>
      <button onClick={()=>setOpen(true)} style={{marginRight:16,background:"none",border:"none",cursor:"pointer",color:th.textMuted,padding:4}}>
        <Icon path={ICONS.menu} size={22}/>
      </button>
      <div style={{flex:1}}>
        <h1 style={{color:th.text,fontWeight:700,fontSize:18,margin:0}}>{titles[active]}</h1>
        <p style={{color:th.textDim,fontSize:12,margin:0}}>{new Date().toLocaleDateString("en-PK",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</p>
      </div>
      {/* Language Toggle Button */}
      <button onClick={toggleLang} title={lang==="ur"?"Switch to English":"اردو میں جائیں"}
        style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:12,border:`1px solid ${th.border}`,cursor:"pointer",background:th.bgCard,color:th.text,marginRight:10,fontSize:13,fontWeight:700,letterSpacing:"0.05em"}}>
        {lang==="ur" ? "EN" : "اردو"}
      </button>
      {/* Theme Toggle */}
      <button onClick={th.toggle} style={{width:40,height:40,borderRadius:12,border:`1px solid ${th.border}`,cursor:"pointer",background:th.bgCard,color:th.textMuted,display:"flex",alignItems:"center",justifyContent:"center",marginRight:12}}>
        <Icon path={th.dark?ICONS.sun:ICONS.moon} size={18}/>
      </button>
      <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:12,fontWeight:700,background:"linear-gradient(135deg,#e74c3c,#c0392b)"}}>
        {user.name?.[0]||"U"}
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════
function Dashboard({ products, purchases, sales, staff }) {
  const th = useTheme();
  const {t} = useLang();
  const totalPurchase = purchases.reduce((s,p)=>s+(p.total||0),0);
  const totalSales    = sales.reduce((s,p)=>s+(p.total||0),0);
  const profit        = totalSales - totalPurchase;
  const lowStock      = products.filter(p=>p.stock<50);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:24}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
        <StatCard label={t.totalRevenue}    value={formatPKR(totalSales)}    icon={ICONS.trend_up} color="#1abc9c" sub={`${sales.length} ${t.transactions}`}/>
        <StatCard label={t.totalSpent}      value={formatPKR(totalPurchase)} icon={ICONS.purchase} color="#3498db" sub={`${purchases.length} ${t.orders}`}/>
        <StatCard label={t.netProfit}       value={formatPKR(profit)}        icon={ICONS.invoice}  color={profit>=0?"#2ecc71":"#e74c3c"} sub={profit>=0?t.profitable:t.loss}/>
        <StatCard label={t.inventoryItems}  value={products.length}          icon={ICONS.box}      color="#9b59b6" sub={`${staff.length} ${t.staffMembers}`}/>
      </div>
      {lowStock.length>0&&(
        <div style={{borderRadius:12,padding:"12px 16px",border:"1px solid rgba(251,191,36,0.3)",background:"rgba(251,191,36,0.08)",display:"flex",alignItems:"center",gap:12}}>
          <span style={{color:"#fbbf24"}}><Icon path={ICONS.warning} size={18}/></span>
          <span style={{color:"#fbbf24",fontSize:13,fontWeight:600}}>{t.lowStockAlert} </span>
          <span style={{color:th.textMuted,fontSize:13}}>{lowStock.map(p=>p.name).join(", ")}</span>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:24}}>
        <div style={{borderRadius:16,border:`1px solid ${th.border}`,overflow:"hidden",background:th.bgCard}}>
          <div style={{padding:"16px 20px",borderBottom:`1px solid ${th.border}`}}><h3 style={{color:th.text,fontWeight:700,margin:0}}>{t.recentSales}</h3></div>
          {sales.length===0&&<p style={{textAlign:"center",padding:"32px",color:th.textDim,fontSize:13}}>{t.noSalesYet}</p>}
          {sales.slice(-5).reverse().map((s,i)=>(
            <div key={i} style={{padding:"12px 20px",borderBottom:`1px solid ${th.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div>
                <p style={{color:th.text,fontSize:14,fontWeight:500,margin:0}}>{s.customer}</p>
                <p style={{color:th.textDim,fontSize:12,margin:0}}>{s.productName||s.product} · {s.date}</p>
              </div>
              <span style={{color:"#34d399",fontWeight:700,fontSize:14}}>{formatPKR(s.total)}</span>
            </div>
          ))}
        </div>
        <div style={{borderRadius:16,border:`1px solid ${th.border}`,overflow:"hidden",background:th.bgCard}}>
          <div style={{padding:"16px 20px",borderBottom:`1px solid ${th.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <h3 style={{color:th.text,fontWeight:700,margin:0}}>{t.recentProducts}</h3>
            <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,background:"rgba(155,89,182,0.15)",color:"#a78bfa"}}>{products.length}</span>
          </div>
          {products.length===0&&<p style={{textAlign:"center",padding:"32px",color:th.textDim,fontSize:13}}>{t.noProductsYet}</p>}
          {products.slice(-8).reverse().map((p,i)=>{
            const us=unitStyle(p.unit); const isLow=p.stock<50;
            return (
              <div key={i} style={{padding:"12px 20px",borderBottom:`1px solid ${th.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{color:th.text,fontSize:14,fontWeight:500,margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</p>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:2}}>
                    <span style={{color:th.textDim,fontSize:12}}>{p.category}</span>
                    <span style={{fontSize:10,padding:"2px 6px",borderRadius:20,background:us.bg,color:us.text,border:`0.5px solid ${us.border}`}}>{p.unit}</span>
                  </div>
                </div>
                <div style={{textAlign:"right",marginLeft:12}}>
                  <p style={{color:isLow?"#fbbf24":th.text,fontSize:14,fontWeight:700,margin:0}}>{p.stock}</p>
                  <p style={{color:th.textDim,fontSize:12,margin:0}}>{formatPKR(p.price)}/{p.unit}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// INVENTORY
// ═══════════════════════════════════════════════════════════════════════════
function InventoryPage({ products, loadProducts }) {
  const th = useTheme();
  const {t} = useLang();
  const [search,setSearch]=useState("");
  const [catFilter,setCatFilter]=useState("");
  const [showStockModal,setShowStockModal]=useState(null);
  const [stockAdj,setStockAdj]=useState("");
  const [adjType,setAdjType]=useState("add");
  const [saving,setSaving]=useState(false);

  const cats = [...new Set(products.map(p=>p.category))];
  const filtered = products.filter(p=>{
    const ms = p.name.toLowerCase().includes(search.toLowerCase());
    const mc = !catFilter || p.category===catFilter;
    return ms && mc;
  });

  const totalValue = products.reduce((s,p)=>s+(p.price*p.stock),0);
  const lowStockCount = products.filter(p=>p.stock<50).length;
  const outOfStockCount = products.filter(p=>p.stock===0).length;

  const adjustStock = async() => {
    if(!stockAdj||isNaN(Number(stockAdj))) return;
    setSaving(true);
    const res = await api.adjustStock(showStockModal._id,adjType,Number(stockAdj));
    if(res.success){await loadProducts();setShowStockModal(null);setStockAdj("");}
    else alert(res.message);
    setSaving(false);
  };

  const stockStatus = (stock) => {
    if(stock===0) return {label:t.outOfStock, color:"#f87171", bg:"rgba(239,68,68,0.1)"};
    if(stock<50)  return {label:t.lowStock,   color:"#fbbf24", bg:"rgba(251,191,36,0.1)"};
    return            {label:t.inStock,      color:"#34d399", bg:"rgba(52,211,153,0.1)"};
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
        <StatCard label={t.totalProducts}  value={products.length}       icon={ICONS.box}      color="#9b59b6"/>
        <StatCard label={t.inventoryValue} value={formatPKR(totalValue)} icon={ICONS.trend_up} color="#1abc9c"/>
        <StatCard label={t.lowStockItems}  value={lowStockCount}         icon={ICONS.warning}  color="#fbbf24"/>
        <StatCard label={t.outOfStock}     value={outOfStockCount}       icon={ICONS.close}    color="#f87171"/>
      </div>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{position:"relative",flex:1,minWidth:200}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:th.textMuted}}><Icon path={ICONS.search} size={16}/></span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search}
            style={{width:"100%",padding:"10px 14px 10px 38px",borderRadius:12,border:`1px solid ${th.border}`,background:th.bgCard,color:th.text,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
        </div>
        <select value={catFilter} onChange={e=>setCatFilter(e.target.value)} style={{padding:"10px 14px",borderRadius:12,border:`1px solid ${th.border}`,background:th.bgCard,color:th.text,fontSize:13,outline:"none"}}>
          <option value="">{t.allCategories}</option>
          {cats.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div style={{borderRadius:16,border:`1px solid ${th.border}`,overflow:"hidden",background:th.bgCard}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",fontSize:14,borderCollapse:"collapse"}}>
            <thead>
              <tr style={{borderBottom:`1px solid ${th.border}`,background:th.thHead}}>
                {[t.number,t.name,t.category,t.unit,t.priceUnit,t.stock,t.status,t.adjust].map(c=>(
                  <th key={c} style={{textAlign:"left",padding:"12px 16px",color:th.textMuted,fontSize:11,textTransform:"uppercase",fontWeight:600,whiteSpace:"nowrap"}}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length===0&&<tr><td colSpan={8} style={{textAlign:"center",padding:"48px",color:th.textDim}}>{t.noProductsFound}</td></tr>}
              {filtered.map((p,i)=>{
                const us=unitStyle(p.unit); const st=stockStatus(p.stock);
                const isPipe=p.category==="Pipe"; const isChader=p.category==="Chader";
                return (
                  <tr key={p._id} style={{borderBottom:`1px solid ${th.border}`}}
                    onMouseEnter={e=>e.currentTarget.style.background=th.rowHover}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <td style={{padding:"12px 16px",color:th.textDim}}>{i+1}</td>
                    <td style={{padding:"12px 16px",fontWeight:600,color:th.text}}>{p.name}</td>
                    <td style={{padding:"12px 16px"}}>
                      <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:600,background:isPipe?"rgba(41,128,185,0.15)":isChader?"rgba(26,188,156,0.15)":"rgba(155,89,182,0.15)",color:isPipe?"#60a5fa":isChader?"#34d399":"#a78bfa"}}>
                        {isPipe?"🔩 "+t.pipe:isChader?"📋 "+t.chader:p.category}
                      </span>
                    </td>
                    <td style={{padding:"12px 16px"}}><span style={{fontSize:11,padding:"3px 8px",borderRadius:20,background:us.bg,color:us.text,border:`0.5px solid ${us.border}`}}>{p.unit}</span></td>
                    <td style={{padding:"12px 16px",fontWeight:700,color:th.text}}>{formatPKR(p.price)}</td>
                    <td style={{padding:"12px 16px",fontWeight:700,color:p.stock<50?"#fbbf24":th.text}}>{p.stock}</td>
                    <td style={{padding:"12px 16px"}}><span style={{fontSize:11,padding:"3px 10px",borderRadius:20,background:st.bg,color:st.color,fontWeight:600}}>{st.label}</span></td>
                    <td style={{padding:"12px 16px"}}>
                      <button onClick={()=>{setShowStockModal(p);setStockAdj("");setAdjType("add")}}
                        style={{padding:"6px 12px",borderRadius:8,border:`1px solid ${th.border}`,background:"transparent",color:th.textMuted,cursor:"pointer",fontSize:12}}
                        onMouseEnter={e=>{e.currentTarget.style.borderColor="#1abc9c";e.currentTarget.style.color="#1abc9c"}}
                        onMouseLeave={e=>{e.currentTarget.style.borderColor=th.border;e.currentTarget.style.color=th.textMuted}}>
                        {t.adjust}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {showStockModal&&(
        <Modal title={`${t.adjustStock} — ${showStockModal.name}`} onClose={()=>setShowStockModal(null)}>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{padding:"12px 16px",borderRadius:12,background:th.bgCard,border:`1px solid ${th.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{color:th.textMuted,fontSize:13}}>{t.currentStockLabel}</span>
                <span style={{color:th.text,fontWeight:700,fontSize:16}}>{showStockModal.stock} {showStockModal.unit}</span>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {["add","remove"].map(a=>(
                <button key={a} onClick={()=>setAdjType(a)} style={{padding:"10px",borderRadius:12,border:`2px solid ${adjType===a?(a==="add"?"#1abc9c":"#f87171"):th.border}`,background:adjType===a?(a==="add"?"rgba(26,188,156,0.1)":"rgba(239,68,68,0.1)"):"transparent",color:adjType===a?(a==="add"?"#1abc9c":"#f87171"):th.textMuted,cursor:"pointer",fontWeight:700,fontSize:13}}>
                  {a==="add"?t.addStock:t.removeStock}
                </button>
              ))}
            </div>
            <FInput label={`${t.quantity} (${showStockModal.unit})`} type="number" value={stockAdj} onChange={setStockAdj} placeholder="0" min="0"/>
            <SaveBtn label={t.applyAdjustment} onClick={adjustStock} loading={saving}/>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PRODUCTS PAGE
// ═══════════════════════════════════════════════════════════════════════════
const EMPTY_FORM = {
  category:"", name:"",
  inch1:"", inch2:"", gauge:"", length:"", weight:"",
  basePrice:"", percentage:"", price:"",
  subType:"", stock:"", unit:"",
};

function CategorySelector({ value, onChange }) {
  const th = useTheme();
  const {t} = useLang();
  const cats = [
    {key:"Pipe",   label:t.pipe,   emoji:"🔩", desc:"Round / Square Pipes", color:"#60a5fa", border:"rgba(96,165,250,0.4)", bg:"rgba(96,165,250,0.1)"},
    {key:"Chader", label:t.chader, emoji:"📋", desc:"Dana / Sheet / Angle",  color:"#34d399", border:"rgba(52,211,153,0.4)", bg:"rgba(52,211,153,0.1)"},
  ];
  return (
    <div>
      <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10,display:"block"}}>
        {t.category} <span style={{color:"#f87171"}}>*</span>
      </label>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        {cats.map(c=>(
          <button key={c.key} type="button" onClick={()=>onChange(c.key)}
            style={{padding:"20px 16px",borderRadius:16,border:`2px solid ${value===c.key?c.border:th.border}`,background:value===c.key?c.bg:"transparent",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}}>
            <div style={{fontSize:28,marginBottom:6}}>{c.emoji}</div>
            <div style={{color:value===c.key?c.color:th.text,fontWeight:700,fontSize:16}}>{c.label}</div>
            <div style={{color:th.textDim,fontSize:11,marginTop:3}}>{c.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── PIPE FORM — Simple price per pipe + quantity calculator ───────────────
function PipeForm({ form, setForm }) {
  const th = useTheme();
  const {t} = useLang();
  const [calcQty, setCalcQty] = useState("1");

  const f = (k) => (v) => setForm(p=>({...p,[k]:v}));

  const handleInch1 = (v) => {
    setForm(p=>{
      const newForm = {...p, inch1:v};
      if(!p.inch2) newForm.inch2 = v;
      const i2 = newForm.inch2 || v;
      const size = [v,i2].filter(Boolean).join(" × ");
      newForm.name = [size, p.gauge].filter(Boolean).join(" ");
      return newForm;
    });
  };

  const handleInch2 = (v) => {
    setForm(p=>{
      const newForm = {...p, inch2:v};
      const size = [p.inch1,v].filter(Boolean).join(" × ");
      newForm.name = [size, p.gauge].filter(Boolean).join(" ");
      return newForm;
    });
  };

  const handleGauge = (v) => {
    setForm(p=>{
      const newForm = {...p, gauge:v};
      const size = [p.inch1,p.inch2].filter(Boolean).join(" × ");
      newForm.name = [size, v].filter(Boolean).join(" ");
      return newForm;
    });
  };

  const applyPercentage = () => {
    const base = parseFloat(form.basePrice);
    const pct  = parseFloat(form.percentage);
    if(isNaN(base)||isNaN(pct)) return;
    const final = base + (base * pct / 100);
    setForm(p=>({...p, price:final.toFixed(4)}));
  };

  const pricePerPipe = Number(form.price) || 0;
  const qty = Number(calcQty) || 1;
  const totalForQty = pricePerPipe * qty;

  const s = {background:th.input,border:`1px solid ${th.inputBorder}`,color:th.text,borderRadius:12,padding:"10px 14px",fontSize:14,outline:"none",width:"100%",boxSizing:"border-box"};

  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{padding:"10px 14px",borderRadius:10,background:"rgba(96,165,250,0.08)",border:"1px solid rgba(96,165,250,0.2)",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:16}}>🔩</span>
        <span style={{color:"#60a5fa",fontWeight:600,fontSize:13}}>{t.pipeDetails}</span>
      </div>

      {/* Inch selectors */}
      <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"end"}}>
        <div>
          <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>{t.inch1} <span style={{color:"#f87171"}}>*</span></label>
          <select value={form.inch1} onChange={e=>handleInch1(e.target.value)} style={s}>
            <option value="">...</option>
            {PIPE_INCHES.map(i=><option key={i} value={i} style={{background:th.bgModal}}>{i}</option>)}
          </select>
        </div>
        <div style={{paddingBottom:10,color:th.textMuted,fontSize:18,fontWeight:700,textAlign:"center"}}>×</div>
        <div>
          <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>{t.inch2} <span style={{color:"#f87171"}}>*</span></label>
          <select value={form.inch2} onChange={e=>handleInch2(e.target.value)} style={s}>
            <option value="">...</option>
            {PIPE_INCHES.map(i=><option key={i} value={i} style={{background:th.bgModal}}>{i}</option>)}
          </select>
        </div>
      </div>

      {/* Gauge + Unit */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <div>
          <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>{t.gauge} <span style={{color:"#f87171"}}>*</span></label>
          <select value={form.gauge} onChange={e=>handleGauge(e.target.value)} style={s}>
            <option value="">...</option>
            {PIPE_GAUGES.map(g=><option key={g} value={g} style={{background:th.bgModal}}>{g}</option>)}
          </select>
        </div>
        <FInput label={t.unit} value={form.unit} onChange={f("unit")} options={PIPE_UNITS} required/>
      </div>

      <FInput label={t.productName} value={form.name} onChange={f("name")} placeholder='e.g. 1-1/2" × 1-1/2" 16G' required hint={t.nameHint}/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FInput label={t.length} value={form.length} onChange={f("length")} placeholder="e.g. 20ft"/>
        <FInput label={t.weightPerPiece} type="number" value={form.weight} onChange={f("weight")} placeholder="e.g. 1.5" step="0.01"/>
      </div>

      {/* ── Percentage Pricing (OPTIONAL) ── */}
      <div style={{borderRadius:14,border:`1px solid rgba(96,165,250,0.2)`,background:"rgba(96,165,250,0.04)",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <Icon path={ICONS.percent} size={14}/>
          <span style={{color:"#60a5fa",fontWeight:700,fontSize:13}}>{t.percentagePricing}</span>
          <span style={{color:th.textDim,fontSize:11}}>{t.percentOptional}</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:10,alignItems:"end"}}>
          <div>
            <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>{t.basePrice}</label>
            <input type="number" value={form.basePrice} onChange={e=>setForm(p=>({...p,basePrice:e.target.value}))} placeholder="133.06" step="0.0001"
              style={{background:th.input,border:`1px solid ${th.inputBorder}`,color:th.text,borderRadius:12,padding:"10px 14px",fontSize:14,outline:"none",width:"100%",boxSizing:"border-box"}}
              onFocus={e=>e.target.style.borderColor="#60a5fa"} onBlur={e=>e.target.style.borderColor=th.inputBorder}/>
          </div>
          <div>
            <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>{t.percentage}</label>
            <input type="number" value={form.percentage} onChange={e=>setForm(p=>({...p,percentage:e.target.value}))} placeholder="-17.50" step="0.01"
              style={{background:th.input,border:`1px solid ${th.inputBorder}`,color:th.text,borderRadius:12,padding:"10px 14px",fontSize:14,outline:"none",width:"100%",boxSizing:"border-box"}}
              onFocus={e=>e.target.style.borderColor="#60a5fa"} onBlur={e=>e.target.style.borderColor=th.inputBorder}/>
          </div>
          <button type="button" onClick={applyPercentage}
            style={{padding:"10px 14px",borderRadius:12,border:"1px solid rgba(96,165,250,0.4)",background:"rgba(96,165,250,0.15)",color:"#60a5fa",cursor:"pointer",fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(96,165,250,0.3)"}
            onMouseLeave={e=>e.currentTarget.style.background="rgba(96,165,250,0.15)"}>
            {t.applyPercent}
          </button>
        </div>
        {form.basePrice&&form.percentage&&(
          <div style={{fontSize:12,color:th.textMuted}}>
            {formatPKR(parseFloat(form.basePrice))} {parseFloat(form.percentage)>=0?"+":`${form.percentage}%`} →{" "}
            <span style={{color:"#34d399",fontWeight:700}}>
              {formatPKR(parseFloat(form.basePrice)+parseFloat(form.basePrice)*parseFloat(form.percentage)/100)}
            </span>
          </div>
        )}
      </div>

      {/* ── Price per Pipe — Main field ── */}
      <div style={{borderRadius:14,border:"1px solid rgba(26,188,156,0.3)",background:"rgba(26,188,156,0.06)",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>💰</span>
          <span style={{color:"#34d399",fontWeight:700,fontSize:13}}>{t.pricePerPipe}</span>
        </div>
        <div>
          <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5,display:"block"}}>
            {t.pricePerPipe} <span style={{color:"#f87171"}}>*</span>
          </label>
          <input type="number" value={form.price} onChange={e=>setForm(p=>({...p,price:e.target.value}))} placeholder="e.g. 850"
            min="0" step="0.0001"
            style={{background:th.input,border:`2px solid rgba(26,188,156,0.4)`,color:th.text,borderRadius:12,padding:"12px 14px",fontSize:16,fontWeight:700,outline:"none",width:"100%",boxSizing:"border-box"}}
            onFocus={e=>e.target.style.borderColor="#1abc9c"} onBlur={e=>e.target.style.borderColor="rgba(26,188,156,0.4)"}/>
          <p style={{color:th.textDim,fontSize:11,margin:"4px 0 0"}}>{t.pricePerPipeHint}</p>
        </div>

        {/* ── Quantity Calculator ── */}
        {pricePerPipe > 0 && (
          <div style={{borderRadius:12,border:`1px solid ${th.border}`,background:th.bgCard,padding:"14px 16px",display:"flex",flexDirection:"column",gap:10}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <Icon path={ICONS.calc} size={15}/>
              <span style={{color:th.textMuted,fontSize:12,fontWeight:600}}>{t.quantityCalc}</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{flex:1}}>
                <label style={{color:th.textMuted,fontSize:11,display:"block",marginBottom:4}}>{t.numberOfPipes}</label>
                <input type="number" value={calcQty} onChange={e=>setCalcQty(e.target.value)} min="1" step="1" placeholder="1"
                  style={{background:th.input,border:`1px solid ${th.inputBorder}`,color:th.text,borderRadius:10,padding:"8px 12px",fontSize:15,fontWeight:700,outline:"none",width:"100%",boxSizing:"border-box",textAlign:"center"}}
                  onFocus={e=>e.target.style.borderColor="#1abc9c"} onBlur={e=>e.target.style.borderColor=th.inputBorder}/>
              </div>
              <div style={{color:th.textMuted,fontSize:20,fontWeight:700,paddingTop:18}}>=</div>
              <div style={{flex:1.5,textAlign:"center",paddingTop:10}}>
                <p style={{color:th.textDim,fontSize:11,margin:"0 0 2px"}}>{t.priceFor} {qty} {t.pipes}</p>
                <p style={{color:"#34d399",fontWeight:900,fontSize:22,margin:0}}>{formatPKR(totalForQty)}</p>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginTop:2}}>
              {[5,10,20,50].map(n=>(
                <button key={n} type="button" onClick={()=>setCalcQty(String(n))}
                  style={{padding:"6px 4px",borderRadius:8,border:`1px solid ${th.border}`,background:Number(calcQty)===n?"rgba(26,188,156,0.2)":"transparent",color:Number(calcQty)===n?"#34d399":th.textMuted,cursor:"pointer",fontSize:12,fontWeight:600}}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price preview */}
      {pricePerPipe > 0 && (
        <div style={{padding:"12px 16px",borderRadius:12,border:"1px solid rgba(26,188,156,0.3)",background:"rgba(26,188,156,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <p style={{color:th.textMuted,fontSize:11,margin:"0 0 2px"}}>{t.finalRate}</p>
            <p style={{color:"#34d399",fontWeight:900,fontSize:20,margin:0}}>
              {formatPKR(pricePerPipe)}
              <span style={{color:th.textMuted,fontSize:12,fontWeight:400}}> / {form.unit||"pipe"}</span>
            </p>
          </div>
          <span style={{fontSize:22}}>🔩</span>
        </div>
      )}
    </div>
  );
}

// ── CHADER FORM ───────────────────────────────────────────────────────────
function ChaderForm({ form, setForm }) {
  const th = useTheme();
  const {t, isUrdu} = useLang();
  const f = (k) => (v) => setForm(p=>({...p,[k]:v}));
  const selected = CHADER_TYPES.find(c=>c.key===form.subType);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div>
        <label style={{color:th.textMuted,fontSize:11,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10,display:"block"}}>
          {t.chaderType} <span style={{color:"#f87171"}}>*</span>
        </label>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))",gap:8}}>
          {CHADER_TYPES.map(ct=>(
            <button key={ct.key} type="button" onClick={()=>f("subType")(ct.key)}
              style={{padding:"12px 8px",borderRadius:12,border:`2px solid ${form.subType===ct.key?ct.border:th.border}`,background:form.subType===ct.key?ct.bg:"transparent",cursor:"pointer",textAlign:"center",transition:"all 0.15s"}}>
              <div style={{fontSize:20,marginBottom:4}}>{ct.emoji}</div>
              <div style={{color:form.subType===ct.key?ct.color:th.textMuted,fontWeight:700,fontSize:12}}>{isUrdu?ct.labelUr:ct.label}</div>
            </button>
          ))}
        </div>
      </div>
      <FInput label={t.productNameLabel} value={form.name} onChange={f("name")} placeholder={selected?(isUrdu?selected.labelUr:selected.label)+" 16G":""} required/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FInput label={t.unit} value={form.unit} onChange={f("unit")} options={CHADER_UNITS}/>
        <FInput label={t.openingStock} type="number" value={form.stock} onChange={f("stock")} placeholder="0" min="0"/>
      </div>
      <FInput label={t.pricePerUnit} type="number" value={form.price} onChange={f("price")} placeholder="e.g. 18300" required min="0"/>
      {form.price && Number(form.price)>0 && (
        <div style={{padding:"14px 18px",borderRadius:14,border:"1px solid rgba(52,211,153,0.3)",background:"rgba(52,211,153,0.06)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <p style={{color:th.textMuted,fontSize:11,margin:"0 0 2px"}}>{t.rate}</p>
            <p style={{color:"#34d399",fontWeight:900,fontSize:22,margin:0}}>
              {formatPKR(Number(form.price))}
              <span style={{color:th.textMuted,fontSize:13,fontWeight:400}}> / {form.unit||"unit"}</span>
            </p>
          </div>
          {selected&&<span style={{fontSize:28}}>{selected.emoji}</span>}
        </div>
      )}
    </div>
  );
}

function ProductsPage({ products, loadProducts }) {
  const th = useTheme();
  const {t} = useLang();
  const [showModal,setShowModal]=useState(false);
  const [form,setForm]=useState(EMPTY_FORM);
  const [editing,setEditing]=useState(null);
  const [saving,setSaving]=useState(false);
  const [catTab,setCatTab]=useState("all");

  const openAdd = () => { setForm(EMPTY_FORM); setEditing(null); setShowModal(true); };
  const openEdit = (d) => {
    setForm({
      category:d.category||"", name:d.name||"",
      inch1:d.inch1||"", inch2:d.inch2||"", gauge:d.gauge||"",
      length:d.length||"", weight:String(d.weight||""),
      basePrice:String(d.basePrice||""), percentage:String(d.percentage||""),
      subType:d.subType||"", stock:String(d.stock||""),
      price:String(d.price||""), unit:d.unit||"",
    });
    setEditing(d._id); setShowModal(true);
  };

  const save = async() => {
    if(!form.name||!form.price||!form.category) return;
    setSaving(true);
    let payload = {name:form.name,category:form.category,stock:Number(form.stock)||0,price:Number(form.price)||0,unit:form.unit};
    if(form.category==="Pipe") {
      payload = {...payload,inch1:form.inch1,inch2:form.inch2,gauge:form.gauge,length:form.length,weight:Number(form.weight)||0,basePrice:Number(form.basePrice)||0,percentage:Number(form.percentage)||0,size:[form.inch1,form.inch2].filter(Boolean).join(" × ")};
    } else if(form.category==="Chader") {
      payload = {...payload,subType:form.subType};
    }
    const res = editing ? await api.updateProduct(editing,payload) : await api.addProduct(payload);
    if(res.success){await loadProducts();setShowModal(false);}
    else alert(res.message);
    setSaving(false);
  };

  const del = async(d) => {
    if(!window.confirm(t.deleteProductConfirm)) return;
    const res = await api.deleteProduct(d._id);
    if(res.success) await loadProducts();
    else alert(res.message);
  };

  const displayed = catTab==="all" ? products : products.filter(p=>p.category===catTab);
  const pipes   = products.filter(p=>p.category==="Pipe").length;
  const chaders = products.filter(p=>p.category==="Chader").length;

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <div style={{display:"flex",gap:8}}>
          {[
            {key:"all",   label:`${t.all} (${products.length})`},
            {key:"Pipe",  label:`🔩 ${t.pipe} (${pipes})`},
            {key:"Chader",label:`📋 ${t.chader} (${chaders})`},
          ].map(tab=>(
            <button key={tab.key} onClick={()=>setCatTab(tab.key)}
              style={{padding:"8px 16px",borderRadius:20,border:`1.5px solid ${catTab===tab.key?"rgba(26,188,156,0.5)":th.border}`,background:catTab===tab.key?"rgba(26,188,156,0.1)":"transparent",color:catTab===tab.key?"#1abc9c":th.textMuted,cursor:"pointer",fontSize:13,fontWeight:600}}>
              {tab.label}
            </button>
          ))}
        </div>
        <button onClick={openAdd} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 18px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#1abc9c,#2980b9)",color:"white",fontWeight:600,fontSize:14}}>
          <Icon path={ICONS.plus} size={16}/>{t.addProduct}
        </button>
      </div>

      <Table
        cols={[t.number,t.name,t.category,t.size,t.gauge,t.unit,t.priceUnit,t.stock]}
        rows={displayed.map((p,i)=>{
          const us=unitStyle(p.unit); const isPipe=p.category==="Pipe"; const isChader=p.category==="Chader";
          const chaderType=CHADER_TYPES.find(c=>c.key===p.subType);
          const sizeLabel=isPipe?[p.inch1,p.inch2].filter(Boolean).join(" × ")||p.size||"—":"";
          return {
            data:p,
            cells:[
              <span style={{color:th.textDim,fontSize:12}}>{i+1}</span>,
              <span style={{fontWeight:600,color:th.text}}>{p.name}</span>,
              <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:600,background:isPipe?"rgba(41,128,185,0.15)":isChader?"rgba(26,188,156,0.15)":"rgba(155,89,182,0.15)",color:isPipe?"#60a5fa":isChader?"#34d399":"#a78bfa"}}>
                {isPipe?"🔩 "+t.pipe:isChader?"📋 "+t.chader:p.category}
              </span>,
              <span style={{color:th.textMuted,fontSize:12}}>
                {isPipe&&sizeLabel}
                {isChader&&chaderType?<span>{chaderType.emoji} {chaderType.label}</span>:""}
                {isChader&&!chaderType&&p.subType?p.subType:""}
                {!isPipe&&!isChader?"—":""}
              </span>,
              <span style={{color:th.textMuted,fontSize:12}}>{isPipe?(p.gauge||"—"):"—"}</span>,
              <span style={{fontSize:11,padding:"2px 8px",borderRadius:20,background:us.bg,color:us.text,border:`0.5px solid ${us.border}`}}>{p.unit}</span>,
              <span style={{fontWeight:700,color:th.text}}>{formatPKR(p.price)}</span>,
              <span style={{color:p.stock<50?"#fbbf24":th.text,fontWeight:600}}>{p.stock}</span>,
            ]
          };
        })}
        onEdit={openEdit} onDelete={del}
      />

      {showModal&&(
        <Modal title={editing?t.editProduct:t.addProduct} onClose={()=>setShowModal(false)}>
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            {!editing ? (
              <CategorySelector value={form.category} onChange={v=>setForm({...EMPTY_FORM,category:v})}/>
            ) : (
              <div style={{padding:"10px 14px",borderRadius:10,background:th.bgCard,border:`1px solid ${th.border}`,display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:18}}>{form.category==="Pipe"?"🔩":"📋"}</span>
                <span style={{color:form.category==="Pipe"?"#60a5fa":"#34d399",fontWeight:700,fontSize:14}}>{form.category==="Pipe"?t.pipe:t.chader}</span>
              </div>
            )}
            {form.category==="Pipe"   && <PipeForm   form={form} setForm={setForm}/>}
            {form.category==="Chader" && <ChaderForm form={form} setForm={setForm}/>}
            {form.category && <SaveBtn onClick={save} loading={saving} label={saving?t.saving:editing?t.updateProduct:t.saveProduct}/>}
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PURCHASE PAGE
// ═══════════════════════════════════════════════════════════════════════════
function PurchasePage({ purchases, products, loadPurchases, loadProducts }) {
  const th = useTheme();
  const {t} = useLang();
  const [showModal,setShowModal]=useState(false);
  const [form,setForm]=useState({supplier:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:""});
  const [editing,setEditing]=useState(null);
  const [saving,setSaving]=useState(false);
  const f=(k)=>(v)=>setForm(p=>({...p,[k]:v}));

  const openAdd = () => { setForm({supplier:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:`PO-${Date.now().toString().slice(-4)}`}); setEditing(null); setShowModal(true); };
  const openEdit = (d) => { setForm({supplier:d.supplier,productId:d.product?._id||d.product,qty:String(d.qty),rate:String(d.rate),date:d.date,invoice:d.invoice}); setEditing(d._id); setShowModal(true); };

  const save = async() => {
    if(!form.supplier||!form.productId||!form.qty||!form.rate) return;
    setSaving(true);
    const payload = {...form,qty:Number(form.qty),rate:Number(form.rate)};
    const res = editing ? await api.updatePurchase(editing,payload) : await api.addPurchase(payload);
    if(res.success){await loadPurchases();await loadProducts();setShowModal(false);}
    else alert(res.message);
    setSaving(false);
  };

  const del = async(d) => {
    if(!window.confirm(t.deletePurchaseConfirm)) return;
    const res = await api.deletePurchase(d._id);
    if(res.success){await loadPurchases();await loadProducts();}
    else alert(res.message);
  };

  const selProd = products.find(p=>p._id===form.productId);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <p style={{color:th.textMuted,fontSize:14,margin:0}}>{purchases.length} {t.purchaseRecords}</p>
        <button onClick={openAdd} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 16px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#1abc9c,#2980b9)",color:"white",fontWeight:600,fontSize:14}}>
          <Icon path={ICONS.plus} size={16}/>{t.addPurchase}
        </button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
        <StatCard label={t.totalSpent}  value={formatPKR(purchases.reduce((s,p)=>s+(p.total||0),0))} icon={ICONS.purchase} color="#3498db"/>
        <StatCard label={t.totalOrders} value={purchases.length} icon={ICONS.box} color="#9b59b6"/>
      </div>
      <Table
        cols={[t.invoiceNum,t.date,t.supplier,t.products,t.quantity,t.rate,t.totalLabel]}
        rows={purchases.map(p=>({data:p,cells:[
          <span style={{fontFamily:"monospace",color:"#60a5fa",fontSize:12}}>{p.invoice}</span>,
          p.date, p.supplier, p.productName||p.product?.name||"—",
          `${p.qty} ${p.product?.unit||"pcs"}`,
          formatPKR(p.rate),
          <span style={{fontWeight:700,color:th.text}}>{formatPKR(p.total)}</span>,
        ]}))}
        onEdit={openEdit} onDelete={del}
      />
      {showModal&&(
        <Modal title={editing?t.editPurchase:t.addPurchase} onClose={()=>setShowModal(false)}>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.invoiceNum} value={form.invoice} onChange={f("invoice")}/>
              <FInput label={t.date} type="date" value={form.date} onChange={f("date")}/>
            </div>
            <FInput label={t.supplier} value={form.supplier} onChange={f("supplier")} required/>
            <FInput label={t.selectProduct} value={form.productId}
              onChange={v=>{f("productId")(v);const pr=products.find(x=>x._id===v);if(pr)f("rate")(String(pr.price));}}
              options={products.map(p=>({value:p._id,label:`${p.name} (${p.unit}) — ${t.stock}: ${p.stock}`}))} required/>
            {selProd&&(
              <div style={{padding:"10px 14px",borderRadius:10,background:th.bgCard,border:`1px solid ${th.border}`,fontSize:12,color:th.textMuted}}>
                {t.currentStockLabel}: <strong style={{color:th.text}}>{selProd.stock} {selProd.unit}</strong>
              </div>
            )}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.quantity} type="number" value={form.qty} onChange={f("qty")} placeholder="0" required min="0"/>
              <FInput label={t.ratePKR} type="number" value={form.rate} onChange={f("rate")} placeholder="0" required min="0"/>
            </div>
            {form.qty&&form.rate&&(
              <div style={{padding:"12px 16px",borderRadius:12,border:"1px solid rgba(26,188,156,0.3)",background:"rgba(26,188,156,0.1)"}}>
                <p style={{color:th.textMuted,fontSize:12,margin:0}}>{t.totalAmount}</p>
                <p style={{color:"#34d399",fontWeight:900,fontSize:20,margin:"4px 0 0"}}>{formatPKR(Number(form.qty)*Number(form.rate))}</p>
              </div>
            )}
            <SaveBtn onClick={save} loading={saving} label={saving?t.saving:t.save}/>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SALES PAGE
// ═══════════════════════════════════════════════════════════════════════════
function SalesPage({ sales, products, loadSales, loadProducts }) {
  const th = useTheme();
  const {t} = useLang();
  const [showModal,setShowModal]=useState(false);
  const [form,setForm]=useState({customer:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:""});
  const [editing,setEditing]=useState(null);
  const [saving,setSaving]=useState(false);
  const f=(k)=>(v)=>setForm(p=>({...p,[k]:v}));

  const openAdd = () => { setForm({customer:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:`INV-${Date.now().toString().slice(-4)}`}); setEditing(null); setShowModal(true); };
  const openEdit = (d) => { setForm({customer:d.customer,productId:d.product?._id||d.product,qty:String(d.qty),rate:String(d.rate),date:d.date,invoice:d.invoice}); setEditing(d._id); setShowModal(true); };

  const save = async() => {
    if(!form.customer||!form.productId||!form.qty||!form.rate) return;
    setSaving(true);
    const payload = {...form,qty:Number(form.qty),rate:Number(form.rate)};
    const res = editing ? await api.updateSale(editing,payload) : await api.addSale(payload);
    if(res.success){await loadSales();await loadProducts();setShowModal(false);}
    else alert(res.message);
    setSaving(false);
  };

  const del = async(d) => {
    if(!window.confirm(t.deleteSaleConfirm)) return;
    const res = await api.deleteSale(d._id);
    if(res.success){await loadSales();await loadProducts();}
    else alert(res.message);
  };

  const selProd = products.find(p=>p._id===form.productId);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <p style={{color:th.textMuted,fontSize:14,margin:0}}>{sales.length} {t.salesRecords}</p>
        <button onClick={openAdd} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 16px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#1abc9c,#2980b9)",color:"white",fontWeight:600,fontSize:14}}>
          <Icon path={ICONS.plus} size={16}/>{t.addSale}
        </button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
        <StatCard label={t.totalRevenue}  value={formatPKR(sales.reduce((s,p)=>s+(p.total||0),0))} icon={ICONS.trend_up} color="#1abc9c"/>
        <StatCard label={t.totalInvoices} value={sales.length} icon={ICONS.invoice} color="#e74c3c"/>
      </div>
      <Table
        cols={[t.invoiceNum,t.date,t.customer,t.products,t.quantity,t.rate,t.totalLabel]}
        rows={sales.map(s=>({data:s,cells:[
          <span style={{fontFamily:"monospace",color:"#34d399",fontSize:12}}>{s.invoice}</span>,
          s.date, s.customer, s.productName||s.product?.name||"—",
          `${s.qty} ${s.product?.unit||"pcs"}`,
          formatPKR(s.rate),
          <span style={{fontWeight:700,color:th.text}}>{formatPKR(s.total)}</span>,
        ]}))}
        onEdit={openEdit} onDelete={del}
      />
      {showModal&&(
        <Modal title={editing?t.editSale:t.addSale} onClose={()=>setShowModal(false)}>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.invoiceNum} value={form.invoice} onChange={f("invoice")}/>
              <FInput label={t.date} type="date" value={form.date} onChange={f("date")}/>
            </div>
            <FInput label={t.customer} value={form.customer} onChange={f("customer")} required/>
            <FInput label={t.selectProduct} value={form.productId}
              onChange={v=>{f("productId")(v);const pr=products.find(x=>x._id===v);if(pr)f("rate")(String(pr.price));}}
              options={products.map(p=>({value:p._id,label:`${p.name} — ${formatPKR(p.price)}/${p.unit} (${t.stock}: ${p.stock})`}))} required/>
            {selProd&&(
              <div style={{padding:"10px 14px",borderRadius:10,background:th.bgCard,border:`1px solid ${selProd.stock<50?"rgba(251,191,36,0.3)":th.border}`,fontSize:12,color:th.textMuted}}>
                {t.availableStock}: <strong style={{color:selProd.stock<50?"#fbbf24":th.text}}>{selProd.stock} {selProd.unit}</strong>
                {selProd.stock<50&&<span style={{color:"#fbbf24"}}> ⚠</span>}
              </div>
            )}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.quantity} type="number" value={form.qty} onChange={f("qty")} placeholder="0" required min="0"/>
              <FInput label={t.ratePKR} type="number" value={form.rate} onChange={f("rate")} placeholder="0" required min="0"/>
            </div>
            {form.qty&&form.rate&&(
              <div style={{padding:"12px 16px",borderRadius:12,border:"1px solid rgba(26,188,156,0.3)",background:"rgba(26,188,156,0.1)"}}>
                <p style={{color:th.textMuted,fontSize:12,margin:0}}>{t.invoiceTotal}</p>
                <p style={{color:"#34d399",fontWeight:900,fontSize:20,margin:"4px 0 0"}}>{formatPKR(Number(form.qty)*Number(form.rate))}</p>
              </div>
            )}
            <SaveBtn onClick={save} loading={saving} label={saving?t.saving:t.save}/>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// STAFF PAGE
// ═══════════════════════════════════════════════════════════════════════════
function StaffPage({ staff, loadStaff }) {
  const th = useTheme();
  const {t} = useLang();
  const [showModal,setShowModal]=useState(false);
  const [form,setForm]=useState({name:"",email:"",password:""});
  const [editing,setEditing]=useState(null);
  const [saving,setSaving]=useState(false);
  const [invited,setInvited]=useState(null);
  const f=(k)=>(v)=>setForm(p=>({...p,[k]:v}));

  const openAdd = () => { setForm({name:"",email:"",password:""}); setEditing(null); setShowModal(true); };
  const openEdit = (d) => { setForm({name:d.name,email:d.email,password:""}); setEditing(d._id); setShowModal(true); };

  const save = async() => {
    if(!form.name||!form.email||(!editing&&!form.password)) return;
    setSaving(true);
    const res = editing ? await api.updateStaff(editing,form) : await api.addStaff(form);
    if(res.success){await loadStaff();if(!editing)setInvited(res.staff);setShowModal(false);}
    else alert(res.message);
    setSaving(false);
  };

  const del = async(d) => {
    if(!window.confirm(t.deleteStaffConfirm)) return;
    const res = await api.deleteStaff(d._id);
    if(res.success) await loadStaff();
    else alert(res.message);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <p style={{color:th.textMuted,fontSize:14,margin:0}}>{staff.length} {t.staffMembers}</p>
        <button onClick={openAdd} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 16px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#1abc9c,#2980b9)",color:"white",fontWeight:600,fontSize:14}}>
          <Icon path={ICONS.plus} size={16}/>{t.addStaff}
        </button>
      </div>
      {invited&&(
        <div style={{borderRadius:16,padding:16,border:"1px solid rgba(26,188,156,0.3)",display:"flex",alignItems:"flex-start",gap:12,background:"rgba(26,188,156,0.08)"}}>
          <span style={{color:"#34d399"}}><Icon path={ICONS.mail} size={20}/></span>
          <div style={{flex:1}}>
            <p style={{color:"#34d399",fontWeight:600,fontSize:14,margin:"0 0 4px"}}>{t.staffCreated}</p>
            <p style={{color:th.textMuted,fontSize:12,margin:0}}><strong>{invited.name}</strong> · <span style={{color:"#60a5fa"}}>{invited.email}</span></p>
          </div>
          <button onClick={()=>setInvited(null)} style={{background:"none",border:"none",cursor:"pointer",color:th.textDim,padding:4}}><Icon path={ICONS.close} size={16}/></button>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
        <div style={{borderRadius:16,padding:20,border:"1px solid rgba(243,156,18,0.2)",background:th.bgCard}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <div style={{width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:900,fontSize:18,background:"linear-gradient(135deg,#f39c12,#e67e22)"}}>A</div>
            <div><p style={{color:th.text,fontWeight:700,margin:0}}>Admin</p><p style={{color:"#fbbf24",fontSize:12,margin:0}}>admin@steelpos.com</p></div>
          </div>
          <span style={{display:"inline-block",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,background:"rgba(243,156,18,0.2)",color:"#fbbf24"}}>👑 {t.administrator}</span>
        </div>
        {staff.map(s=>(
          <div key={s._id} style={{borderRadius:16,padding:20,border:`1px solid ${th.border}`,background:th.bgCard}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <div style={{width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:900,fontSize:18,background:"linear-gradient(135deg,#3498db,#2980b9)"}}>{s.name?.[0]?.toUpperCase()}</div>
              <div style={{flex:1,overflow:"hidden"}}>
                <p style={{color:th.text,fontWeight:700,margin:0}}>{s.name}</p>
                <p style={{color:th.textMuted,fontSize:12,margin:0}}>{s.email}</p>
              </div>
            </div>
            <span style={{display:"inline-block",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,marginBottom:12,background:"rgba(52,152,219,0.2)",color:"#60a5fa"}}>👤 {t.staffRole}</span>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>openEdit(s)} style={{flex:1,padding:"7px",borderRadius:10,fontSize:12,color:"#93c5fd",border:"1px solid rgba(59,130,246,0.3)",background:"transparent",cursor:"pointer"}}>{t.edit}</button>
              <button onClick={()=>del(s)} style={{flex:1,padding:"7px",borderRadius:10,fontSize:12,color:"#fca5a5",border:"1px solid rgba(239,68,68,0.3)",background:"transparent",cursor:"pointer"}}>{t.delete}</button>
            </div>
          </div>
        ))}
      </div>
      {showModal&&(
        <Modal title={editing?t.editStaff:t.addStaff} onClose={()=>setShowModal(false)}>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <FInput label={t.fullName} value={form.name} onChange={f("name")} required/>
            <FInput label={t.emailAddress} type="email" value={form.email} onChange={f("email")} required/>
            <FInput label={t.password} type="password" value={form.password} onChange={f("password")} placeholder={editing?t.passwordHint:t.passwordCreate} required={!editing}/>
            <SaveBtn label={saving?t.saving:editing?t.updateStaff:t.createStaff} onClick={save} loading={saving}/>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BILLING PAGE
// ═══════════════════════════════════════════════════════════════════════════
function BillingPage({ sales, products, loadSales, loadProducts, currentUser }) {
  const th = useTheme();
  const {t} = useLang();
  const [showSaleModal,setShowSaleModal]=useState(false);
  const [form,setForm]=useState({customer:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:""});
  const [saving,setSaving]=useState(false);
  const [successMsg,setSuccessMsg]=useState("");
  const f=(k)=>(v)=>setForm(p=>({...p,[k]:v}));

  const mySales = sales.filter(s=>s.staffEmail===currentUser.email||s.staff?.email===currentUser.email||s.staff===currentUser.id);
  const openNewSale = () => { setForm({customer:"",productId:"",qty:"",rate:"",date:todayStr(),invoice:`INV-${Date.now().toString().slice(-4)}`}); setShowSaleModal(true); };

  const saveSale = async() => {
    if(!form.customer||!form.productId||!form.qty||!form.rate) return;
    setSaving(true);
    const res = await api.addSale({...form,qty:Number(form.qty),rate:Number(form.rate)});
    if(res.success){
      await loadSales();await loadProducts();setShowSaleModal(false);
      setSuccessMsg(`${form.invoice} — ${formatPKR(Number(form.qty)*Number(form.rate))}`);
      setTimeout(()=>setSuccessMsg(""),4000);
    } else alert(res.message);
    setSaving(false);
  };

  const selProd = products.find(p=>p._id===form.productId);
  const today=todayStr();
  const todaySales=mySales.filter(s=>s.date===today);
  const todayRevenue=todaySales.reduce((s,x)=>s+(x.total||0),0);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {successMsg&&(
        <div style={{borderRadius:12,padding:"12px 16px",border:"1px solid rgba(52,211,153,0.4)",background:"rgba(52,211,153,0.1)",display:"flex",alignItems:"center",gap:12}}>
          <span style={{color:"#34d399"}}><Icon path={ICONS.check} size={18}/></span>
          <span style={{color:"#34d399",fontSize:14,fontWeight:600}}>✅ {t.saleRecorded} {successMsg}</span>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
        <StatCard label={t.todayRevenue}     value={formatPKR(todayRevenue)}                             icon={ICONS.trend_up} color="#1abc9c" sub={`${todaySales.length} ${t.todayInvoices}`}/>
        <StatCard label={t.myTotalSales}     value={formatPKR(mySales.reduce((s,p)=>s+(p.total||0),0))} icon={ICONS.invoice}  color="#3498db" sub={`${mySales.length} ${t.totalLabel}`}/>
        <StatCard label={t.productsInStock}  value={products.filter(p=>p.stock>0).length}               icon={ICONS.box}      color="#9b59b6"/>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <h3 style={{color:th.text,fontWeight:700,margin:0}}>{t.billingCounter}</h3>
        <button onClick={openNewSale} style={{display:"flex",alignItems:"center",gap:8,padding:"12px 20px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#1abc9c,#2980b9)",color:"white",fontWeight:700,fontSize:14}}>
          <Icon path={ICONS.plus} size={18}/>{t.newSaleInvoice}
        </button>
      </div>
      <Table
        cols={[t.invoiceNum,t.date,t.customer,t.products,t.quantity,t.totalLabel]}
        rows={[...mySales].reverse().map(s=>({data:s,cells:[
          <span style={{fontFamily:"monospace",color:"#34d399",fontSize:12}}>{s.invoice}</span>,
          s.date, s.customer, s.productName||s.product?.name||"—",
          `${s.qty} ${s.product?.unit||"pcs"}`,
          <span style={{fontWeight:700,color:th.text}}>{formatPKR(s.total)}</span>,
        ]}))}
      />
      {showSaleModal&&(
        <Modal title={t.newSale} onClose={()=>setShowSaleModal(false)}>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.invoiceNum} value={form.invoice} onChange={f("invoice")}/>
              <FInput label={t.date} type="date" value={form.date} onChange={f("date")}/>
            </div>
            <FInput label={t.customer} value={form.customer} onChange={f("customer")} required/>
            <FInput label={t.selectProduct} value={form.productId}
              onChange={v=>{f("productId")(v);const pr=products.find(x=>x._id===v);if(pr)f("rate")(String(pr.price));}}
              options={products.filter(p=>p.stock>0).map(p=>({value:p._id,label:`${p.name} — ${formatPKR(p.price)}/${p.unit} (${t.stock}: ${p.stock})`}))} required/>
            {selProd&&(
              <div style={{padding:"10px 14px",borderRadius:10,background:th.bgCard,border:`1px solid ${th.border}`,fontSize:13,color:th.textMuted}}>
                {t.availableStock}: <strong style={{color:th.text}}>{selProd.stock} {selProd.unit}</strong>
              </div>
            )}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <FInput label={t.quantity} type="number" value={form.qty} onChange={f("qty")} placeholder="0" required min="1"/>
              <FInput label={t.saleRate} type="number" value={form.rate} onChange={f("rate")} placeholder="0" required min="0"/>
            </div>
            {form.qty&&form.rate&&(
              <div style={{padding:"14px 18px",borderRadius:12,border:"1px solid rgba(26,188,156,0.3)",background:"rgba(26,188,156,0.08)"}}>
                <p style={{color:th.textMuted,fontSize:11,margin:"0 0 4px"}}>{t.invoiceTotal}</p>
                <p style={{color:"#34d399",fontWeight:900,fontSize:28,margin:0}}>{formatPKR(Number(form.qty)*Number(form.rate))}</p>
              </div>
            )}
            <SaveBtn label={saving?t.saving:t.saveCreateInvoice} onClick={saveSale} loading={saving}/>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════
function AppInner() {
  const th = useTheme();
  const {t} = useLang();
  const [user,setUser]=useState(null);
  const [active,setActive]=useState("dashboard");
  const [sidebarOpen,setSidebarOpen]=useState(false);
  const [loading,setLoading]=useState(true);
  const [products,setProducts]=useState([]);
  const [purchases,setPurchases]=useState([]);
  const [sales,setSales]=useState([]);
  const [staff,setStaff]=useState([]);

  const loadProducts  = async() => { const r=await api.getProducts();  if(r.success) setProducts(r.products); };
  const loadPurchases = async() => { const r=await api.getPurchases(); if(r.success) setPurchases(r.purchases); };
  const loadSales     = async() => { const r=await api.getSales();     if(r.success) setSales(r.sales); };
  const loadStaff     = async() => { const r=await api.getStaff();     if(r.success) setStaff(r.staff); };

  useEffect(()=>{
    const token = localStorage.getItem("steelpos_token");
    if(token){
      fetch(`${API}/auth/me`,{headers:authHeaders()}).then(r=>r.json()).then(data=>{
        if(data.success){setUser(data.user);setActive(data.user.role==="admin"?"dashboard":"billing");}
        else localStorage.removeItem("steelpos_token");
        setLoading(false);
      }).catch(()=>setLoading(false));
    } else setLoading(false);
  },[]);

  useEffect(()=>{
    if(user){loadProducts();loadSales();if(user.role==="admin"){loadPurchases();loadStaff();}}
  },[user]);

  const handleLogin  = (u) => { setUser(u); setActive(u.role==="admin"?"dashboard":"billing"); };
  const handleLogout = ()  => { localStorage.removeItem("steelpos_token"); setUser(null); setActive("dashboard"); setProducts([]); setPurchases([]); setSales([]); setStaff([]); };

  if(loading) return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0d1117"}}>
      <div style={{textAlign:"center"}}>
        <div style={{color:"white",fontWeight:900,fontSize:28,letterSpacing:"0.2em",fontFamily:"monospace",marginBottom:16}}>STEEL<span style={{color:"#1abc9c"}}>POS</span></div>
        <p style={{color:"#4b5563",fontSize:14}}>{t.loading}</p>
      </div>
    </div>
  );

  if(!user) return <LoginPage onLogin={handleLogin}/>;

  return (
    <div style={{display:"flex",height:"100vh",overflow:"hidden",background:th.bg}}>
      <Sidebar user={user} active={active} setActive={setActive} onLogout={handleLogout} open={sidebarOpen} setOpen={setSidebarOpen}/>
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
        <Topbar active={active} user={user} setOpen={setSidebarOpen}/>
        <main style={{flex:1,overflowY:"auto",padding:"24px"}}>
          {user.role==="admin"&&(
            <>
              {active==="dashboard"&&<Dashboard products={products} purchases={purchases} sales={sales} staff={staff}/>}
              {active==="inventory"&&<InventoryPage products={products} loadProducts={loadProducts}/>}
              {active==="products" &&<ProductsPage  products={products} loadProducts={loadProducts}/>}
              {active==="purchase" &&<PurchasePage  purchases={purchases} products={products} loadPurchases={loadPurchases} loadProducts={loadProducts}/>}
              {active==="sales"    &&<SalesPage     sales={sales} products={products} loadSales={loadSales} loadProducts={loadProducts}/>}
              {active==="staff"    &&<StaffPage     staff={staff} loadStaff={loadStaff}/>}
            </>
          )}
          {user.role==="staff"&&(
            <BillingPage sales={sales} products={products} loadSales={loadSales} loadProducts={loadProducts} currentUser={user}/>
          )}
        </main>
      </div>
    </div>
  );
}

export default function SteelPOS() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AppInner/>
      </LangProvider>
    </ThemeProvider>
  );
}