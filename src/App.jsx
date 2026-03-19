import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./App.css";

function App() {

  const [searchParams, setSearchParams] = useSearchParams();

  const limit = 2;
  const [page, setPage] = useState(parseInt(searchParams.get("page")) || 1);

  const skip = (page - 1) * limit;

  const fetchProducts = async () => {
    const res = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );
    return res.json();
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["products", page],
    queryFn: fetchProducts,
    keepPreviousData: true,
  });

  if (isLoading) return <h2>Loading...</h2>;

  if (error) return <h2>Error loading products</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products (Page {page})</h2>

      {data.products.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <hr />
        </div>
      ))}

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {/* Previous */}
        <button
          disabled={page === 1}
          onClick={() =>
            setPage((prev) => {
              setSearchParams({ page: prev - 1 });
              return prev - 1;
            })
          }
        >
          Previous
        </button>

        {/* Page Numbers */}
        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            style={{
              fontWeight: page === num ? "bold" : "normal",
              background: page === num ? "#ddd" : "#fff",
            }}
            onClick={() => {
              setPage(num);
              setSearchParams({ page: num });
            }}
          >
            {num}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={page === 4}
          onClick={() =>
            setPage((prev) => {
              setSearchParams({ page: prev + 1 });
              return prev + 1;
            })
          }
        >
          Next
        </button>
      </div>

      <br />

      {/* Load More */}
      <button
        disabled={skip + limit >= data.total}
        onClick={() =>
          setPage((prev) => {
            setSearchParams({ page: prev + 1 });
            return prev + 1;
          })
        }
      >
        Load More
      </button>
    </div>
  );
}

export default App;