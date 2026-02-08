
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: ServiceItem[];
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
