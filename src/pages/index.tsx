import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { client } from "../../libs/client";
import parse from "html-react-parser";
import Image from "next/image";
import Link from "next/link";

export type Corporation = {
  id: string;
  corporation: string;
  body: string;
  city: string;
  stack: Stack[];
  industry: string;
  image: { url: string };
};

type Stack = { id: string; stack: string };

type Props = {
  contents: Corporation[];
  totalCount: number;
  offset: number;
  limit: number;
};

export default function Home({ contents }: Props) {
  return (
    <>
      <div className="mx-23 mt-6">
        <Header />
        <Hero />
      </div>
      <div className="mt-20 flex">
        <div className="flex w-70 flex-col gap-7 rounded-r-2xl bg-white px-6 py-7">
          <div>企業名で検索</div>
          <input type="text" className="border-gray-primary border-[1px]" />
          <div className="flex flex-col">
            <div>条件を絞り込む</div>
            <div>
              <hr />
              <div className="flex justify-between">
                <div>技術</div>
                <button type="button">技術を変更</button>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-22 flex-1">
          <div className="flex gap-12">
            <div>該当社数</div>
            <div>100社</div>
          </div>
          <div className="mt-6 h-[1px] bg-black" />
          <div className="mt-6 flex flex-col gap-5">
            {contents.map((item) => {
              console.log(item);
              return (
                <Link
                  href={`/blog/articles/${item.id}`}
                  key={item.id}
                  className="bg-white p-6"
                >
                  <div className="text-black-primary flex justify-between gap-12 space-x-1 text-2xl font-bold">
                    <div>{item.corporation}</div>
                    <div className="flex gap-5 text-xs text-white">
                      {item.stack.map((stack) => (
                        <span
                          className="bg-orange-primary rounded-sm px-5 py-2"
                          key={stack.id}
                        >
                          {stack.stack}
                        </span>
                      ))}
                      <span className="bg-green-secondary rounded-sm px-5 py-2">
                        {item.city}
                      </span>
                      <span className="bg-green-primary rounded-sm px-5 py-2">
                        {item.industry}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex max-w-none gap-12">
                    <Image
                      src={item.image.url}
                      className="h-[100px] w-[150px]"
                      width="150"
                      height="100"
                      alt="dummy画像"
                    />
                    <div className="text">{parse(item.body)}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export const getStaticProps = async () => {
  const data = await client.get({
    endpoint: "corporation-blogs",
  });
  console.log(data);

  return { props: data };
};
