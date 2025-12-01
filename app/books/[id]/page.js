import axios from "../../lib/axios";
import BookDetailClient from "./BookDetailClient";

export default async function BookDetailPage(props) {
  const { id } = await props.params;

  let book = null;

  try {
    const res = await axios.get(`/products/${id}`);
    book = res.data;
  } catch (err) {
    console.error("Failed to fetch book", err);
  }

  return <BookDetailClient book={book} />;
}
