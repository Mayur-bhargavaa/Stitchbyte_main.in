// Business facts used in more than one place (contact page, structured data, landing pages).
export const BUSINESS = {
  name: "StitchByte",
  phoneDisplay: "+91 94613 30819",
  phoneTel: "+919461330819",
  whatsapp: "919461330819",
  address: {
    street: "446, Inside Delhi Gate, near Jain Dispensary, Bhargava Bhawan",
    locality: "Alwar",
    region: "Rajasthan",
    postalCode: "301001",
    country: "IN",
  },
  // Matches openingHoursSpecification in the LocalBusiness schema (Mon-Sat 09:00-19:00).
  hours: "Monday to Saturday, 9am to 7pm IST",
  replyPromise: "We reply within 1 working hour",
  /** Shown on city landing pages. */
  serviceArea: "Based in Alwar, serving Jaipur, Bhiwadi and NCR",
} as const;

export const ADDRESS_ONE_LINE = `${BUSINESS.address.street}, ${BUSINESS.address.locality}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}, India`;
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`StitchByte, ${ADDRESS_ONE_LINE}`)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_ONE_LINE)}&output=embed`;
