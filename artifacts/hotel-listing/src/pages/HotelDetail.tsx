import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  MapPin, Star, Eye, Phone, ArrowLeft, ChevronRight, ChevronLeft,
  Wifi, Waves, UtensilsCrossed, ParkingCircle, Dumbbell,
  Sparkles, GlassWater, PlaneTakeoff, Clock, Calendar,
  Building2, Grid2x2, Share2, CheckCircle2, Info, Navigation, ArrowRight,
  ExternalLink, ThumbsUp, User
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
};

const nearbyHotels = [
  { id: "h7",  name: "Novotel Danang Premier",    stars: 4, image: "https://picsum.photos/seed/hotel7/600/400",  district: "Hải Châu",      address: "36 Bạch Đằng",            viewCount: 8932 },
  { id: "h4",  name: "7S Hotel Thu Bon",          stars: 3, image: "https://picsum.photos/seed/hotel4/600/400",  district: "Hải Châu",      address: "8 Lý Thường Kiệt",        viewCount: 1205 },
  { id: "h5",  name: "Song Thu Hotel",            stars: 3, image: "https://picsum.photos/seed/hotel5/600/400",  district: "Hải Châu",      address: "30 Trần Phú",             viewCount: 1532 },
  { id: "h1",  name: "Parosand Da Nang Hotel",    stars: 4, image: "https://picsum.photos/seed/hotel1/600/400",  district: "Sơn Trà",       address: "216 Võ Nguyên Giáp",      viewCount: 3421 },
  { id: "h2",  name: "Lotus Rock Hotel",          stars: 4, image: "https://picsum.photos/seed/hotel2/600/400",  district: "Hải Châu",      address: "50 Bạch Đằng",            viewCount: 2150 },
  { id: "h12", name: "Almanity Hoi An (Da Nang)", stars: 4, image: "https://picsum.photos/seed/hotel12/600/400", district: "Hải Châu",     address: "Nguyễn Chí Thanh",        viewCount: 3890 },
];

const otaPlatforms = [
  {
    name: "Agoda",
    tagline: "Giá tốt nhất đảm bảo",
    badge: "Phổ biến nhất",
    desc: "Hơn 2 triệu khách sạn trên toàn thế giới với giá cạnh tranh và nhiều ưu đãi độc quyền cho thành viên.",
    cta: "Xem giá trên Agoda",
    url: "https://www.agoda.com",
    from: "#5b2d8e",
    to: "#8b5cf6",
    badgeBg: "bg-yellow-400 text-yellow-900",
    perks: ["Thanh toán linh hoạt", "Giảm giá thêm cho thành viên", "Hủy miễn phí"],
  },
  {
    name: "Booking.com",
    tagline: "Hủy miễn phí, không cần thẻ",
    badge: "Genius Deal",
    desc: "Nền tảng đặt phòng lớn nhất thế giới với chính sách hủy phòng linh hoạt và không tính phí đặt cọc.",
    cta: "Xem giá trên Booking",
    url: "https://www.booking.com",
    from: "#003580",
    to: "#0057b8",
    badgeBg: "bg-blue-200 text-blue-900",
    perks: ["Không phí đặt cọc", "Hủy phòng miễn phí", "Xác nhận tức thì"],
  },
  {
    name: "TripAdvisor",
    tagline: "So sánh giá nhiều trang cùng lúc",
    badge: "Travellers' Choice",
    desc: "So sánh giá từ hàng chục nền tảng khác nhau để tìm ra mức giá tốt nhất cho chuyến đi của bạn.",
    cta: "So sánh giá ngay",
    url: "https://www.tripadvisor.com",
    from: "#00aa6c",
    to: "#34e0a1",
    badgeBg: "bg-emerald-100 text-emerald-800",
    perks: ["So sánh nhiều trang", "Đọc đánh giá thực tế", "Tìm deal tốt nhất"],
  },
];

