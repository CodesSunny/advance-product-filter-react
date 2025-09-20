import { useState, useEffect } from "react";
import Card from "../components/Card";
import SideBar from "../components/SideBar";
import products from "../products.json";
import { useLocation, useNavigate } from "react-router";
const limit = 10;

const Product = () => {
  const navigate = useNavigate();
  const [shownProducts, setShownProduct] = useState([]);
  const [filters, setFilters] = useState({
    page: 1,
    category: "",
    priceRange: "",
  });
  const [totalPages, setTotalPages] = useState(2);
  const { search } = useLocation();

  const createQuery = (newFilters) => {
    const query = new URLSearchParams(newFilters);
    return `?${query.toString()}`;
  };

  const handleCategoryChange = (category) => {
    const newFilters = { ...filters, category, page: 1 };
    navigate(createQuery(newFilters));
  };

  const handlePriceChange = (priceRange) => {
    const newFilters = { ...filters, priceRange, page: 1 };
    navigate(createQuery(newFilters));
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(search);

    const page = searchParams.get("page") || 1;
    const category = searchParams.get("category") || "";
    const priceRange = searchParams.get("priceRange") || "";

    setFilters({ page: parseInt(page), category, priceRange });
  }, [search]);

  useEffect(() => {
    // Basic filtering logic, can be improved with cache
    let filteredProducts = products;

    if (filters.category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === filters.category
      );
    }

    // Add logic for price range filtering
    if (filters.priceRange) {
      if (filters.priceRange === "Over $200") {
        filteredProducts = filteredProducts.filter((p) => p.price > 200);
      } else {
        let [min, max] = filters.priceRange.split("-");
        min = parseInt(min?.replace("$", ""));
        max = parseInt(max?.replace("$", ""));

        if (!isNaN(min) && !isNaN(max)) {
          filteredProducts = filteredProducts.filter(
            (p) => p.price >= min && p.price <= max
          );
        }
      }
    }

    // Pagination logic
    const startIndex = (filters.page - 1) * limit;
    const endIndex = startIndex + limit;
    const shownProducts = filteredProducts.slice(startIndex, endIndex);
    setTotalPages(filteredProducts.length / limit);
    setShownProduct(shownProducts);
  }, [filters]);

  return (
    <div className="flex justify-start items-start bg-gray-900 text-white min-h-screen">
      <SideBar
        filters={filters}
        handleCategoryChange={handleCategoryChange}
        handlePriceChange={handlePriceChange}
      />
      {shownProducts.length ? (
        <div className="flex flex-col justify-between min-h-screen py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {shownProducts.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center items-center space-x-4 mt-6">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <div
                key={idx}
                className={`text-gray-200 py-2 px-4 rounded-xl cursor-pointer ${
                  filters.page === idx + 1 ? "bg-gray-700" : "bg-gray-800"
                } hover:bg-gray-700`}
                onClick={() => {
                  const newFilters = { ...filters, page: idx + 1 };
                  navigate(createQuery(newFilters));
                }}
              >
                {idx + 1}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div> No products </div>
      )}
    </div>
  );
};

export default Product;
