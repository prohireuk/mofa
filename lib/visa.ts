export const VISA_TYPES = [
  {
    value: "TOURIST_14_SINGLE",
    label: "14 Days (Single Entry)",
    blurb:
      "Recommended for visitors planning a short stay in Dubai for trips, meetings, conferences or transit. This single entry visa allows a stay of up to 14 days from the date of entry.",
    price: 140,
    validity: "60 days from date of issue",
    stay: "Up to 14 days from entry",
    processing: "24 to 72 working hours",
  },
  {
    value: "TOURIST_30_SINGLE",
    label: "30 Days (Single Entry)",
    blurb:
      "If you want to take a short trip to the UAE to catch up with family or friends, this 30 days single entry visa is the ideal option. Valid for 60 days from issue; stay up to 30 days from entry.",
    price: 160,
    validity: "60 days from date of issue",
    stay: "Up to 30 days from entry",
    processing: "24 to 72 working hours",
  },
  {
    value: "TOURIST_30_MULTI",
    label: "30 Days (Multiple Entry)",
    blurb:
      "Perfect for frequent travellers who want to make multiple visits to UAE within 30 days. You can travel to and from UAE as many times as required within this period.",
    price: 325,
    validity: "60 days from date of issue",
    stay: "Up to 30 days total from first entry",
    processing: "24 to 72 working hours",
  },
  {
    value: "TOURIST_60_SINGLE",
    label: "60 Days (Single Entry)",
    blurb:
      "Recommended for visitors planning a medium-term stay (less than 2 months) in the UAE to visit family or friends. Once the visitor exits UAE, the visa expires.",
    price: 250,
    validity: "60 days from date of issue",
    stay: "Up to 60 days from entry",
    processing: "24 to 72 working hours",
  },
  {
    value: "TRANSIT_96_SINGLE",
    label: "Transit Visa (96 Hours)",
    blurb:
      "96-hour transit visa allows travellers with a layover in Dubai to exit the airport and explore the emirate. Valid for 60 days from issue; stay limited to 96 hours.",
    price: 75,
    validity: "60 days from date of issue",
    stay: "Up to 96 hours from entry",
    processing: "24 to 72 working hours",
  },
] as const;

export type VisaTypeValue = (typeof VISA_TYPES)[number]["value"];

export function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `UAE-${year}-${rand}`;
}

export const STATUS_COPY: Record<string, { label: string; tone: string; desc: string }> = {
  SUBMITTED: {
    label: "Submitted",
    tone: "text-blue-700 bg-blue-50 border-blue-200",
    desc: "Your application has been received and is queued for document verification by our specialists.",
  },
  PROCESSING: {
    label: "In Processing",
    tone: "text-amber-700 bg-amber-50 border-amber-200",
    desc: "Our visa specialists are currently reviewing and processing your application with UAE immigration.",
  },
  APPROVED: {
    label: "Approved ✓",
    tone: "text-green-700 bg-green-50 border-green-200",
    desc: "Congratulations! Your UAE eVisa has been approved by immigration. Please download your eVisa PDF.",
  },
  REJECTED: {
    label: "Rejected",
    tone: "text-red-700 bg-red-50 border-red-200",
    desc: "Your visa application was rejected by the UAE immigration department. Please review the reason below.",
  },
};

export const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla",
  "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin",
  "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei",
  "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde",
  "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Taiwan", "Colombia",
  "Comoros", "Republic of the Congo", "Cook Islands", "Costa Rica", "Croatia", "Cuba", "Cyprus",
  "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt",
  "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Finland",
  "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Greenland", "Grenada",
  "Guatemala", "Guinea", "Guyana", "Haiti", "Honduras", "Hong Kong (S.A.R.)", "Hungary",
  "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast",
  "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Latvia",
  "Lebanon", "Lesotho", "Liberia", "Libya", "Lithuania", "Luxembourg", "Macao", "Madagascar",
  "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Mauritania", "Mauritius", "Mexico",
  "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia",
  "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Norway", "Oman",
  "Pakistan", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland",
  "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia",
  "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Somalia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
  "Tanzania", "Thailand", "Togo", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom (UK)",
  "United States of America (USA)", "Uruguay", "Uzbekistan", "Venezuela", "Vietnam",
  "Yemen", "Zambia", "Zimbabwe",
] as const;
