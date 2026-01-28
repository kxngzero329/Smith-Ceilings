import { db } from "./db";
import {
  inquiries,
  services,
  projects,
  type InsertInquiry,
  type Inquiry,
  type Service,
  type Project
} from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getServices(): Promise<Service[]>;
  getProjects(): Promise<Project[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const [newInquiry] = await db.insert(inquiries).values(inquiry).returning();
    return newInquiry;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async seedData(): Promise<void> {
    const existingServices = await this.getServices();
    if (existingServices.length === 0) {
      await db.insert(services).values([
        {
          title: "Ceiling Fixing & Repairs",
          description: "Expert repair services for sagging, water-damaged, or cracked ceilings. We restore structural integrity and aesthetics.",
          icon: "Hammer",
          benefits: ["Structural Reinforcement", "Seamless Finish", "Water Damage Specialists"]
        },
        {
          title: "PVC Ceilings",
          description: "Modern, durable, and water-resistant PVC ceiling installations perfect for bathrooms, kitchens, and commercial spaces.",
          icon: "Droplets",
          benefits: ["Waterproof", "Low Maintenance", "Modern Aesthetic"]
        },
        {
          title: "Suspended Ceilings",
          description: "Professional grid systems for offices and commercial buildings. Acoustic optimization and easy utility access.",
          icon: "Grid",
          benefits: ["Acoustic Insulation", "Hidden Utilities", "Easy Maintenance"]
        },
        {
          title: "Custom Ceiling Solutions",
          description: "Bespoke bulkheads, recessed lighting, and shadow lines for luxury residential and high-end commercial properties.",
          icon: "Ruler",
          benefits: ["Unique Designs", "Integrated Lighting", "Luxury Finish"]
        }
      ]);
    }

    const existingProjects = await this.getProjects();
    if (existingProjects.length === 0) {
      await db.insert(projects).values([
        {
          title: "Modern Office Overhaul",
          description: "Complete suspended ceiling installation for a 500sqm corporate office.",
          imageUrl: "https://images.unsplash.com/photo-1590236021279-be23d7507314?auto=format&fit=crop&q=80",
          category: "Commercial"
        },
        {
          title: "Luxury Home Bulkhead",
          description: "Custom floating bulkhead with LED strip lighting for a master bedroom.",
          imageUrl: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80",
          category: "Residential"
        },
        {
          title: "PVC Bathroom Installation",
          description: "Waterproof PVC ceiling solution for a high-moisture bathroom environment.",
          imageUrl: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80",
          category: "Residential"
        },
        {
          title: "Retail Space Grid",
          description: "Acoustic suspended ceiling for a busy retail store to reduce noise levels.",
          imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80",
          category: "Commercial"
        }
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
