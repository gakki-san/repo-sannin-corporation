import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { client } from "../../libs/client";

type Corporation = {
  id: string;
  corporation: string;
  body: string;
};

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
              return (
                <div key={item.id} className="bg-white p-6">
                  {item.corporation}
                  <div
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: item.body }}
                  />
                </div>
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
