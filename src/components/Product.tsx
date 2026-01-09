import { useState } from "react";
import { useProduct, useProducts } from "../services/queries";
import type { Product } from "../types/product";
import "./Product.css";

export default function Product() {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );

  const productsQuery = useProducts();
  const productQuery = useProduct(selectedProductId);

  return (
    <div className="product-container">
      <div className="product-header">
        <svg
          className="product-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 7H4C2.9 7 2 7.9 2 9V19C2 20.1 2.9 21 4 21H20C21.1 21 22 20.1 22 19V9C22 7.9 21.1 7 20 7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="product-title">Products</h2>
      </div>

      {productsQuery.isLoading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )}

      {productsQuery.isError && (
        <div className="error-state">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 8V12M12 16H12.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <p>Error loading products. Please try again.</p>
        </div>
      )}

      {productsQuery.data && (
        <div className="products-grid">
          {productsQuery.data.pages.map((group, pageIndex) =>
            group.map((product: Product) => (
              <button
                key={product.id}
                className={`product-card ${selectedProductId === product.id ? "selected" : ""}`}
                onClick={() => setSelectedProductId(product.id)}
              >
                <div className="product-card-content">
                  <svg
                    className="product-card-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20 7H4C2.9 7 2 7.9 2 9V19C2 20.1 2.9 21 4 21H20C21.1 21 22 20.1 22 19V9C22 7.9 21.1 7 20 7Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="product-name">{product.name}</span>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      <div className="load-more-container">
        <button
          className="load-more-button"
          onClick={() => productsQuery.fetchNextPage()}
          disabled={!productsQuery.hasNextPage || productsQuery.isFetchingNextPage}
        >
          {productsQuery.isFetchingNextPage ? (
            <>
              <div className="button-spinner"></div>
              Loading...
            </>
          ) : productsQuery.hasNextPage ? (
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Load More
            </>
          ) : (
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 13C5 13.5523 5.44772 14 6 14H18C18.5523 14 19 13.5523 19 13C19 12.4477 18.5523 12 18 12H6C5.44772 12 5 12.4477 5 13Z"
                  fill="currentColor"
                />
              </svg>
              No More Products
            </>
          )}
        </button>
      </div>

      {selectedProductId && (
        <div className="selected-product-details">
          <div className="details-header">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3>Selected Product Details</h3>
          </div>
          {productQuery.isLoading && (
            <div className="details-loading">
              <div className="spinner"></div>
              <p>Loading details...</p>
            </div>
          )}
          {productQuery.isError && (
            <div className="details-error">
              <p>Error loading product details.</p>
            </div>
          )}
          {productQuery.data && (
            <div className="details-content">
              <div className="detail-item">
                <span className="detail-label">ID:</span>
                <span className="detail-value">{productQuery.data.id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{productQuery.data.name}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}