import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Star,
  Eye,
  Heart,
  Search,
  Filter,
  ChevronRight,
  ChevronDown,
  Building,
  Wifi,
  Coffee,
  Car,
  Dumbbell,
  Waves,
  GlassWater,
  Plane,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Hotel {
  id: string;
  name: string;
  address: string;
  district: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  amenities: string[];
  roomTypes: string[];
  viewCount: number;
  isFavorite?: boolean;
}

const mockHotels: Hotel[] = [
  {
    id: "h1",
    name: "Parosand Da Nang Hotel",
    address: "216 Võ Nguyên Giáp, An Hải",
    district: "Sơn Trà",
    rating: 4.8,
    reviews: 1245,
    price: 1200000,
    image: "https://picsum.photos/seed/hotel1/600/400",
    amenities: ["Wifi", "Hồ bơi", "Nhà hàng"],
    roomTypes: ["Phòng đơn", "Phòng đôi"],
    viewCount: 3421
  },
  {
    id: "h2",
    name: "Lotus Rock Hotel",
    address: "50 Bạch Đằng",
    district: "Hải Châu",
    rating: 4.8,
    reviews: 890,
    price: 950000,
    image: "https://picsum.photos/seed/hotel2/600/400",
    amenities: ["Wifi", "Nhà hàng", "Phòng gym"],
    roomTypes: ["Phòng đôi", "Suite"],
    viewCount: 2150
  },
  {
    id: "h3",
    name: "Bình Dương Residence",
    address: "252 Võ Nguyên Giáp, An Hải",
    district: "Sơn Trà",
    rating: 4.7,
    reviews: 654,
    price: 800000,
    image: "https://picsum.photos/seed/hotel3/600/400",
    amenities: ["Wifi", "Bãi đỗ xe", "Đưa đón sân bay"],
    roomTypes: ["Phòng đơn", "Căn hộ"],
    viewCount: 1843
  },
  {
    id: "h4",
    name: "7S Hotel Thu Bon",
    address: "8 Lý Thường Kiệt",
    district: "Hải Châu",
    rating: 4.5,
    reviews: 432,
    price: 600000,
    image: "https://picsum.photos/seed/hotel4/600/400",
    amenities: ["Wifi", "Nhà hàng"],
    roomTypes: ["Phòng đơn", "Phòng đôi"],
    viewCount: 1205
  },
  {
    id: "h5",
    name: "Song Thu Hotel",
    address: "30 Trần Phú",
    district: "Hải Châu",
    rating: 4.6,
    reviews: 512,
    price: 750000,
    image: "https://picsum.photos/seed/hotel5/600/400",
    amenities: ["Wifi", "Bãi đỗ xe"],
    roomTypes: ["Phòng đôi", "Suite"],
    viewCount: 1532
  },
  {
    id: "h6",
    name: "Grand Tourane Hotel",
    address: "252 Võ Nguyên Giáp, An Hải",
    district: "Sơn Trà",
    rating: 4.5,
    reviews: 2100,
    price: 1800000,
    image: "https://picsum.photos/seed/hotel6/600/400",
    amenities: ["Wifi", "Hồ bơi", "Spa", "Bar"],
    roomTypes: ["Phòng đôi", "Suite", "Căn hộ"],
    viewCount: 5621
  },
  {
    id: "h7",
    name: "Novotel Danang Premier",
    address: "36 Bạch Đằng",
    district: "Hải Châu",
    rating: 4.9,
    reviews: 3500,
    price: 2500000,
    image: "https://picsum.photos/seed/hotel7/600/400",
    amenities: ["Wifi", "Hồ bơi", "Nhà hàng", "Phòng gym", "Bar", "Đưa đón sân bay"],
    roomTypes: ["Phòng đôi", "Suite", "Căn hộ"],
    viewCount: 8932
  },
  {
    id: "h8",
    name: "Fusion Suites Da Nang",
    address: "2 An Trung",
    district: "Sơn Trà",
    rating: 4.7,
    reviews: 1800,
    price: 2100000,
    image: "https://picsum.photos/seed/hotel8/600/400",
    amenities: ["Wifi", "Hồ bơi", "Spa", "Nhà hàng"],
    roomTypes: ["Suite", "Căn hộ"],
    viewCount: 4215
  },
  {
    id: "h9",
    name: "Hyatt Regency Da Nang",
    address: "Trường Sa",
    district: "Ngũ Hành Sơn",
    rating: 4.9,
    reviews: 4200,
    price: 4500000,
    image: "https://picsum.photos/seed/hotel9/600/400",
    amenities: ["Wifi", "Hồ bơi", "Nhà hàng", "Spa", "Bãi đỗ xe", "Bar", "Phòng gym"],
    roomTypes: ["Phòng đôi", "Suite", "Căn hộ"],
    viewCount: 12450
  },
  {
    id: "h10",
    name: "Premier Village Da Nang",
    address: "Võ Nguyên Giáp",
    district: "Ngũ Hành Sơn",
    rating: 5.0,
    reviews: 2800,
    price: 5500000,
    image: "https://picsum.photos/seed/hotel10/600/400",
    amenities: ["Wifi", "Hồ bơi", "Nhà hàng", "Spa", "Bãi đỗ xe", "Đưa đón sân bay"],
    roomTypes: ["Suite", "Căn hộ"],
    viewCount: 9820
  },
  {
    id: "h11",
    name: "The Marriott Da Nang",
    address: "Võ Văn Kiệt",
    district: "Sơn Trà",
    rating: 4.8,
    reviews: 3100,
    price: 3200000,
    image: "https://picsum.photos/seed/hotel11/600/400",
    amenities: ["Wifi", "Hồ bơi", "Nhà hàng", "Phòng gym", "Bar"],
    roomTypes: ["Phòng đôi", "Suite"],
    viewCount: 7630
  },
  {
    id: "h12",
    name: "Almanity Hoi An (Da Nang area)",
    address: "Nguyễn Chí Thanh",
    district: "Hải Châu",
    rating: 4.6,
    reviews: 1450,
    price: 1500000,
    image: "https://picsum.photos/seed/hotel12/600/400",
    amenities: ["Wifi", "Hồ bơi", "Spa", "Nhà hàng"],
    roomTypes: ["Phòng đơn", "Phòng đôi", "Suite"],
    viewCount: 3890
  }
];

