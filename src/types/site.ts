export type SiteContact = {
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  instagramUrl: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  established: number;
  location: {
    city: string;
    country: string;
  };
  contact: SiteContact;
};