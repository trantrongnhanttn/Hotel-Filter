import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  MapPin, Star, Eye, Phone, ArrowLeft, ChevronRight,
  Wifi, Waves, UtensilsCrossed, ParkingCircle, Dumbbell,
  Sparkles, GlassWater, PlaneTakeoff, Clock, Calendar,
  Users, Building2, Grid2x2, Share2, ExternalLink, Wind,
  Droplets, ThermometerSun, CheckCircle2, Info, Navigation
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const hotel = {
  id: "mayana",
  name: "Mayana Hotel DN - by BAY LUXURY",
  stars: 2,
  address: "40 Nguyễn Thái Học, Hải Châu I, Hải Châu",
  district: "Hải Châu",
  city: "Đà Nẵng",
  phone: "2363866777",
  type: "Apartment",
  viewCount: 2,
  rating: 4.6,
  checkIn: "14:00",
  checkOut: "12:00",
  description:
    "Mayana Hotel DN - by BAY LUXURY tọa lạc tại trung tâm quận Hải Châu, Đà Nẵng — khu vực sôi động nhất thành phố, cách bãi biển Mỹ Khê chỉ 15 phút di chuyển. Khách sạn mang phong cách hiện đại, được thiết kế tỉ mỉ với nội thất sang trọng, phù hợp cho cả du lịch nghỉ dưỡng lẫn công tác. Mỗi phòng đều được trang bị đầy đủ tiện nghi cao cấp để mang đến trải nghiệm lưu trú thoải mái nhất.",
  amenities: [
    { icon: Wifi, label: "Wifi miễn phí" },
    { icon: Waves, label: "Hồ bơi" },
    { icon: UtensilsCrossed, label: "Nhà hàng" },
    { icon: ParkingCircle, label: "Bãi đỗ xe" },
    { icon: Dumbbell, label: "Phòng gym" },
    { icon: Sparkles, label: "Spa" },
    { icon: GlassWater, label: "Bar" },
    { icon: PlaneTakeoff, label: "Đưa đón sân bay" },
  ],
  policies: [
    { label: "Nhận phòng", value: "Từ 14:00" },
    { label: "Trả phòng", value: "Trước 12:00" },
    { label: "Hủy đặt phòng", value: "Miễn phí trước 24 giờ" },
    { label: "Thú cưng", value: "Không được phép" },
    { label: "Hút thuốc", value: "Không được phép" },
  ],
  images: [
    "https://picsum.photos/seed/mayana1/800/600",
    "https://picsum.photos/seed/mayana2/600/400",
    "https://picsum.photos/seed/mayana3/600/400",
    "https://picsum.photos/seed/mayana4/600/400",
    "https://picsum.photos/seed/mayana5/600/400",
  ],
  roomTypes: [
    { name: "Phòng Deluxe Đơn", capacity: 1, size: 25, price: 680000, image: "https://picsum.photos/seed/room1/400/280" },
    { name: "Phòng Deluxe Đôi", capacity: 2, size: 30, price: 950000, image: "https://picsum.photos/seed/room2/400/280" },
    { name: "Phòng Suite", capacity: 2, size: 45, price: 1500000, image: "https://picsum.photos/seed/room3/400/280" },
  ],
};

const nearbyHotels = [
  { id: "h7", name: "Novotel Danang Premier", rating: 4.9, stars: 4, image: "https://picsum.photos/seed/hotel7/200/140", district: "Hải Châu" },
  { id: "h4", name: "7S Hotel Thu Bon", rating: 4.5, stars: 3, image: "https://picsum.photos/seed/hotel4/200/140", district: "Hải Châu" },
  { id: "h5", name: "Song Thu Hotel", rating: 4.6, stars: 3, image: "https://picsum.photos/seed/hotel5/200/140", district: "Hải Châu" },
];

