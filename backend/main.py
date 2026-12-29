from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Product

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["GET", "PUT", "DELETE"],
    allow_headers=["*"],
)

Products = [
    Product(id=1, name="Product A", description="Description of Product A", price=10.99, quantity=100),
    Product(id=2, name="Product B", description="Description of Product B", price=15.49, quantity=50),
    Product(id=3, name="Product C", description="Description of Product C", price=7.99, quantity=200)
    
]

@app.get("/")
def greet():
    return "Hello, World!"

@app.get("/products")
def get_products():
    return Products

@app.get("/products/{product_id}")
def getProductById(product_id: int):
    for product in Products:
        if product.id == product_id:
            return product
    return None

@app.post("/product")
def create_product(product:Product):
    Products.append(product)
    return product

@app.put("/product")
def update_product(id:int,product:Product):
    if product.id != id:
        raise HTTPException(status_code=400, detail="Product ID does not match")

    for i, existing_product in enumerate(Products):
        if existing_product.id == id:
            Products[i] = product
            return product

    raise HTTPException(status_code=404, detail="Product not found")

@app.delete("/product")
def delete_product(id:int):
    for i, product in enumerate(Products):
        if product.id == id:
            return Products.pop(i)

    raise HTTPException(status_code=404, detail="Product not found")