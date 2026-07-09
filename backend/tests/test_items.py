import pytest
from httpx import AsyncClient


async def get_auth_token(client: AsyncClient, email: str = "items@example.com") -> str:
    await client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "password": "TestPass123",
            "full_name": "Items User",
        },
    )
    login_response = await client.post(
        "/api/v1/auth/login",
        json={"email": email, "password": "TestPass123"},
    )
    return login_response.json()["access_token"]


@pytest.mark.asyncio
async def test_create_item(client: AsyncClient):
    token = await get_auth_token(client, "create@example.com")
    response = await client.post(
        "/api/v1/items",
        json={"title": "Test Item", "description": "A test item", "category": "test"},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Item"
    assert data["category"] == "test"
    assert data["status"] == "active"


@pytest.mark.asyncio
async def test_list_items(client: AsyncClient):
    token = await get_auth_token(client, "list@example.com")
    # Create an item
    await client.post(
        "/api/v1/items",
        json={"title": "List Item", "description": "desc", "category": "general"},
        headers={"Authorization": f"Bearer {token}"},
    )
    # List items
    response = await client.get("/api/v1/items")
    assert response.status_code == 200
    data = response.json()
    assert "items" in data
    assert "total" in data
    assert "page" in data


@pytest.mark.asyncio
async def test_create_item_unauthorized(client: AsyncClient):
    response = await client.post(
        "/api/v1/items",
        json={"title": "Test", "description": "desc", "category": "test"},
    )
    assert response.status_code == 403 or response.status_code == 401