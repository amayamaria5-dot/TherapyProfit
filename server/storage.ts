import { type User, type InsertUser, type Counsellor, type InsertCounsellor, type Session, type InsertSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCounsellor(id: string): Promise<Counsellor | undefined>;
  getAllCounsellors(): Promise<Counsellor[]>;
  createCounsellor(counsellor: InsertCounsellor): Promise<Counsellor>;
  
  getSession(id: string): Promise<Session | undefined>;
  getAllSessions(): Promise<Session[]>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private counsellors: Map<string, Counsellor>;
  private sessions: Map<string, Session>;

  constructor() {
    this.users = new Map();
    this.counsellors = new Map();
    this.sessions = new Map();
    this.seedCounsellors();
  }

  private seedCounsellors() {
    const counsellors: InsertCounsellor[] = [
      {
        name: "Dr. Sarah Mitchell",
        title: "Licensed Clinical Psychologist",
        image: "/assets/stock_images/professional_female__a77a755c.jpg",
        specialties: ["Anxiety", "Depression", "Relationships"],
        rating: 49,
        reviewCount: 127,
        bio: "Specialized in cognitive behavioral therapy with 10+ years helping clients overcome anxiety.",
        available: 1,
        price: 89,
      },
      {
        name: "Dr. James Carter",
        title: "Licensed Marriage & Family Therapist",
        image: "/assets/stock_images/professional_male_th_9827e326.jpg",
        specialties: ["Couples", "Family", "Communication"],
        rating: 48,
        reviewCount: 93,
        bio: "Expert in relationships and family dynamics, helping couples build stronger connections.",
        available: 1,
        price: 89,
      },
      {
        name: "Dr. Emily Rodriguez",
        title: "Licensed Clinical Social Worker",
        image: "/assets/stock_images/professional_female__4a5cae36.jpg",
        specialties: ["Trauma", "PTSD", "Grief"],
        rating: 50,
        reviewCount: 156,
        bio: "Compassionate support for those healing from trauma with evidence-based approaches.",
        available: 0,
        price: 99,
      },
      {
        name: "Dr. Michael Chen",
        title: "Licensed Professional Counsellor",
        image: "/assets/stock_images/professional_male_th_c235a3db.jpg",
        specialties: ["Career", "Stress", "Life Transitions"],
        rating: 47,
        reviewCount: 84,
        bio: "Helping professionals navigate career challenges and major life changes with confidence.",
        available: 1,
        price: 79,
      },
      {
        name: "Dr. Lisa Anderson",
        title: "Licensed Clinical Psychologist",
        image: "/assets/stock_images/professional_female__ac394188.jpg",
        specialties: ["Depression", "Self-Esteem", "Anxiety"],
        rating: 49,
        reviewCount: 112,
        bio: "Warm, supportive therapy focused on building resilience and self-compassion.",
        available: 1,
        price: 89,
      },
    ];

    counsellors.forEach((counsellor) => {
      this.createCounsellor(counsellor);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCounsellor(id: string): Promise<Counsellor | undefined> {
    return this.counsellors.get(id);
  }

  async getAllCounsellors(): Promise<Counsellor[]> {
    return Array.from(this.counsellors.values());
  }

  async createCounsellor(insertCounsellor: InsertCounsellor): Promise<Counsellor> {
    const id = randomUUID();
    const counsellor: Counsellor = { 
      ...insertCounsellor, 
      id,
      available: insertCounsellor.available ?? 1,
    };
    this.counsellors.set(id, counsellor);
    return counsellor;
  }

  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async getAllSessions(): Promise<Session[]> {
    return Array.from(this.sessions.values());
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = {
      ...insertSession,
      id,
      status: insertSession.status ?? 'active',
      counsellorId: insertSession.counsellorId ?? null,
      scheduledDate: insertSession.scheduledDate ?? null,
      scheduledTime: insertSession.scheduledTime ?? null,
      messages: insertSession.messages ?? [],
      createdAt: new Date(),
    };
    this.sessions.set(id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updated = { ...session, ...updates };
    this.sessions.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
