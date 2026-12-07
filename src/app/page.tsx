import HomeScreen from "@/features/homepage/screens/HomeScreen";
import { homeService } from "@/features/homepage/services/homeService";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export const revalidate = 10;

const HomePage = async () => {
  const { pricing } = await homeService();
  return <HomeScreen pricing={pricing} />;
};

export default HomePage;
