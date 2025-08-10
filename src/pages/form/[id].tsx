// ✅ Correct import syntax at the top
import { GetServerSideProps } from "next";
import { prisma } from "@/lib/prisma";
import FormViewer from "@/components/FormViewer"; // update path as needed

// ✅ Server-side data fetch
export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.params?.id as string;

  const form = await prisma.form.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!form) return { notFound: true };

  return {
    props: {
      form: {
        ...form,
        createdAt: form.createdAt.toISOString(),
        updatedAt: form.updatedAt.toISOString(),
        questions: form.questions.map((q) => ({ ...q })),
      },
    },
  };
};

// ✅ Default export is a React component
export default function FormPage({ form }: { form: any }) {
  return <FormViewer form={form} />;
}
