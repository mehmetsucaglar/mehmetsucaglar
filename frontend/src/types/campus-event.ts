export const CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"] as const;

export type Category = (typeof CATEGORIES)[number];

// API'den gelen etkinlik. date, API'nin biçiminde: "GG-AA-YYYY".
export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  owner: string; // etkinliği oluşturan kullanıcının _id'si
  image?: string;
}

// API'ye gönderilen gövde. owner yok: sahibi backend token'dan belirler.
export interface EventBody {
  title: string;
  category: Category;
  date: string; // GG-AA-YYYY
  time: string;
  location: string;
  capacity: number;
  description: string;
}

// Formdaki alanlar input'tan string olarak geldiği için capacity de string.
// date, <input type="date"> biçiminde: "YYYY-AA-GG".
export interface EventFormData {
  title: string;
  category: Category | "";
  date: string;
  time: string;
  location: string;
  capacity: string;
  description: string;
}

export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
