import Image from "next/image";
import Navigation from "@/components/Navigation";
import Herobanner from "@/components/HeroBanner";
import LoginModal from "@/components/LoginModal";

export default function Home() {
  return (
   <div>
    <Navigation/>
    <Herobanner/>
    <LoginModal/>

   </div>
  );
}
