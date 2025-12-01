import axios from "../lib/axios";
import { Card } from "antd";
import RandomBookCard from "../components/BookCard";
import CategoriesList from "./_components/CategoriesList";

async function getTotalBooks() {
  const res = await axios.get("/products?limit=0");
  return res.data.total;
}

async function getCategories() {
  const res = await axios.get("/products/categories");
  return res.data;
}

export default async function DashboardPage() {
  const total = await getTotalBooks();
  const categories = await getCategories();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
      }}
    >
      <Card title="Total Books">
        <h2>{total}</h2>
      </Card>

      <Card title="Categories">
        <CategoriesList categories={categories} />
      </Card>

      <Card title="Random Book of the Day">
        <RandomBookCard />
      </Card>
    </div>
  );
}
