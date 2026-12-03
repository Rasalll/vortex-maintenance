export interface BusinessCardProfile {
  username: string;
  name: string;
  designation: string;
  company: string;
  phone?: string;
  email: string;
  instagram: string;
  businessPlaceID?: string;
  website?: string;
  linkedin?: string;
  whatsapp?: string;
  address?: string;
  companyLogo?: string;
  profileImage?: string;
  qrImage?: string;
  theme?: {
    accentFrom: string;
    accentTo: string;
  };
}

const BUSINESS_CARDS: Record<string, BusinessCardProfile> = {
  arshad_arif: {
    username: "arshad_arif",
    name: "Arshad Arif",
    designation: "Founder & CEO",
    company: "VORTEX Global Technologies",
    phone: "+91 8606 288 788",
    email: "arshadceo.vgt@gmail.com",
    instagram: "arrshadd.ariff",
    businessPlaceID: "ChIJY_4IPrA3pjsRTNHLmNtXMps",
    website: "https://www.vortexglobaltechnologies.in/",
    companyLogo: "/vortex-digital-card-logo.png",
    profileImage: "/digital_card/arshad-arif-profile.png",
    qrImage: "/arshad-business-card-qr.png",
  },
  sanoob: {
    username: "sanoob_pookodan",
    name: "Sanoob Pookodan",
    designation: "Mobile App Head",
    company: "VORTEX Global Technologies",
    phone: "+91 8606 101 333",
    email: "sanoob.vth@gmail.com",
    instagram: "sanoob_vortex",
    // businessPlaceID: "ChIJY_4IPrA3pjsRTNHLmNtXMps",
    website: "https://www.vortexglobaltechnologies.in/",
    companyLogo: "/vortex-digital-card-logo.png",
    profileImage: "/digital_card/sanoob_pookodan.jpg",
  },
  rinsha: {
    username: "rinsha",
    name: "Rinsha",
    designation: "Head of Project Co-ordinator",
    company: "VORTEX Global Technologies",
    phone: "+91 8606 115 333",
    email: "rinsha.vth@gmail.com",
    instagram: "rinsha_vth",
    // businessPlaceID: "ChIJY_4IPrA3pjsRTNHLmNtXMps",
    website: "https://www.vortexglobaltechnologies.in/",
    companyLogo: "/vortex-digital-card-logo.png",
  },
  anupriya: {
    username: "anupriya",
    name: "Anupriya",
    designation: "Office Admin",
    company: "VORTEX Global Technologies",
    phone: "+91 8606 117 333",
    email: "anupriya.vth@gmail.com",
    instagram: "anupriya_vortex",
    // businessPlaceID: "ChIJY_4IPrA3pjsRTNHLmNtXMps",
    website: "https://www.vortexglobaltechnologies.in/",
    companyLogo: "/vortex-digital-card-logo.png",
  },
  rasal: {
    username: "rasal",
    name: "Rasal",
    designation: "Web App Head",
    company: "VORTEX Global Technologies",
    phone: "+91 8606 101 333",
    email: "rasal.vth@gmail.com",
    instagram: "rasal.vortex",
    // businessPlaceID: "ChIJY_4IPrA3pjsRTNHLmNtXMps",
    website: "https://www.vortexglobaltechnologies.in/",
    companyLogo: "/vortex-digital-card-logo.png",
  },
};

/** Keeps profile retrieval independent from the current static data source. */
export function getBusinessCardProfile(
  username: string,
): BusinessCardProfile | undefined {
  return BUSINESS_CARDS[username.toLowerCase()];
}