const tripAdvisorReviews = {
  overall: 4.5,
  totalReviews: 312,
  breakdown: [
    { label: "Xuất sắc",  count: 180, pct: 58 },
    { label: "Rất tốt",   count: 90,  pct: 29 },
    { label: "Tốt",       count: 28,  pct: 9 },
    { label: "Tạm được",  count: 10,  pct: 3 },
    { label: "Kém",       count: 4,   pct: 1 },
  ],
  reviews: [
    {
      id: 1,
      author: "Nguyễn Thị Hương",
      location: "Hà Nội, Việt Nam",
      date: "Tháng 3, 2025",
      rating: 5,
      title: "Trải nghiệm tuyệt vời, nhân viên cực kỳ thân thiện!",
      body: "Khách sạn sạch sẽ, thoáng mát, vị trí rất thuận tiện. Nhân viên lễ tân nhiệt tình hỗ trợ từ lúc nhận phòng đến trả phòng. Phòng được trang bị đầy đủ tiện nghi, view đẹp. Chắc chắn sẽ quay lại lần sau!",
      helpful: 24,
    },
    {
      id: 2,
      author: "Trần Minh Khoa",
      location: "TP. Hồ Chí Minh, Việt Nam",
      date: "Tháng 2, 2025",
      rating: 4,
      title: "Giá cả hợp lý, vị trí đẹp giữa trung tâm",
      body: "Giá phòng so với chất lượng là ổn. Vị trí đắc địa, đi bộ ra bờ sông Hàn chỉ 5 phút. Bữa sáng khá đa dạng. Chỉ tiếc là thang máy hơi chậm vào giờ cao điểm buổi sáng.",
      helpful: 17,
    },
    {
      id: 3,
      author: "Sarah Johnson",
      location: "Sydney, Australia",
      date: "Tháng 1, 2025",
      rating: 5,
      title: "Perfect base for exploring Da Nang city",
      body: "We stayed here for 4 nights and absolutely loved it. The staff were incredibly helpful with restaurant recommendations and booking tours. Room was spotless with a comfortable bed. Highly recommend for anyone visiting Da Nang.",
      helpful: 31,
    },
    {
      id: 4,
      author: "Lê Thanh Bình",
      location: "Đà Nẵng, Việt Nam",
      date: "Tháng 12, 2024",
      rating: 4,
      title: "Phòng rộng rãi, yên tĩnh dù ở trung tâm",
      body: "Mình người địa phương nhưng đặt phòng này để tổ chức kỷ niệm ngày cưới. Khách sạn set up đúng theo yêu cầu trước, hoa và quà được chuẩn bị chu đáo. Dịch vụ rất chuyên nghiệp.",
      helpful: 12,
    },
  ],
};

type TabKey = 'overview' | 'amenities' | 'policies';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'overview',  label: 'Tổng quan' },
  { key: 'amenities', label: 'Tiện ích' },
  { key: 'policies',  label: 'Chính sách' },
];

