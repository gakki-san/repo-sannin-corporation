import { client } from "../../../../libs/client";
import { GetStaticPaths, GetStaticProps } from "next";
import { Corporation } from "@/pages";
import Image from "next/image";
import parse from "html-react-parser";

type ArticleProps = { article: Corporation };

export default function Article({ article }: ArticleProps) {
  const { corporation, body, city, stack, industry, image } = article;
  return (
    <div>
      <Image src={image.url} width="150" height="100" alt="会社の外観" />
      <div>{corporation}</div>
      <div>{parse(body)}</div>
      <div>{city}</div>
      {stack.map((item) => (
        <div key={item.id}>{item.stack}</div>
      ))}
      <div>{industry}</div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const data = await client.getList<{ id: string }>({
    endpoint: "corporation-blogs",
    queries: { fields: "id" },
  });

  const paths = (data.contents ?? []).map((item) => ({
    params: { id: item.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<
  { article: Corporation },
  Pick<Corporation, "id">
> = async ({ params }) => {
  const slug = params!.id;

  const article = await client.get<Corporation>({
    endpoint: "corporation-blogs",
    contentId: slug,
  });

  return {
    props: { article },
  };
};
