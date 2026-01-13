import Image from "next/image";
import logo from "../../../public/logo.jpg";
import owner from "../../../public/owner.jpg";

export const Header = () => {
  return (
    <div className="flex justify-between">
      <Image
        src={logo}
        alt="山陰を表すようなロゴ"
        className="w-12 rounded-full"
      />
      <Image
        src={owner}
        alt="このブログを作った人のイメージ画像"
        className="w-12 rounded-full"
      />
    </div>
  );
};