export default function HotelDetail() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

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
        {/* Back */}
        <button
          onClick={() => setLocation('/')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách
        </button>

        {/* Gallery */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px] rounded-2xl overflow-hidden mb-7">
          <div className="col-span-2 row-span-2 relative group cursor-pointer overflow-hidden">
            <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          {hotel.images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative group cursor-pointer overflow-hidden">
              <img src={img} alt={`${hotel.name} ${i + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              {i === 3 && (
                <div className="absolute inset-0 bg-black/55 flex items-center justify-center gap-2 text-white font-medium text-sm cursor-pointer">
                  <Grid2x2 className="w-4 h-4" /> Xem tất cả ảnh
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main layout: content + sidebar */}
        <div className="flex gap-7 items-start">

          {/* ── MAIN ── */}
          <div className="flex-1 min-w-0">
            {/* Title block */}
            <div className="mb-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-medium">{hotel.district}</Badge>
                    <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">{hotel.type}</Badge>
                  </div>
                  <h1 className="text-2xl font-bold text-foreground leading-tight">{hotel.name}</h1>
                </div>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary border rounded-lg px-3 py-1.5 transition-colors shrink-0">
                  <Share2 className="w-3.5 h-3.5" /> Chia sẻ
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />{hotel.address}, {hotel.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />{hotel.viewCount} lượt xem
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />{hotel.phone}
                </span>
              </div>

              {/* Stars only — no score */}
              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < hotel.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-muted text-muted'}`} />
                ))}
                <span className="text-sm text-muted-foreground">{hotel.stars} sao</span>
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
              <motion.div key="overview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <p className="text-muted-foreground leading-relaxed mb-6">{hotel.description}</p>
                <h3 className="font-semibold text-foreground mb-4">Thông tin chung</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Star,      label: "Xếp hạng",       value: `${hotel.stars} SAO` },
                    { icon: Building2, label: "Loại hình",       value: hotel.type },
                    { icon: MapPin,    label: "Thành phố",       value: hotel.city },
                    { icon: Phone,     label: "Số điện thoại",   value: hotel.phone },
                    { icon: Clock,     label: "Nhận phòng",      value: hotel.checkIn },
                    { icon: Clock,     label: "Trả phòng",       value: hotel.checkOut },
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
              <motion.div key="amenities" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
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

            {/* Tab: Chính sách */}
            {activeTab === 'policies' && (
              <motion.div key="policies" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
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

          {/* ── SIDEBAR ── */}
          <aside className="w-80 shrink-0 space-y-4 sticky top-20">

            {/* Contact */}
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

            {/* Map — no "Mở bản đồ" button */}
            <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
              <div className="relative h-44 bg-gradient-to-br from-sky-100 to-teal-100 flex items-center justify-center">
                <div className="text-center px-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">{hotel.address}</p>
                </div>
              </div>
            </div>

            {/* Stay info */}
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
          </aside>
        </div>

        {/* ── OTA BOOKING ── */}
        <div className="mt-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-foreground">Đặt phòng qua OTA</h2>
            <p className="text-sm text-muted-foreground mt-0.5">So sánh giá và đặt phòng trực tiếp qua các nền tảng uy tín</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otaPlatforms.map((ota, i) => (
              <motion.a
                key={ota.name}
                href={ota.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Gradient header band */}
                <div
                  className="px-5 pt-5 pb-10 relative"
                  style={{ background: `linear-gradient(135deg, ${ota.from}, ${ota.to})` }}
                >
                  {/* Badge top-right */}
                  <span className={`absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full ${ota.badgeBg}`}>
                    {ota.badge}
                  </span>
                  {/* Brand name */}
                  <p className="text-2xl font-black text-white tracking-tight mb-1">{ota.name}</p>
                  <p className="text-white/80 text-xs font-medium">{ota.tagline}</p>
                </div>

                {/* White content card — pulled up to overlap gradient */}
                <div className="bg-card border border-t-0 rounded-b-2xl flex-1 flex flex-col px-5 pt-5 pb-5 -mt-5 rounded-t-2xl">
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{ota.desc}</p>

                  {/* Perks */}
                  <ul className="space-y-1.5 mb-5">
                    {ota.perks.map(perk => (
                      <li key={perk} className="flex items-center gap-2 text-xs text-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: ota.from }} />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <div className="mt-auto">
                    <div
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity group-hover:opacity-90"
                      style={{ background: `linear-gradient(135deg, ${ota.from}, ${ota.to})` }}
                    >
                      {ota.cta}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* ── TRIPADVISOR REVIEWS ── */}
        <div className="mt-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {/* TripAdvisor owl icon (SVG) */}
              <div className="w-10 h-10 rounded-xl bg-[#34e0a1] flex items-center justify-center shadow-sm shrink-0">
                <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none">
                  <ellipse cx="13" cy="22" rx="6" ry="7" fill="white" />
                  <ellipse cx="27" cy="22" rx="6" ry="7" fill="white" />
                  <circle cx="13" cy="22" r="3.5" fill="#34e0a1" />
                  <circle cx="27" cy="22" r="3.5" fill="#34e0a1" />
                  <circle cx="13" cy="22" r="1.5" fill="#1a1a1a" />
                  <circle cx="27" cy="22" r="1.5" fill="#1a1a1a" />
                  <path d="M7 16 Q13 10 20 13 Q27 10 33 16" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Đánh giá TripAdvisor</h2>
                <p className="text-sm text-muted-foreground">{tripAdvisorReviews.totalReviews} đánh giá từ du khách thực tế</p>
              </div>
            </div>
            <a
              href="https://www.tripadvisor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#00aa6c] font-semibold hover:underline flex items-center gap-1"
            >
              Xem tất cả trên TripAdvisor <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Rating summary */}
            <div className="bg-card border rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="text-center">
                  <div className="text-5xl font-black text-foreground">{tripAdvisorReviews.overall}</div>
                  <div className="flex items-center justify-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className={`w-3 h-3 rounded-full ${i < Math.floor(tripAdvisorReviews.overall) ? 'bg-[#00aa6c]' : i < tripAdvisorReviews.overall ? 'bg-[#00aa6c]/50' : 'bg-muted'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">trên 5.0</p>
                </div>
                <div className="flex-1 space-y-2">
                  {tripAdvisorReviews.breakdown.map(row => (
                    <div key={row.label} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-16 shrink-0">{row.label}</span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#00aa6c] rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-6 text-right">{row.count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Separator className="mb-4" />
              <div className="space-y-2">
                {[
                  { label: "Vị trí",         score: 5.0 },
                  { label: "Phòng ốc",        score: 4.5 },
                  { label: "Dịch vụ",         score: 4.5 },
                  { label: "Vệ sinh",         score: 4.5 },
                  { label: "Tỷ lệ giá/chất", score: 4.0 },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{item.label}</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-[#00aa6c] rounded-full" style={{ width: `${(item.score / 5) * 100}%` }} />
                      </div>
                      <span className="font-semibold text-foreground w-5">{item.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Review cards */}
            <div className="lg:col-span-2 space-y-4">
              {tripAdvisorReviews.reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  className="bg-card border rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3 mb-3">
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground truncate">{review.author}</p>
                        <span className="text-xs text-muted-foreground shrink-0">{review.date}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{review.location}</p>
                    </div>
                  </div>
                  {/* TripAdvisor circles rating */}
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className={`w-3 h-3 rounded-full border-2 ${i < review.rating ? 'bg-[#00aa6c] border-[#00aa6c]' : 'border-muted bg-transparent'}`} />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-foreground mb-1">{review.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{review.body}</p>
                  {/* Helpful */}
                  <div className="flex items-center gap-1.5 mt-3 pt-3 border-t">
                    <ThumbsUp className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{review.helpful} người thấy hữu ích</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── NEARBY HOTELS CAROUSEL ── */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-foreground">Khách sạn lân cận</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Các lựa chọn khác tại {hotel.district}, {hotel.city}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-9 h-9 rounded-full border bg-card hover:bg-muted flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-9 h-9 rounded-full border bg-card hover:bg-muted flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-2 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {nearbyHotels.map((h, index) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                onClick={() => setLocation(`/hotel/${h.id}`)}
                className="group flex-none w-72 bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

                  {/* View count pill — top left */}
                  <div className="absolute top-3 left-3">
                    <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white/90 text-xs px-2.5 py-1 rounded-full">
                      <Eye className="w-3 h-3" />
                      <span>{h.viewCount.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Bottom overlay: name, address, stars + arrow */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white leading-snug mb-1 line-clamp-1">{h.name}</h3>
                      <div className="flex items-center gap-1 text-white/75 text-xs mb-1.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{h.address}, {h.district}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < h.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-white/25 text-white/25'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <button className="shrink-0 w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-lg opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                      <ArrowRight className="w-4 h-4 text-primary-foreground" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