const DISTRICTS = ["Hải Châu", "Sơn Trà", "Ngũ Hành Sơn", "Liên Chiểu", "Cẩm Lệ", "Thanh Khê", "Hoà Vang"];
const AMENITIES = ["Wifi", "Hồ bơi", "Nhà hàng", "Bãi đỗ xe", "Phòng gym", "Spa", "Bar", "Đưa đón sân bay"];
const ROOM_TYPES = ["Phòng đơn", "Phòng đôi", "Suite", "Căn hộ"];

type SortOption = "Mới nhất" | "Phổ biến nhất" | "Cũ nhất" | "Tên A-Z";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("Phổ biến nhất");
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([200000, 5000000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const handleToggleDistrict = (district: string) => {
    setSelectedDistricts(prev => 
      prev.includes(district) ? prev.filter(d => d !== district) : [...prev, district]
    );
  };

  const handleToggleStar = (star: number) => {
    setSelectedStars(prev => 
      prev.includes(star) ? prev.filter(s => s !== star) : [...prev, star]
    );
  };

  const handleToggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handleToggleRoomType = (type: string) => {
    setSelectedRoomTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clearFilter = (type: string, value: string | number) => {
    if (type === 'district') handleToggleDistrict(value as string);
    if (type === 'star') handleToggleStar(value as number);
    if (type === 'amenity') handleToggleAmenity(value as string);
    if (type === 'roomType') handleToggleRoomType(value as string);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const filteredHotels = useMemo(() => {
    return mockHotels.filter(hotel => {
      if (searchQuery && !hotel.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedDistricts.length > 0 && !selectedDistricts.includes(hotel.district)) return false;
      if (selectedStars.length > 0 && !selectedStars.includes(Math.floor(hotel.rating))) return false;
      if (hotel.price < priceRange[0] || hotel.price > priceRange[1]) return false;
      if (selectedAmenities.length > 0 && !selectedAmenities.every(a => hotel.amenities.includes(a))) return false;
      if (selectedRoomTypes.length > 0 && !selectedRoomTypes.some(t => hotel.roomTypes.includes(t))) return false;
      return true;
    }).sort((a, b) => {
      if (sortOption === "Phổ biến nhất") return b.viewCount - a.viewCount;
      if (sortOption === "Tên A-Z") return a.name.localeCompare(b.name);
      if (sortOption === "Mới nhất") return b.id.localeCompare(a.id);
      if (sortOption === "Cũ nhất") return a.id.localeCompare(b.id);
      return 0;
    });
  }, [searchQuery, sortOption, selectedDistricts, selectedStars, priceRange, selectedAmenities, selectedRoomTypes]);

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-3 text-primary">Quận/Huyện</h3>
        <div className="space-y-2">
          {DISTRICTS.map(district => (
            <div key={district} className="flex items-center space-x-2">
              <Checkbox 
                id={`district-${district}`} 
                checked={selectedDistricts.includes(district)}
                onCheckedChange={() => handleToggleDistrict(district)}
              />
              <Label htmlFor={`district-${district}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                {district}
              </Label>
            </div>
          ))}
        </div>
      </div>
      
      <Separator />

      <div>
        <h3 className="font-semibold text-lg mb-3 text-primary">Hạng sao</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map(star => (
            <div key={star} className="flex items-center space-x-2">
              <Checkbox 
                id={`star-${star}`} 
                checked={selectedStars.includes(star)}
                onCheckedChange={() => handleToggleStar(star)}
              />
              <Label htmlFor={`star-${star}`} className="flex items-center cursor-pointer">
                <span className="flex items-center text-yellow-400 mr-2">
                  {Array.from({ length: star }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-sm">{star} Sao</span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-semibold text-lg mb-4 text-primary">Khoảng giá / đêm</h3>
        <div className="px-2">
          <Slider 
            defaultValue={[200000, 5000000]} 
            max={10000000} 
            step={100000} 
            value={priceRange}
            onValueChange={(val) => setPriceRange(val as [number, number])}
            className="mb-4"
          />
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-semibold text-lg mb-3 text-primary">Tiện ích</h3>
        <div className="grid grid-cols-2 gap-2">
          {AMENITIES.map(amenity => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox 
                id={`amenity-${amenity}`} 
                checked={selectedAmenities.includes(amenity)}
                onCheckedChange={() => handleToggleAmenity(amenity)}
              />
              <Label htmlFor={`amenity-${amenity}`} className="text-sm cursor-pointer truncate" title={amenity}>
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-semibold text-lg mb-3 text-primary">Loại phòng</h3>
        <div className="space-y-2">
          {ROOM_TYPES.map(type => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox 
                id={`room-${type}`} 
                checked={selectedRoomTypes.includes(type)}
                onCheckedChange={() => handleToggleRoomType(type)}
              />
              <Label htmlFor={`room-${type}`} className="text-sm cursor-pointer">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header/Breadcrumb */}
      <header className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-muted-foreground mb-4">
            <span className="hover:text-primary cursor-pointer transition-colors">Trang chủ</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="hover:text-primary cursor-pointer transition-colors">Lưu trú</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-foreground font-medium">Khách sạn</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Building className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Lưu trú / Khách sạn</h1>
                <p className="text-muted-foreground text-sm">Khám phá {filteredHotels.length} địa điểm tuyệt vời tại Đà Nẵng</p>
              </div>
            </div>
            
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Tìm kiếm địa danh, khách sạn..." 
                className="pl-10 rounded-full bg-muted/50 border-transparent focus:bg-white transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Desktop Sidebar Filter */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="bg-card rounded-2xl shadow-sm border p-6 sticky top-32">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-foreground">
                <Filter className="w-5 h-5" /> Bộ lọc
              </h2>
              {(selectedDistricts.length > 0 || selectedStars.length > 0 || selectedAmenities.length > 0 || selectedRoomTypes.length > 0) && (
                <button 
                  onClick={() => {
                    setSelectedDistricts([]);
                    setSelectedStars([]);
                    setSelectedAmenities([]);
                    setSelectedRoomTypes([]);
                    setPriceRange([200000, 5000000]);
                  }}
                  className="text-sm text-primary hover:underline font-medium"
                >
                  Xóa tất cả
                </button>
              )}
            </div>
            <ScrollArea className="h-[calc(100vh-200px)] pr-4">
              <FilterContent />
            </ScrollArea>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Mobile Filter & Sort Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="lg:hidden w-full sm:w-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto flex items-center gap-2 bg-white">
                    <Filter className="w-4 h-4" /> 
                    Bộ lọc chi tiết
                    {(selectedDistricts.length + selectedStars.length + selectedAmenities.length + selectedRoomTypes.length) > 0 && (
                      <Badge variant="secondary" className="ml-2 bg-primary/20 text-primary">
                        {selectedDistricts.length + selectedStars.length + selectedAmenities.length + selectedRoomTypes.length}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
                  <SheetHeader className="p-6 border-b">
                    <SheetTitle className="flex items-center gap-2">
                      <Filter className="w-5 h-5" /> Bộ lọc
                    </SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="h-full p-6">
                    <FilterContent />
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full hide-scrollbar">
              {(["Mới nhất", "Phổ biến nhất", "Cũ nhất", "Tên A-Z"] as SortOption[]).map(option => (
                <Button
                  key={option}
                  variant={sortOption === option ? "default" : "outline"}
                  size="sm"
                  className={`rounded-full whitespace-nowrap ${sortOption === option ? 'shadow-md' : 'bg-white'}`}
                  onClick={() => setSortOption(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedDistricts.map(d => (
              <Badge key={`d-${d}`} variant="secondary" className="flex items-center gap-1 py-1 px-3 bg-white border shadow-sm">
                Quận {d} <X className="w-3 h-3 ml-1 cursor-pointer hover:text-destructive" onClick={() => clearFilter('district', d)} />
              </Badge>
            ))}
            {selectedStars.map(s => (
              <Badge key={`s-${s}`} variant="secondary" className="flex items-center gap-1 py-1 px-3 bg-white border shadow-sm">
                {s} Sao <X className="w-3 h-3 ml-1 cursor-pointer hover:text-destructive" onClick={() => clearFilter('star', s)} />
              </Badge>
            ))}
            {selectedAmenities.map(a => (
              <Badge key={`a-${a}`} variant="secondary" className="flex items-center gap-1 py-1 px-3 bg-white border shadow-sm">
                {a} <X className="w-3 h-3 ml-1 cursor-pointer hover:text-destructive" onClick={() => clearFilter('amenity', a)} />
              </Badge>
            ))}
            {selectedRoomTypes.map(t => (
              <Badge key={`t-${t}`} variant="secondary" className="flex items-center gap-1 py-1 px-3 bg-white border shadow-sm">
                {t} <X className="w-3 h-3 ml-1 cursor-pointer hover:text-destructive" onClick={() => clearFilter('roomType', t)} />
              </Badge>
            ))}
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredHotels.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-20 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Không tìm thấy kết quả</h3>
                  <p className="text-muted-foreground">Vui lòng thử thay đổi điều kiện tìm kiếm hoặc bộ lọc.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedDistricts([]);
                      setSelectedStars([]);
                      setSelectedAmenities([]);
                      setSelectedRoomTypes([]);
                    }}
                  >
                    Xóa tất cả bộ lọc
                  </Button>
                </motion.div>
              ) : (
                filteredHotels.map((hotel, index) => (
                  <motion.div
                    key={hotel.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group bg-card rounded-2xl border shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col h-full"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={hotel.image} 
                        alt={hotel.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <Badge className="bg-primary/90 hover:bg-primary text-white backdrop-blur-sm border-none">
                          LƯU TRÚ / KHÁCH SẠN
                        </Badge>
                      </div>
                      <button 
                        onClick={(e) => handleToggleFavorite(e, hotel.id)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md transition-colors"
                      >
                        <Heart className={`w-5 h-5 ${favorites.has(hotel.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                        <div className="flex items-center gap-1 text-white font-medium">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{hotel.rating}</span>
                          <span className="text-white/80 text-sm ml-1">({hotel.reviews} đánh giá)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {hotel.name}
                      </h3>
                      
                      <div className="flex items-start gap-2 text-muted-foreground text-sm mb-4">
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{hotel.address}</span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {hotel.amenities.slice(0, 3).map(amenity => (
                          <Badge key={amenity} variant="secondary" className="bg-muted text-xs font-normal text-muted-foreground">
                            {amenity}
                          </Badge>
                        ))}
                        {hotel.amenities.length > 3 && (
                          <Badge variant="secondary" className="bg-muted text-xs font-normal text-muted-foreground">
                            +{hotel.amenities.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="mt-auto pt-4 border-t flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground">Chỉ từ</span>
                          <span className="text-lg font-bold text-primary">{formatPrice(hotel.price)}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center text-xs text-muted-foreground gap-1">
                            <Eye className="w-4 h-4" /> {hotel.viewCount}
                          </span>
                        </div>
                      </div>
                      
                      <Button className="w-full mt-4 rounded-xl font-medium" variant="default">
                        Xem chi tiết
                      </Button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {filteredHotels.length > 0 && (
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" className="rounded-full px-8 shadow-sm bg-white hover:bg-muted">
                Tải thêm kết quả
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
