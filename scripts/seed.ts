import { drizzle } from "drizzle-orm/neon-serverless";
import { neon } from "@neondatabase/serverless";
import { destinations, flights, hotels, activities } from "../shared/schema.js";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const client = neon(connectionString);
const db = drizzle(client);

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Clear existing data
    await db.delete(activities);
    await db.delete(hotels);
    await db.delete(flights);
    await db.delete(destinations);

    // Seed destinations
    const destinationsData = [
      {
        name: "Paris",
        country: "France",
        description: "The City of Light, known for its stunning architecture, art museums, and romantic atmosphere.",
        imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: 48.8566,
        lng: 2.3522
      },
      {
        name: "Tokyo",
        country: "Japan",
        description: "A vibrant metropolis that blends ultramodern and traditional, from neon-lit skyscrapers to historic temples.",
        imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: 35.6762,
        lng: 139.6503
      },
      {
        name: "New York",
        country: "United States",
        description: "The Big Apple, featuring iconic skyscrapers, diverse neighborhoods, and world-class entertainment.",
        imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: 40.7128,
        lng: -74.0060
      },
      {
        name: "Santorini",
        country: "Greece",
        description: "Famous for its dramatic views, stunning sunsets, white-washed houses, and blue domed churches.",
        imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: 36.3932,
        lng: 25.4615
      },
      {
        name: "Bali",
        country: "Indonesia",
        description: "A tropical paradise known for its lush landscapes, beautiful beaches, and vibrant spiritual culture.",
        imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: -8.3405,
        lng: 115.0920
      },
      {
        name: "Venice",
        country: "Italy",
        description: "The City of Canals, famous for its waterways, gondolas, and beautiful architecture.",
        imageUrl: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        lat: 45.4408,
        lng: 12.3155
      }
    ];

    await db.insert(destinations).values(destinationsData);
    console.log("✅ Destinations seeded");

    // Seed flights
    const flightsData = [
      {
        airline: "Sky Airways",
        flightNumber: "SA123",
        departureCity: "New York",
        arrivalCity: "Paris",
        departureTime: "2023-06-15T08:00:00Z",
        arrivalTime: "2023-06-15T20:00:00Z",
        price: 650,
        duration: "8h 0m"
      },
      {
        airline: "Global Air",
        flightNumber: "GA456",
        departureCity: "London",
        arrivalCity: "Tokyo",
        departureTime: "2023-06-20T10:30:00Z",
        arrivalTime: "2023-06-21T08:45:00Z",
        price: 900,
        duration: "12h 15m"
      }
    ];

    await db.insert(flights).values(flightsData);
    console.log("✅ Flights seeded");

    // Seed hotels
    const hotelsData = [
      {
        name: "Hotel Luxe Paris",
        city: "Paris",
        address: "123 Champs-Élysées, 75008 Paris, France",
        imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        price: 280,
        rating: 4.7,
        amenities: ["Free WiFi", "Room Service", "Gym", "Business Center", "Rooftop Bar"]
      },
      {
        name: "Tokyo Grand Hotel",
        city: "Tokyo",
        address: "1-1-1 Shibuya, Tokyo 150-0002, Japan",
        imageUrl: "https://images.unsplash.com/photo-1570213489059-0aac6626d89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        price: 350,
        rating: 4.8,
        amenities: ["Free WiFi", "Spa", "Fitness Center", "Restaurant", "Business Center"]
      }
    ];

    await db.insert(hotels).values(hotelsData);
    console.log("✅ Hotels seeded");

    console.log("🎉 Database seeded successfully!");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

if (require.main === module) {
  seed().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

export default seed;