export default function HotelDetail() {
  const [, setLocation] = useLocation();
  const [showAllImages, setShowAllImages] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'amenities' | 'rooms' | 'policies'>('overview');

  const tabs = [
    { key: 'overview', label: 'Tổng quan' },
    { key: 'amenities', label: 'Tiện ích' },
    { key: 'rooms', label: 'Loại phòng' },
    { key: 'policies', label: 'Chính sách' },
  ] as const;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => setLocation('/')}>Trang chủ</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => setLocation('/')}>Lưu trú / Khách sạn</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate max-w-xs">{hotel.name}</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back button */}
        <button
          onClick={() => setLocation('/')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách
        </button>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px] rounded-2xl overflow-hidden mb-7">
          {/* Main image */}
          <div className="col-span-2 row-span-2 relative group cursor-pointer">
            <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          {/* Small images */}
          {hotel.images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative group cursor-pointer overflow-hidden">
              <img src={img} alt={`${hotel.name} ${i + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              {i === 3 && (
                <button
                  onClick={() => setShowAllImages(true)}
                  className="absolute inset-0 bg-black/55 flex items-center justify-center gap-2 text-white font-medium text-sm"
                >
                  <Grid2x2 className="w-4 h-4" /> Xem tất cả ảnh
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Content layout: main + sidebar */}
        <div className="flex gap-7 items-start">
          {/* ── MAIN CONTENT ── */}
          <div className="flex-1 min-w-0">
            {/* Hotel title block */}
            <div className="mb-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-medium">
                      {hotel.district}
                    </Badge>
                    <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">
                      {hotel.type}
                    </Badge>
                  </div>
                  <h1 className="text-2xl font-bold text-foreground leading-tight">{hotel.name}</h1>
                </div>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary border rounded-lg px-3 py-1.5 transition-colors shrink-0">
                  <Share2 className="w-3.5 h-3.5" /> Chia sẻ
                </button>
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {hotel.address}, {hotel.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> {hotel.viewCount} lượt xem
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> {hotel.phone}
                </span>
              </div>

              {/* Star rating row */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < hotel.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-muted text-muted'}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{hotel.stars} sao</span>
                <Separator orientation="vertical" className="h-4" />
                <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> {hotel.rating} điểm
                </span>
              </div>
            </div>

            <Separator className="mb-5" />

            {/* Tabs */}
            <div className="flex gap-1 mb-6 border-b">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
                    activeTab === tab.key
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab: Tổng quan */}
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <p className="text-muted-foreground leading-relaxed mb-6">{hotel.description}</p>

                <h3 className="font-semibold text-foreground mb-4">Thông tin chung</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Star, label: "Xếp hạng", value: `${hotel.stars} SAO` },
                    { icon: Building2, label: "Loại hình", value: hotel.type },
                    { icon: MapPin, label: "Thành phố", value: hotel.city },
                    { icon: Phone, label: "Số điện thoại", value: hotel.phone },
                    { icon: Clock, label: "Nhận phòng", value: hotel.checkIn },
                    { icon: Clock, label: "Trả phòng", value: hotel.checkOut },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-muted/40 rounded-xl border">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="text-sm font-semibold text-foreground">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab: Tiện ích */}
            {activeTab === 'amenities' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {hotel.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-muted/40 rounded-xl border hover:border-primary/40 transition-colors">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <amenity.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab: Loại phòng */}
            {activeTab === 'rooms' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-4">
                {hotel.roomTypes.map((room, i) => (
                  <div key={i} className="flex gap-4 p-4 border rounded-2xl hover:shadow-md transition-shadow bg-card">
                    <img src={room.image} alt={room.name} className="w-36 h-24 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-2">{room.name}</h4>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {room.capacity} khách</span>
                        <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {room.size} m²</span>
                        <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5" /> Wifi miễn phí</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab: Chính sách */}
            {activeTab === 'policies' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <div className="space-y-3">
                  {hotel.policies.map((policy, i) => (
                    <div key={i} className="flex items-center justify-between py-3.5 px-4 bg-muted/40 rounded-xl border">
                      <span className="text-sm text-muted-foreground">{policy.label}</span>
                      <span className="text-sm font-semibold text-foreground">{policy.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-start gap-2 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">Vui lòng liên hệ trực tiếp với khách sạn để biết thêm chi tiết về các chính sách đặc biệt.</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <aside className="w-80 shrink-0 space-y-4 sticky top-20">

            {/* 1. Contact & Direction */}
            <div className="bg-card border rounded-2xl p-5 shadow-sm">
              <h3 className="font-semibold text-foreground mb-4">Liên hệ & Đặt phòng</h3>
              <a
                href={`tel:${hotel.phone}`}
                className="flex items-center gap-3 p-3 bg-primary/5 hover:bg-primary/10 rounded-xl mb-3 transition-colors group"
              >
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Hotline</p>
                  <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{hotel.phone}</p>
                </div>
              </a>
              <Button className="w-full rounded-xl mb-2" size="sm">
                <Phone className="w-3.5 h-3.5 mr-2" /> Gọi ngay
              </Button>
              <Button variant="outline" className="w-full rounded-xl" size="sm">
                <Navigation className="w-3.5 h-3.5 mr-2" /> Chỉ đường
              </Button>
            </div>

            {/* 2. Map */}
            <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
              <div className="relative h-44 bg-gradient-to-br from-sky-100 to-teal-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground max-w-[160px] leading-snug">{hotel.address}</p>
                </div>
                <button className="absolute bottom-3 right-3 text-xs flex items-center gap-1 text-primary hover:underline">
                  <ExternalLink className="w-3 h-3" /> Mở bản đồ
                </button>
              </div>
            </div>

            {/* 3. Weather */}
            <div className="bg-card border rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Thời tiết Đà Nẵng</h3>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ThermometerSun className="w-8 h-8 text-amber-400" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">30°C</p>
                    <p className="text-xs text-muted-foreground">Mây mỏng</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground justify-end">
                    <Droplets className="w-3 h-3 text-blue-400" /> 70% độ ẩm
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground justify-end">
                    <Wind className="w-3 h-3 text-slate-400" /> 2 m/s gió
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Check-in info */}
            <div className="bg-card border rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Thông tin lưu trú</h3>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" /> Nhận phòng
                  </span>
                  <span className="font-semibold text-foreground">{hotel.checkIn}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" /> Trả phòng
                  </span>
                  <span className="font-semibold text-foreground">{hotel.checkOut}</span>
                </div>
                <Separator />
                <div className="space-y-1.5">
                  {['Wifi miễn phí', 'Đỗ xe miễn phí', 'Nhà hàng'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" /> {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Nearby hotels */}
            <div className="bg-card border rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-foreground mb-3 text-sm">Khách sạn lân cận</h3>
              <div className="space-y-3">
                {nearbyHotels.map(h => (
                  <button
                    key={h.id}
                    onClick={() => setLocation('/')}
                    className="flex items-center gap-3 w-full text-left hover:bg-muted/50 rounded-xl p-1.5 transition-colors group"
                  >
                    <img src={h.image} alt={h.name} className="w-14 h-10 object-cover rounded-lg shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{h.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        {Array.from({ length: h.stars }).map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">{h.rating}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
