import SortSelect from "../shop/SortSelect";
import { useSearchParams } from "react-router-dom";
export default function ProductCard({ count, sort, dealsOnly = false }) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleSort(value) {
    const next = new URLSearchParams(searchParams);
    if (value === "featured") {
      next.delete("sort");
    } else {
      next.set("sort", value);
    }
    setSearchParams(next);
  }

  return (
    <section className="shop-page_header">
      <div className="shop-page_heading">
        <div>
          <p className="bestsellers_eyebrow">
            {dealsOnly ? "Better value" : "All products"}
          </p>
          <h1 className="bestsellers_title">
            {dealsOnly ? "Featured deals" : "Find your next upgrade"}
          </h1>
          <p className="shop-page_description">
            {dealsOnly
              ? "Save on selected tech while these offers last."
              : "Explore the latest tech and find the right fit for you."}
          </p>{" "}
          <div className="shop-page_toolbar">
            <p className="shop-page_count" aria-live="polite">
              Showing {count} {count === 1 ? "product" : "products"}
            </p>
            <SortSelect value={sort} onChange={handleSort} />
          </div>
        </div>
      </div>
    </section>
  );
}
