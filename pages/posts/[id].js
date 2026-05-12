import Layout from "../../components/layout";
import { getAllPostIds, getPostData } from "../../lib/posts";

// 1. tạo các URL
export async function getStaticPaths() {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

// 2. lấy data cho từng bài
export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  return {
    props: { postData },
  };
}

// 3. component (CÁI QUAN TRỌNG NHẤT)
export default function Post({ postData }) {
  return (
    <Layout>
      <h1>{postData.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
    </Layout>
  );
}