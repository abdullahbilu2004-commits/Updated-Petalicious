import { Suspense } from "react";
import CustomizationForm from "@/components/customization/CustomizationForm";
import LoadingState from "@/components/ui/LoadingState";
export const metadata = { title: "Customize Your Velvet Bag", description: "Choose your velvet colour, style, florals and details. Upload an outfit reference and get a bag made just for you." };
export default function CustomizePage() { return <Suspense fallback={<LoadingState />}><CustomizationForm /></Suspense>; }
