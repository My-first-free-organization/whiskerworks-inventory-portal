export interface Inventory {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
