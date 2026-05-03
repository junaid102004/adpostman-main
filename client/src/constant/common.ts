export const country_code = [
  { id: "91", country: "India" },
  { id: "92", country: "Pakistan" },
  { id: "86", country: "China" },
  { id: "62", country: "Indonesia" },
  { id: "98", country: "Iran" },
  { id: "964", country: "Iraq" },
  { id: "353", country: "Ireland" },
];

export const phoneRegExp =
  /^(?:(?:\+|0{0,2})91(\s*|[-])?|[0]?)?([6789]\d{2}([ -]?)\d{3}([ -]?)\d{4})$/;
export const emailRegExp =
  /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i;
export const gstinRegExp =
  /\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/;

export const pageAPI = {
  //  about us
  aboutus1: { page: "aboutus", section: "heading" },
  aboutus2: { page: "aboutus", section: "what_we_do" },
  // home
  home1: { page: "home", section: "mainsliderbanner" },
  home2: { page: "home", section: "search" },
  home3: { page: "home", section: "featureads" },
  home4: { page: "home", section: "featurebusiness" },
  home5: { page: "home", section: "popularlocation" },
  home6: { page: "home", section: "popularcategories" },
  home7: { page: "home", section: "latestads" },
  home8: { page: "home", section: "latestbusiness" },
  home9: { page: "home", section: "feedback1" },
  home10: { page: "home", section: "classified" },
  home11: { page: "home", section: "download" },
  home12: { page: "home", section: "faqs" },
  home13: { page: "home", section: "blog" },
  home14: { page: "home", section: "feedback2" },
  home15: { page: "home", section: "testimonal" },
  home16: { page: "home", section: "subscribe" },
  // faq
  faq1: { page: "faqs", section: "heading" },
  faq2: { page: "faqs", section: "faqsbanner" },

  // help center
  helpCenter1: { page: "helpcenter", section: "heading" },
  helpCenter2: { page: "helpcenter", section: "helpcenterbanner" },
  // help center
  contactUs1: { page: "contactus", section: "heading" },
  // blog
  blog1: { page: "blog", section: "heading" },
  blog2: { page: "blog", section: "blogbanner" },
  // author
  author1: { page: "author", section: "heading" },
  author2: { page: "author", section: "authorbanner" },
  // categories
  categories1: { page: "categories", section: "heading" },
  categories2: { page: "categories", section: "categoriesbanner" },
  // locations
  location1: { page: "location", section: "heading" },
  location2: { page: "location", section: "locationbanner" },
  // user
  user1: { page: "user", section: "heading" },  // user
  user2: { page: "user", section: "userbanner" },
  //  business
  business1: { page: "business", section: "heading" },
  business2: { page: "business", section: "businessbanner" },
  business3: { page: "business", section: "businessbanner" },

  // pricing
  pricing1: { page: "pricing", section: "membership_pricing" },
  pricing2: { page: "pricing", section: "why_membership" },
  pricing3: { page: "pricing", section: "membership_plans" },
  pricing4: { page: "pricing", section: "promotion_pricing" },
  pricing5: { page: "pricing", section: "promotion_work" },
  pricing6: { page: "pricing", section: "ads_add_ons" },
  pricing7: { page: "pricing", section: "pricing_add_ons" },
  pricing8: { page: "pricing", section: "pricing_faqs" },
  pricing9: { page: "pricing", section: "pricingbanner" },
  //  business
  advertise1: { page: "advertise_with_us", section: "advantage" },
  advertise2: { page: "advertise_with_us", section: "advertisewithusbanner" },
  //  login
  login1: { page: "login", section: "loginbanner" },
  //  register
  register1: { page: "register", section: "registerbanner" },
  //  ads
  ads1: { page: "ads", section: "adsbanner" },
  ads2: { page: "onead", section: "adsbanner" },

  // all business
  allbusiness1: { page: "allbusiness", section: "allbusinessbanner" },
  
  // jodhpur
  jodhpur1: { page: "jodhpur", section: "jodhpurbanner" },  
  // jodhpur
  listingpolicy1: { page: "listing-policy", section: "listingpolicybanner" },  
  // jodhpur
  privacypolicy1: { page: "privacy-policy", section: "privacypolicybanner" }, 
   // jodhpur
   termsofservice1: { page: "terms-of-service", section: "termsofservicebanner" }, 
   // sit map
   sitemap1: { page: "sitemap", section: "sitemapbanner" },   
  //  articles
  articles1: { page: "articles", section: "articlesbanner" },   
//  health
health1: { page: "health", section: "healthbanner" },   
//  health
notfound1: { page: "notfound", section: "pagenotfoundbanner" },   
postyourad1: { page: "postyourad", section: "postyouradbanner" },   
listyourbusiness1: { page: "listyourbusiness", section: "listyourbusinessbanner" },   


};

export const getUserFriendlyErrorMessage = (err: any) => {
  if (err?.response?.status === 404) {
    return "Sorry, the banner data could not be found. Please check back later.";
  }
  if (err?.response?.status === 500) {
    return "Our servers are currently experiencing issues. Please try again later.";
  }
  if (!navigator.onLine) {
    return "It seems you are offline. Please check your internet connection.";
  }
  return "An unexpected error occurred. Please try again.";
};

// export function highlightWords(text: string, highlightClass: string): React.ReactNode[] {
//   return text.split(' ').map((word, index) =>
//     word.startsWith('{') && word.endsWith('}') ? (
//       <span key={index} className={highlightClass}>
//         {word.slice(1, -1)}
//       </span>
//     ) : (
//       <span key={index}> {word} </span>
//     )
//   );
// }

// getCMS = (KEY) => {
//     LET PAYT = PAGE_TYPES[KEY]
//     DTA = FECT ("FSDFDS", PAYLOAD)
// }

// pageAPI.home4
