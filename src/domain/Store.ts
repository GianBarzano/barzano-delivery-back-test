export type StorePlan =
  | "Cardápio no WhatsApp"
  | "Gestão de Pedidos"
  | "Pagamentos Online";

export class Store {
  id: string;
  slug: string;
  name: string;
  phone?: string;
  address?: string;
  lat?: number;
  lng?: number;
  plan: StorePlan;
  photoUrl?: string;
}
