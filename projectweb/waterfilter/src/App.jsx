import React, { useState } from 'react';
import { Droplets, Shield, Zap, Award, Phone, Mail, MapPin, X, CheckCircle, Star } from 'lucide-react';

const WaterFilterWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'AquaPure RO-500',
      price: '฿12,900',
      image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80',
      features: ['กรอง RO 5 ขั้นตอน', 'ผลิตน้ำ 50 ลิตร/วัน', 'รับประกัน 1 ปี'],
      details: {
        system: 'RO 5 ขั้นตอน',
        filtration: '0.0001 ไมครอน',
        capacity: '50 ลิตร/วัน',
        size: '35x15x40 ซม.',
        warranty: '1 ปี',
        suitable: 'บ้าน, คอนโด'
      }
    },
    {
      id: 2,
      name: 'PureFlow UV-800',
      price: '฿18,500',
      image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&q=80',
      features: ['ระบบ UV ฆ่าเชื้อ', 'ผลิตน้ำ 80 ลิตร/วัน', 'ประหยัดพลังงาน'],
      details: {
        system: 'RO + UV 6 ขั้นตอน',
        filtration: '0.0001 ไมครอน + UV',
        capacity: '80 ลิตร/วัน',
        size: '40x18x45 ซม.',
        warranty: '1 ปี',
        suitable: 'บ้าน, ร้านอาหาร'
      }
    },
    {
      id: 3,
      name: 'CrystalClear UF-1000',
      price: '฿24,900',
      image: 'https://images.unsplash.com/photo-1584555613497-9ecf9dd06f68?w=800&q=80',
      features: ['เทคโนโลยี UF', 'ผลิตน้ำ 100 ลิตร/วัน', 'ทนทานสูงสุด'],
      details: {
        system: 'UF + RO 7 ขั้นตอน',
        filtration: '0.00001 ไมครอน',
        capacity: '100 ลิตร/วัน',
        size: '45x20x50 ซม.',
        warranty: '2 ปี',
        suitable: 'ร้านอาหาร, โรงงาน'
      }
    },
    {
      id: 4,
      name: 'EcoFilter Pro-600',
      price: '฿15,900',
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80',
      features: ['ประหยัดพลังงาน 30%', 'ผลิตน้ำ 60 ลิตร/วัน', 'เงียบ 35 dB'],
      details: {
        system: 'RO 5 ขั้นตอน',
        filtration: '0.0001 ไมครอน',
        capacity: '60 ลิตร/วัน',
        size: '38x16x42 ซม.',
        warranty: '1 ปี',
        suitable: 'บ้าน, สำนักงาน'
      }
    },
    {
      id: 5,
      name: 'SmartPure IoT-900',
      price: '฿29,900',
      image: 'https://images.unsplash.com/photo-1523901839036-a3030662f220?w=800&q=80',
      features: ['เชื่อมต่อ IoT', 'ผลิตน้ำ 90 ลิตร/วัน', 'จอแสดงผลดิจิทัล'],
      details: {
        system: 'RO + UV + IoT 8 ขั้นตอน',
        filtration: '0.00001 ไมครอน + UV',
        capacity: '90 ลิตร/วัน',
        size: '48x22x52 ซม.',
        warranty: '2 ปี',
        suitable: 'บ้าน, ร้านอาหาร, สำนักงาน'
      }
    },
    {
      id: 6,
      name: 'BasicClean Home-300',
      price: '฿8,900',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80',
      features: ['กรอง 4 ขั้นตอน', 'ผลิตน้ำ 30 ลิตร/วัน', 'ราคาประหยัด'],
      details: {
        system: 'RO 4 ขั้นตอน',
        filtration: '0.001 ไมครอน',
        capacity: '30 ลิตร/วัน',
        size: '32x14x38 ซม.',
        warranty: '1 ปี',
        suitable: 'บ้าน, คอนโด'
      }
    }
  ];

  const reviews = [
    { name: 'คุณสมชาย ใจดี', rating: 5, comment: 'น้ำสะอาด รสชาติดี ใช้มา 6 เดือนแล้วพึงพอใจมาก' },
    { name: 'คุณวิภา สุขใจ', rating: 5, comment: 'บริการดีเยี่ยม ติดตั้งรวดเร็ว คุณภาพน้ำดีมาก' },
    { name: 'คุณประเสริฐ มั่นคง', rating: 5, comment: 'ราคาคุ้มค่า เครื่องทำงานเงียบ แนะนำเลยครับ' }
  ];

  const ProductModal = ({ product, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10">
          <X size={28} />
        </button>
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded-xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h2>
            <p className="text-4xl font-bold text-blue-600 mb-6">{product.price}</p>
            
            <div className="space-y-4 mb-6">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-xl p-6 space-y-3">
              <h3 className="font-bold text-xl text-gray-800 mb-4">รายละเอียดเพิ่มเติม</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="font-semibold">ระบบกรอง:</span> {product.details.system}</div>
                <div><span className="font-semibold">ความละเอียด:</span> {product.details.filtration}</div>
                <div><span className="font-semibold">ปริมาณน้ำ:</span> {product.details.capacity}</div>
                <div><span className="font-semibold">ขนาดเครื่อง:</span> {product.details.size}</div>
                <div><span className="font-semibold">การรับประกัน:</span> {product.details.warranty}</div>
                <div><span className="font-semibold">เหมาะสำหรับ:</span> {product.details.suitable}</div>
              </div>
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-semibold shadow-lg">
              ติดต่อสอบถาม
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        </div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplets size={40} className="text-cyan-200" />
                <span className="text-cyan-100 font-semibold">เครื่องกรองน้ำคุณภาพ</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                น้ำสะอาดทุกหยด<br />
                <span className="text-cyan-200">เพื่อสุขภาพที่ดีกว่า</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                เทคโนโลยีการกรองน้ำขั้นสูง มาตรฐานสากล ปลอดภัยสำหรับทุกครอบครัว
              </p>
              <button 
                onClick={() => setCurrentPage('products')}
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:scale-105"
              >
                ดูสินค้าทั้งหมด
              </button>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80" 
                alt="Water Filter" 
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">ทำไมต้องเลือกเรา?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              เราคือผู้นำด้านเครื่องกรองน้ำคุณภาพสูง ด้วยเทคโนโลยีกรอง 5 ชั้น มาตรฐานสากล
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-blue-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-2">ประหยัดพลังงาน</h3>
              <p className="text-gray-600">ออกแบบให้ใช้พลังงานต่ำ ลดค่าไฟได้ถึง 30%</p>
            </div>
            <div className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-2">รับประกัน 1-2 ปี</h3>
              <p className="text-gray-600">มั่นใจในคุณภาพ พร้อมบริการหลังการขาย</p>
            </div>
            <div className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-purple-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-2">มาตรฐาน มอก.</h3>
              <p className="text-gray-600">ผ่านการรับรองคุณภาพจากสถาบันมาตรฐาน</p>
            </div>
            <div className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all">
              <div className="bg-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplets className="text-cyan-600" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-2">น้ำบริสุทธิ์ 99.9%</h3>
              <p className="text-gray-600">กรองสารปนเปื้อนได้อย่างมีประสิทธิภาพ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">สินค้าแนะนำ</h2>
            <p className="text-xl text-gray-600">เครื่องกรองน้ำยอดนิยม ตอบโจทย์ทุกความต้องการ</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.slice(0, 3).map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-3xl font-bold text-blue-600 mb-4">{product.price}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <CheckCircle className="text-green-500" size={18} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-semibold"
                  >
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('products')}
              className="bg-gray-800 text-white px-10 py-4 rounded-xl hover:bg-gray-900 transition-all font-semibold text-lg"
            >
              ดูสินค้าทั้งหมด
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">รีวิวจากลูกค้า</h2>
            <p className="text-xl text-blue-100">ความพึงพอใจของลูกค้าคือความสำเร็จของเรา</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={24} />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
                <p className="font-bold text-blue-600">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const ProductsPage = () => (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">สินค้าเครื่องกรองน้ำของเรา</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            เลือกเครื่องกรองน้ำที่เหมาะกับบ้านของคุณ ทั้งแบบ RO, UF, UV และระบบกรองน้ำใช้ทั่วไป
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
              <img src={product.image} alt={product.name} className="w-full h-72 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-3xl font-bold text-blue-600 mb-4">{product.price}</p>
                <div className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-600">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-semibold"
                >
                  ดูรายละเอียดเต็ม
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">ไม่แน่ใจว่าจะเลือกรุ่นไหนดี?</h3>
          <p className="text-xl mb-8 text-blue-100">ปรึกษาทีมงานของเราได้ตลอด 24 ชั่วโมง</p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-50 transition-all font-bold text-lg shadow-xl">
            ติดต่อเราเลย
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-xl">
                <Droplets className="text-white" size={32} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Aquatoto
              </span>
            </div>
            <div className="flex gap-8">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`font-semibold transition-colors ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                หน้าแรก
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className={`font-semibold transition-colors ${currentPage === 'products' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                สินค้า
              </button>
              <button className="font-semibold text-gray-600 hover:text-blue-600 transition-colors">
                ติดต่อเรา
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'home' ? <HomePage /> : <ProductsPage />}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-xl">
                  <Droplets className="text-white" size={28} />
                </div>
                <span className="text-2xl font-bold">AquaLife</span>
              </div>
              <p className="text-gray-400">
                ผู้นำด้านเครื่องกรองน้ำคุณภาพสูง เพื่อสุขภาพที่ดีกว่าของคุณและครอบครัว
              </p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">ติดต่อเรา</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center gap-3">
                  <Phone size={20} />
                  <span>02-xxx-xxxx</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={20} />
                  <span>info@aqualife.co.th</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={20} />
                  <span>123 ถนนสุขุมวิท กรุงเทพฯ 10110</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">ช่องทางติดตาม</h4>
              <div className="space-y-2 text-gray-400">
                <p>Line: @aqualife</p>
                <p>Facebook: Aquatoto Thailand</p>
                <p>Instagram: @Aquatoto_th</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Aquatoto. All rights reserved. | ออกแบบและพัฒนาด้วย ❤️ ในประเทศไทย</p>
          </div>
        </div>
      </footer>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};

export default WaterFilterWebsite;