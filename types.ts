import React from 'react';

export interface Destination {
  id: number;
  name: string;
  image: string;
  description: string;
  category?: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export type Page = 'home' | 'destinations' | 'contact';

export interface NavigationProps {
  onNavigate: (page: Page) => void;
}