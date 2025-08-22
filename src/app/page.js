import Image from "next/image";
import Banner from "./Components/Banner";
import FruitList from "./fruits/page";



export default function Home() {
  return (
    <div className="min-h-screen ">
      <Banner></Banner>
      <FruitList></FruitList>
      <h1 className="text-2xl text-black mt-20">this is home</h1>
    </div>
  );
}
