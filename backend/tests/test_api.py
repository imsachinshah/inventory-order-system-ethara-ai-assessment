import os

os.environ["DATABASE_URL"] = "sqlite:///./test_stockflow.db"

from fastapi.testclient import TestClient

from app.database import Base, engine
from app.main import app


client = TestClient(app)


def setup_function():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)


def test_order_reduces_stock_and_calculates_total():
    product = client.post(
        "/products", json={"name": "Keyboard", "sku": "KB-1", "price": "25.50", "quantity": 10}
    ).json()
    customer = client.post(
        "/customers",
        json={"full_name": "Ada Lovelace", "email": "ada@example.com", "phone": "1234567890"},
    ).json()

    response = client.post(
        "/orders",
        json={"customer_id": customer["id"], "items": [{"product_id": product["id"], "quantity": 3}]},
    )

    assert response.status_code == 201
    assert response.json()["total_amount"] == "76.50"
    assert client.get(f"/products/{product['id']}").json()["quantity"] == 7


def test_order_rejects_insufficient_stock():
    product = client.post(
        "/products", json={"name": "Mouse", "sku": "MS-1", "price": "10.00", "quantity": 1}
    ).json()
    customer = client.post(
        "/customers",
        json={"full_name": "Grace Hopper", "email": "grace@example.com", "phone": "1234567890"},
    ).json()

    response = client.post(
        "/orders",
        json={"customer_id": customer["id"], "items": [{"product_id": product["id"], "quantity": 2}]},
    )

    assert response.status_code == 409
    assert client.get(f"/products/{product['id']}").json()["quantity"] == 1

