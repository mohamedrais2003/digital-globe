
import React from 'react';
import { 
  Printer, 
  Layers, 
  Palette, 
  Zap, 
  Sticker, 
  Image as ImageIcon, 
  Shirt, 
  Coffee, 
  Frame, 
  Calendar, 
  FileText, 
  Mail, 
  CreditCard, 
  Award 
} from 'lucide-react';
import { ServiceCategory } from './types';

export const SERVICES: ServiceCategory[] = [
  {
    id: 'digital',
    title: 'Digital Printing',
    description: 'High-speed, high-quality printing for short runs and large formats.',
    icon: 'Printer',
    color: 'blue',
    items: [
      {
        id: 'stickers',
        name: 'Vinyl Stickers',
        description: 'Weatherproof vinyl stickers in custom shapes and sizes.',
        image: 'https://picsum.photos/seed/sticker/600/400'
      },
      {
        id: 'banners',
        name: 'PVC Banners',
        description: 'Large format outdoor banners for events and advertising.',
        image: 'https://picsum.photos/seed/banner/600/400'
      }
    ]
  },
  {
    id: 'sublimation',
    title: 'Sublimation Printing',
    description: 'Vibrant, permanent transfers onto fabrics and hard surfaces.',
    icon: 'Palette',
    color: 'purple',
    items: [
      {
        id: 'tshirt',
        name: 'Custom T-Shirts',
        description: 'Full-color fabric printing that never fades or peels.',
        image: 'https://picsum.photos/seed/shirt/600/400'
      },
      {
        id: 'mug',
        name: 'Photo Mugs',
        description: 'Personalized ceramic mugs for gifts or branding.',
        image: 'https://picsum.photos/seed/mug/600/400'
      },
      {
        id: 'glass-frame',
        name: 'Glass Photo Frames',
        description: 'Stunning high-definition prints on crystal clear glass.',
        image: 'https://picsum.photos/seed/frame/600/400'
      }
    ]
  },
  {
    id: 'offset',
    title: 'Offset Printing',
    description: 'The gold standard for high-volume, professional color accuracy.',
    icon: 'Layers',
    color: 'orange',
    items: [
      {
        id: 'calendar',
        name: 'Corporate Calendars',
        description: 'Premium quality wall and desk calendars for your brand.',
        image: 'https://picsum.photos/seed/calendar/600/400'
      },
      {
        id: 'leaflets',
        name: 'Leaflets & Brochures',
        description: 'Bulk printing of marketing materials with crisp detail.',
        image: 'https://picsum.photos/seed/flyer/600/400'
      },
      {
        id: 'invitation',
        name: 'Invitation Cards',
        description: 'Elegant wedding and event invitations with specialized finishes.',
        image: 'https://picsum.photos/seed/invitation/600/400'
      }
    ]
  },
  {
    id: 'laser',
    title: 'Laser Printing',
    description: 'Precision printing for documents and business essentials.',
    icon: 'Zap',
    color: 'teal',
    items: [
      {
        id: 'bizcard',
        name: 'Business Cards',
        description: 'Standard and premium business cards with fast turnaround.',
        image: 'https://picsum.photos/seed/businesscard/600/400'
      },
      {
        id: 'certificates',
        name: 'Official Certificates',
        description: 'Secure, high-resolution printing for diplomas and awards.',
        image: 'https://picsum.photos/seed/certificate/600/400'
      }
    ]
  }
];

export const getIcon = (iconName: string, size = 24, className = "") => {
  switch (iconName) {
    case 'Printer': return <Printer size={size} className={className} />;
    case 'Layers': return <Layers size={size} className={className} />;
    case 'Palette': return <Palette size={size} className={className} />;
    case 'Zap': return <Zap size={size} className={className} />;
    case 'Sticker': return <Sticker size={size} className={className} />;
    case 'Shirt': return <Shirt size={size} className={className} />;
    case 'Coffee': return <Coffee size={size} className={className} />;
    case 'Frame': return <Frame size={size} className={className} />;
    case 'Calendar': return <Calendar size={size} className={className} />;
    case 'FileText': return <FileText size={size} className={className} />;
    case 'Mail': return <Mail size={size} className={className} />;
    case 'CreditCard': return <CreditCard size={size} className={className} />;
    case 'Award': return <Award size={size} className={className} />;
    default: return <ImageIcon size={size} className={className} />;
  }
};
