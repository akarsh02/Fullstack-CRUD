import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from './App';
import {
  deleteProduct,
  fetchProductById,
  fetchProducts,
  updateProduct,
} from "./services/api";

jest.mock("./services/api", () => ({
  deleteProduct: jest.fn(),
  fetchProductById: jest.fn(),
  fetchProducts: jest.fn(),
  updateProduct: jest.fn(),
}));

const renderApp = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
};

test("renders products fetched through TanStack Query", async () => {
  fetchProducts.mockResolvedValue([
    {
      id: 1,
      name: "Product A",
      description: "Description of Product A",
      price: 10.99,
      quantity: 100,
    },
  ]);

  renderApp();

  expect(await screen.findByText("Product A")).toBeInTheDocument();
  expect(screen.getByText("$10.99")).toBeInTheDocument();
  expect(screen.getByText("100 in stock")).toBeInTheDocument();
});

test("fetches and displays a product by ID", async () => {
  fetchProducts.mockResolvedValue([]);
  fetchProductById.mockResolvedValue({
    id: 2,
    name: "Product B",
    description: "Description of Product B",
    price: 15.49,
    quantity: 50,
  });
  renderApp();

  await userEvent.type(screen.getByLabelText("Product ID"), "2");
  await userEvent.click(screen.getByRole("button", { name: "Fetch product" }));

  expect(await screen.findByText("Description of Product B")).toBeInTheDocument();
  expect(fetchProductById).toHaveBeenCalledWith(2);
});

test("shows a not-found message when the ID has no product", async () => {
  fetchProducts.mockResolvedValue([]);
  fetchProductById.mockResolvedValue(null);
  renderApp();

  await userEvent.type(screen.getByLabelText("Product ID"), "99");
  await userEvent.click(screen.getByRole("button", { name: "Fetch product" }));

  expect(
    await screen.findByText("No product found with ID 99."),
  ).toBeInTheDocument();
});

test("updates a product and confirms the result", async () => {
  fetchProducts.mockResolvedValue([]);
  fetchProductById.mockResolvedValue({
    id: 2,
    name: "Product B",
    description: "Description of Product B",
    price: 15.49,
    quantity: 50,
  });
  updateProduct.mockResolvedValue({ id: 2 });
  renderApp();

  await userEvent.type(screen.getByLabelText("ID to load"), "2");
  await userEvent.click(screen.getByRole("button", { name: "Load product" }));
  await screen.findByDisplayValue("Product B");

  await userEvent.clear(screen.getByLabelText("Name"));
  await userEvent.type(
    screen.getByLabelText("Name"),
    "Updated B",
  );
  await userEvent.clear(screen.getByLabelText("Description"));
  await userEvent.type(
    screen.getByLabelText("Description"),
    "Updated description",
  );
  await userEvent.clear(screen.getByLabelText("Price"));
  await userEvent.type(screen.getByLabelText("Price"), "19.99");
  await userEvent.clear(screen.getByLabelText("Quantity"));
  await userEvent.type(screen.getByLabelText("Quantity"), "8");
  await userEvent.click(screen.getByRole("button", { name: "Save changes" }));

  expect(await screen.findByText("Product 2 updated.")).toBeInTheDocument();
  expect(updateProduct).toHaveBeenCalledWith({
    id: 2,
    name: "Updated B",
    description: "Updated description",
    price: 19.99,
    quantity: 8,
  });
});

test("deletes a product and confirms the result", async () => {
  fetchProducts.mockResolvedValue([]);
  deleteProduct.mockResolvedValue({ id: 2 });
  renderApp();

  await userEvent.type(screen.getByLabelText("ID to delete"), "2");
  await userEvent.click(screen.getByRole("button", { name: "Delete product" }));

  expect(await screen.findByText("Product 2 deleted.")).toBeInTheDocument();
  expect(deleteProduct).toHaveBeenCalledWith(2);
});
