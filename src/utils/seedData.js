import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";

const puneDoctors = [
  { name: "Dr. Aditya Kulkarni", specialty: "Dentist", gender: "male", lat: 18.5204, lng: 73.8567, address: "Shivajinagar, Pune", phone: "+91 98230 11111" },
  { name: "Dr. Priya Sharma", specialty: "Dentist", gender: "female", lat: 18.5130, lng: 73.8510, address: "Deccan, Pune", phone: "+91 98230 22222" },
  { name: "Dr. Rohan Mehra", specialty: "Orthopedist", gender: "male", lat: 18.5500, lng: 73.9350, address: "Viman Nagar, Pune", phone: "+91 98230 33333" },
  { name: "Dr. Anjali Patil", specialty: "Orthopedist", gender: "female", lat: 18.5679, lng: 73.9143, address: "Kalyani Nagar, Pune", phone: "+91 98230 44444" },
  { name: "Dr. Vikram Seth", specialty: "General Physician", gender: "male", lat: 18.5074, lng: 73.8077, address: "Kothrud, Pune", phone: "+91 98230 55555" },
  { name: "Dr. Sunita Deshmukh", specialty: "General Physician", gender: "female", lat: 18.4850, lng: 73.8200, address: "Karve Nagar, Pune", phone: "+91 98230 66666" },
  { name: "Dr. Sameer Joshi", specialty: "Dentist", gender: "male", lat: 18.5362, lng: 73.8940, address: "Koregaon Park, Pune", phone: "+91 98230 77777" },
  { name: "Dr. Neha Gupta", specialty: "Orthopedist", gender: "female", lat: 18.5300, lng: 73.8470, address: "Model Colony, Pune", phone: "+91 98230 88888" },
  { name: "Dr. Rajesh Khanna", specialty: "General Physician", gender: "male", lat: 18.5900, lng: 73.7270, address: "Hinjewadi, Pune", phone: "+91 98230 99999" },
  { name: "Dr. Maya Rao", specialty: "Dentist", gender: "female", lat: 18.5200, lng: 73.7600, address: "Baner, Pune", phone: "+91 98230 00000" }
];
export const seedDatabase = async () => {
  try {
    const colRef = collection(db, "doctors");
    for (const doc of puneDoctors) {
      await addDoc(colRef, doc);
    }
    console.log("✅ 10 Doctors seeded in Pune!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  }
};