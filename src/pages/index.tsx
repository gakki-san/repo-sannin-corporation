import Image from "next/image";
import logo from "@/../public/logo.png";
import owner from "@/../public/owner.jpg";

export default function Home() {
  return (
    <>
      <div className="flex">
        <Image src={logo} alt="山陰を表すようなロゴ" className="w-12" />
        <Image
          src={owner}
          alt="このブログを作った人のイメージ画像"
          className="w-12"
        />
      </div>
    </>
  );
}
