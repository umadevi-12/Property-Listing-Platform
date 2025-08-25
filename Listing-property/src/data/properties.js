
import { socialMediaLinks } from "./socialMedia";

export const properties = [
  {
    id: 1,
    title: "Villa with Private Garden in Whitefield",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    type: "Villa",
    beds: 4, baths: 4, area: "2,800 sq ft",
    price: 32500000,
    dateAdded: "2025-08-15",
    amenities: ["Garden", "Parking", "Gym", "Air Conditioning", "Pet Friendly"],
    lat: 12.9698, lng: 77.7500,
    agent: { 
      name: "Anita Rao", 
      phone: "+91 98765 43210", 
      email: "anita@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"School", name:"Oakridge Int'l", distanceKm: 1.6 },
      { type:"Grocery", name:"More Supermarket", distanceKm: 0.9 },
      { type:"Transit", name:"Nallurhalli Metro", distanceKm: 2.2 }
    ]
  },
  {
    id: 2,
    title: "Modern Apartment near IT Park",
    location: "Electronic City, Bengaluru",
    city: "Bengaluru",
    type: "Apartment",
    beds: 3, baths: 3, area: "1,500 sq ft",
    price: 13500000,
    dateAdded: "2025-08-18",
    amenities: ["Gym", "Pool", "Parking", "Security"],
    lat: 12.8440, lng: 77.6630,
    agent: { 
      name: "Kiran Mehta", 
      phone: "+91 99876 11223", 
      email: "kiran@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c7a9?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: "https://www.youtube.com/embed/9No-FiEInLA",
    pois: [
      { type:"Park", name:"Infosys Greens", distanceKm: 0.8 },
      { type:"Transit", name:"Electronic City Metro (upcoming)", distanceKm: 1.1 }
    ]
  },
  {
    id: 3,
    title: "Penthouse with City View",
    location: "Kondapur, Hyderabad",
    city: "Hyderabad",
    type: "Penthouse",
    beds: 4, baths: 4, area: "2,300 sq ft",
    price: 24500000,
    dateAdded: "2025-08-10",
    amenities: ["Terrace", "Gym", "Security", "Parking"],
    lat: 17.4690, lng: 78.3570,
    agent: { 
      name: "Rahul Reddy", 
      phone:"+91 90000 11122", 
      email:"rahul@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Metro", name:"Hitec City", distanceKm: 2.4 }]
  },
  {
    id: 4,
    title: "Cozy Starter Home",
    location: "Wakad, Pune",
    city: "Pune",
    type: "House",
    beds: 2, baths: 2, area: "980 sq ft",
    price: 7500000,
    dateAdded: "2025-08-05",
    amenities: ["Garden", "Parking", "Pet Friendly"],
    lat: 18.5970, lng: 73.7700,
    agent: {
      name:"Neha Kulkarni", 
      phone:"+91 90909 33445", 
      email:"neha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"School", name:"EuroKids", distanceKm: 0.6 }]
  },
  {
    id: 5,
    title: "Lakefront Apartment",
    location: "Yelahanka, Bengaluru",
    city: "Bengaluru",
    type: "Apartment",
    beds: 2, baths: 2, area: "1,100 sq ft",
    price: 9800000,
    dateAdded: "2025-08-01",
    amenities: ["Pool", "Gym", "Security", "Parking"],
    lat: 13.1010, lng: 77.5960,
    agent: { 
      name:"Sanjay Rao", 
      phone:"+91 98111 22334", 
      email:"sanjay@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
   images: [
  "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop"
],

    videoTour: null,
    pois: [{ type:"Park", name:"Puttenahalli Lake", distanceKm: 0.5 }]
  },
  {
    id: 6,
    title: "Luxury Studio Downtown",
    location: "MG Road, Bengaluru",
    city: "Bengaluru",
    type: "Studio",
    beds: 1, baths: 1, area: "550 sq ft",
    price: 8200000,
    dateAdded: "2025-08-20",
    amenities: ["Gym", "Security", "Air Conditioning"],
    lat: 12.9736, lng: 77.6092,
    agent: { 
      name:"Isha Nair", 
      phone:"+91 98222 55667", 
      email:"isha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: "https://www.youtube.com/embed/oHg5SJYRHA0",
    pois: [{ type:"Transit", name:"MG Road Metro", distanceKm: 0.2 }]
  },
  {
    id: 7,
    title: "Family Home with Pool",
    location: "JP Nagar, Bengaluru",
    city: "Bengaluru",
    type: "House",
    beds: 3, baths: 3, area: "1,800 sq ft",
    price: 18500000,
    dateAdded: "2025-08-07",
    amenities: ["Pool", "Garden", "Parking", "Security"],
    lat: 12.9063, lng: 77.5857,
    agent: { 
      name:"Vikram Singh", 
      phone:"+91 98888 99999", 
      email:"vikram@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Park", name:"JP Park", distanceKm: 0.8 }]
  },
  {
    id: 8,
    title: "Smart Office Suite",
    location: "HITEC City, Hyderabad",
    city: "Hyderabad",
    type: "Office",
    beds: 0, baths: 2, area: "2,200 sq ft",
    price: 30000000,
    dateAdded: "2025-08-12",
    amenities: ["Parking", "Security"],
    lat: 17.4474, lng: 78.3762,
    agent: { 
      name:"Priya Das", 
      phone:"+91 98100 77889", 
      email:"priya@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Transit", name:"Raidurg Metro", distanceKm: 0.9 }]
  },
  {
    id: 9,
    title: "Beachside Villa Retreat",
    location: "ECR, Chennai",
    city: "Chennai",
    type: "Villa",
    beds: 5, baths: 5, area: "3,500 sq ft",
    price: 45000000,
    dateAdded: "2025-08-14",
    amenities: ["Pool", "Garden", "Parking", "Air Conditioning"],
    lat: 12.9201, lng: 80.2445,
    agent: { 
      name:"Ravi Krishnan", 
      phone:"+91 98700 33221", 
      email:"ravi@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Beach", name:"ECR Beach", distanceKm: 0.3 }]
  },
  {
    id: 10,
    title: "Urban Studio Apartment",
    location: "Banjara Hills, Hyderabad",
    city: "Hyderabad",
    type: "Studio",
    beds: 1, baths: 1, area: "600 sq ft",
    price: 7200000,
    dateAdded: "2025-08-09",
    amenities: ["Gym", "Security", "Parking"],
    lat: 17.4126, lng: 78.4347,
    agent: { 
      name:"Sneha Kapoor", 
      phone:"+91 99223 44789", 
      email:"sneha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: "https://www.youtube.com/embed/tgbNymZ7vqY",
    pois: [{ type:"Mall", name:"GVK One", distanceKm: 0.8 }]
  },
  {
    id: 11,
    title: "Budget Apartment",
    location: "Kukatpally, Hyderabad",
    city: "Hyderabad",
    type: "Apartment",
    beds: 2, baths: 2, area: "950 sq ft",
    price: 5800000,
    dateAdded: "2025-08-11",
    amenities: ["Parking", "Security"],
    lat: 17.4948, lng: 78.3990,
    agent: { 
      name:"Arjun Varma", 
      phone:"+91 90088 11223", 
      email:"arjun@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Transit", name:"KPHB Metro", distanceKm: 0.5 }]
  },
  {
    id: 12,
    title: "Luxury Bungalow",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    type: "Bungalow",
    beds: 6, baths: 6, area: "4,500 sq ft",
    price: 60000000,
    dateAdded: "2025-08-16",
    amenities: ["Pool", "Garden", "Parking", "Security", "Air Conditioning"],
    lat: 17.4239, lng: 78.4077,
    agent: { 
      name:"Vikram Rao", 
      phone:"+91 97000 55667", 
      email:"vikram@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"School", name:"Chirec International", distanceKm: 1.2 }]
  },
  {
    id: 13,
    title: "Compact 1BHK",
    location: "Kothrud, Pune",
    city: "Pune",
    type: "Apartment",
    beds: 1, baths: 1, area: "500 sq ft",
    price: 4800000,
    dateAdded: "2025-08-04",
    amenities: ["Parking", "Security"],
    lat: 18.5074, lng: 73.8077,
    agent: { 
      name:"Rohan Kulkarni", 
      phone:"+91 98123 44556", 
      email:"rohan@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Market", name:"Kothrud Market", distanceKm: 0.7 }]
  },
  {
    id: 14,
    title: "High-rise Apartment with Pool",
    location: "Andheri West, Mumbai",
    city: "Mumbai",
    type: "Apartment",
    beds: 3, baths: 3, area: "1,700 sq ft",
    price: 35000000,
    dateAdded: "2025-08-17",
    amenities: ["Pool", "Gym", "Parking", "Security"],
    lat: 19.1360, lng: 72.8295,
    agent: { 
      name:"Anjali Shah", 
      phone:"+91 99888 22110", 
      email:"anjali@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c7a9?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: "https://www.youtube.com/embed/ScMzIvxBSi4",
    pois: [{ type:"Metro", name:"DN Nagar Metro", distanceKm: 0.4 }]
  },
  {
    id: 15,
    title: "Heritage Villa",
    location: "Mylapore, Chennai",
    city: "Chennai",
    type: "Villa",
    beds: 4, baths: 3, area: "2,800 sq ft",
    price: 27000000,
    dateAdded: "2025-08-03",
    amenities: ["Garden", "Parking", "Pet Friendly"],
    lat: 13.0333, lng: 80.2676,
    agent: { 
      name:"Lakshmi Iyer", 
      phone:"+91 97222 55677", 
      email:"lakshmi@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Temple", name:"Kapaleeshwarar Temple", distanceKm: 0.6 }]
  },
  {
    id: 16,
    title: "Modern Co-working Space",
    location: "Indiranagar, Bengaluru",
    city: "Bengaluru",
    type: "Office",
    beds: 0, baths: 4, area: "3,000 sq ft",
    price: 38000000,
    dateAdded: "2025-08-08",
    amenities: ["Parking", "Security", "Air Conditioning"],
    lat: 12.9784, lng: 77.6408,
    agent: { 
      name:"Tanvi Gupta", 
      phone:"+91 98888 99000", 
      email:"tanvi@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Transit", name:"Indiranagar Metro", distanceKm: 0.3 }]
  },
  {
    id: 17,
    title: "Student PG Accommodation",
    location: "Koramangala, Bengaluru",
    city: "Bengaluru",
    type: "PG",
    beds: 1, baths: 1, area: "200 sq ft",
    price: 12000,
    dateAdded: "2025-08-06",
    amenities: ["Wi-Fi", "Meals", "Housekeeping"],
    lat: 12.9352, lng: 77.6245,
    agent: { 
      name:"Manoj Kumar", 
      phone:"+91 91234 11122", 
      email:"manoj@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"College", name:"Christ University", distanceKm: 1.1 }]
  },
  {
    id: 18,
    title: "Luxury Farmhouse",
    location: "Shamshabad, Hyderabad",
    city: "Hyderabad",
    type: "Farmhouse",
    beds: 5, baths: 5, area: "6,000 sq ft",
    price: 52000000,
    dateAdded: "2025-08-02",
    amenities: ["Pool", "Garden", "Pet Friendly"],
    lat: 17.2500, lng: 78.4000,
    agent: { 
      name:"Harsha Reddy", 
      phone:"+91 94444 66778", 
      email:"harsha@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Airport", name:"RGIA", distanceKm: 8.0 }]
  },
  {
    id: 19,
    title: "Premium Row House",
    location: "Thane West, Mumbai",
    city: "Mumbai",
    type: "House",
    beds: 3, baths: 3, area: "2,200 sq ft",
    price: 29000000,
    dateAdded: "2025-07-30",
    amenities: ["Garden", "Parking", "Security"],
    lat: 19.2183, lng: 72.9781,
    agent: { 
      name:"Pooja Desai", 
      phone:"+91 97777 33445", 
      email:"pooja@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"Mall", name:"Viviana Mall", distanceKm: 1.5 }]
  },
  {
    id: 20,
    title: "Serviced Apartment",
    location: "Gachibowli, Hyderabad",
    city: "Hyderabad",
    type: "Apartment",
    beds: 2, baths: 2, area: "1,100 sq ft",
    price: 16000000,
    dateAdded: "2025-08-19",
    amenities: ["Gym", "Wi-Fi", "Security"],
    lat: 17.4401, lng: 78.3489,
    agent: { 
      name:"Sameer Khan", 
      phone:"+91 96666 77889", 
      email:"sameer@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [{ type:"IT Park", name:"Microsoft Campus", distanceKm: 1.0 }]
  },
  {
    id: 21,
    title: "Charming Villa with Pool",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    type: "Villa",
    beds: 5, baths: 5, area: "3,200 sq ft",
    price: 48000000,
    dateAdded: "2025-08-21",
    amenities: ["Pool", "Garden", "Gym", "Parking", "Pet Friendly"],
    lat: 12.9712, lng: 77.7500,
    agent: {
      name: "Anita Rao",
      phone: "+91 98765 43210",
      email: "anita@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"School", name:"TISB", distanceKm: 2.0 },
      { type:"Grocery", name:"Big Bazaar", distanceKm: 1.0 }
    ]
  },
  {
    id: 22,
    title: "Minimalist Studio Apartment",
    location: "Koramangala, Bengaluru",
    city: "Bengaluru",
    type: "Studio",
    beds: 1, baths: 1, area: "500 sq ft",
    price: 6000000,
    dateAdded: "2025-08-22",
    amenities: ["Gym", "Wi-Fi", "Security"],
    lat: 12.9350, lng: 77.6240,
    agent: {
      name: "Isha Nair",
      phone: "+91 98222 55667",
      email: "isha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"College", name:"IIM Bangalore", distanceKm: 1.2 }
    ]
  },
  {
    id: 23,
    title: "Penthouse with Terrace View",
    location: "Banjara Hills, Hyderabad",
    city: "Hyderabad",
    type: "Penthouse",
    beds: 4, baths: 4, area: "2,500 sq ft",
    price: 28000000,
    dateAdded: "2025-08-23",
    amenities: ["Terrace", "Gym", "Security", "Parking"],
    lat: 17.4126, lng: 78.4347,
    agent: {
      name: "Rahul Reddy",
      phone: "+91 90000 11122",
      email: "rahul@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: "https://www.youtube.com/embed/9No-FiEInLA",
    pois: [
      { type:"Metro", name:"Hitec City", distanceKm: 2.0 },
      { type:"Mall", name:"Forum Sujana", distanceKm: 1.5 }
    ]
  },
  {
    id: 24,
    title: "Cozy 2BHK Apartment",
    location: "Kothrud, Pune",
    city: "Pune",
    type: "Apartment",
    beds: 2, baths: 2, area: "1,000 sq ft",
    price: 7200000,
    dateAdded: "2025-08-24",
    amenities: ["Parking", "Security", "Gym"],
    lat: 18.5070, lng: 73.8070,
    agent: {
      name: "Neha Kulkarni",
      phone: "+91 90909 33445",
      email: "neha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"School", name:"EuroKids", distanceKm: 0.8 }
    ]
  },
  {
    id: 25,
    title: "Luxury Office Space",
    location: "HITEC City, Hyderabad",
    city: "Hyderabad",
    type: "Office",
    beds: 0, baths: 3, area: "3,500 sq ft",
    price: 50000000,
    dateAdded: "2025-08-25",
    amenities: ["Parking", "Security", "Air Conditioning"],
    lat: 17.4474, lng: 78.3762,
    agent: {
      name: "Priya Das",
      phone: "+91 98100 77889",
      email: "priya@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Transit", name:"Raidurg Metro", distanceKm: 0.7 }
    ]
  },
  {
    id: 26,
    title: "Beachside Apartment",
    location: "ECR, Chennai",
    city: "Chennai",
    type: "Apartment",
    beds: 3, baths: 3, area: "1,600 sq ft",
    price: 22000000,
    dateAdded: "2025-08-26",
    amenities: ["Pool", "Security", "Parking"],
    lat: 12.9201, lng: 80.2445,
    agent: {
      name: "Ravi Krishnan",
      phone: "+91 98700 33221",
      email: "ravi@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Beach", name:"ECR Beach", distanceKm: 0.2 },
      { type:"Restaurant", name:"Bayview Cafe", distanceKm: 0.5 }
    ]
  },
  {
    id: 27,
    title: "Modern 3BHK Apartment",
    location: "Andheri East, Mumbai",
    city: "Mumbai",
    type: "Apartment",
    beds: 3, baths: 3, area: "1,800 sq ft",
    price: 42000000,
    dateAdded: "2025-08-27",
    amenities: ["Pool", "Gym", "Parking", "Security"],
    lat: 19.1360, lng: 72.8295,
    agent: {
      name: "Anjali Shah",
      phone: "+91 99888 22110",
      email: "anjali@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c7a9?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Metro", name:"DN Nagar Metro", distanceKm: 0.5 }
    ]
  },
  {
    id: 28,
    title: "Luxury Row House",
    location: "Thane East, Mumbai",
    city: "Mumbai",
    type: "House",
    beds: 4, baths: 4, area: "2,500 sq ft",
    price: 39000000,
    dateAdded: "2025-08-28",
    amenities: ["Garden", "Parking", "Security", "Pool"],
    lat: 19.2183, lng: 72.9781,
    agent: {
      name: "Pooja Desai",
      phone: "+91 97777 33445",
      email: "pooja@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Mall", name:"Viviana Mall", distanceKm: 1.2 }
    ]
  },
  {
    id: 29,
    title: "Compact Studio Apartment",
    location: "MG Road, Bengaluru",
    city: "Bengaluru",
    type: "Studio",
    beds: 1, baths: 1, area: "450 sq ft",
    price: 5500000,
    dateAdded: "2025-08-29",
    amenities: ["Gym", "Wi-Fi", "Security"],
    lat: 12.9736, lng: 77.6092,
    agent: {
      name: "Isha Nair",
      phone: "+91 98222 55667",
      email: "isha@pfinder.com",
      socialMedia: socialMediaLinks.anitaRao
    },
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Transit", name:"MG Road Metro", distanceKm: 0.2 }
    ]
  },
  {
    id: 30,
    title: "Spacious Farmhouse Retreat",
    location: "Shamshabad, Hyderabad",
    city: "Hyderabad",
    type: "Farmhouse",
    beds: 6, baths: 6, area: "7,000 sq ft",
    price: 75000000,
    dateAdded: "2025-08-30",
    amenities: ["Pool", "Garden", "Pet Friendly", "Gym"],
    lat: 17.2500, lng: 78.4000,
    agent: {
      name: "Harsha Reddy",
      phone: "+91 94444 66778",
      email: "harsha@pfinder.com",
      socialMedia: socialMediaLinks.rahulMehta
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop"
    ],
    videoTour: null,
    pois: [
      { type:"Airport", name:"RGIA", distanceKm: 7.5 }
    ]
  }
];
