import { PRICING } from "@/constants/apiUrl";
import { serverFetcher } from "@/services/fetcher";
import { ResponsePricing } from "@/types/index.type";
import { PRICING_FALLBACK } from "../data/pricingFallback";

// If the pricing API fails, fall back to the last known pricing instead of
// throwing, so the build and ISR revalidation of the homepage keep working.
const getPricing = async () => {
  try {
    const res = await serverFetcher<ResponsePricing>(PRICING);
    return res.data || [];
  } catch (error) {
    console.warn("Pricing API failed, using PRICING_FALLBACK:", error);
    return PRICING_FALLBACK;
  }
};

export const homeService = async () => {
  const pricing = await getPricing();

  return { pricing };
};
