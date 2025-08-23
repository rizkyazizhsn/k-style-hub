import DetailProduct from "./_components/detail";

const DetailProductPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  return <DetailProduct id={id} />;
};

export default DetailProductPage;
