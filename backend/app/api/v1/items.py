import math
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse, PaginatedItemResponse
from app.services.item_service import (
    get_items,
    get_item_by_id,
    create_item,
    update_item,
    delete_item,
)
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/items", tags=["items"])


@router.get("", response_model=PaginatedItemResponse)
async def list_items(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    search: str = Query(None),
    db: AsyncSession = Depends(get_db),
):
    items, total = await get_items(db, page=page, page_size=page_size, search=search)
    total_pages = math.ceil(total / page_size) if total > 0 else 0

    return PaginatedItemResponse(
        items=[
            ItemResponse(
                id=str(item.id),
                title=item.title,
                description=item.description or "",
                category=item.category,
                status=item.status,
                owner_id=str(item.owner_id),
                created_at=item.created_at,
                updated_at=item.updated_at,
            )
            for item in items
        ],
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.get("/{item_id}", response_model=ItemResponse)
async def get_item(item_id: UUID, db: AsyncSession = Depends(get_db)):
    item = await get_item_by_id(db, item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found",
        )
    return ItemResponse(
        id=str(item.id),
        title=item.title,
        description=item.description or "",
        category=item.category,
        status=item.status,
        owner_id=str(item.owner_id),
        created_at=item.created_at,
        updated_at=item.updated_at,
    )


@router.post("", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_new_item(
    data: ItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = await create_item(db, data, current_user.id)
    return ItemResponse(
        id=str(item.id),
        title=item.title,
        description=item.description or "",
        category=item.category,
        status=item.status,
        owner_id=str(item.owner_id),
        created_at=item.created_at,
        updated_at=item.updated_at,
    )


@router.put("/{item_id}", response_model=ItemResponse)
async def update_existing_item(
    item_id: UUID,
    data: ItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = await get_item_by_id(db, item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found",
        )
    if item.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this item",
        )
    updated_item = await update_item(db, item, data)
    return ItemResponse(
        id=str(updated_item.id),
        title=updated_item.title,
        description=updated_item.description or "",
        category=updated_item.category,
        status=updated_item.status,
        owner_id=str(updated_item.owner_id),
        created_at=updated_item.created_at,
        updated_at=updated_item.updated_at,
    )


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_existing_item(
    item_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = await get_item_by_id(db, item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found",
        )
    if item.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this item",
        )
    await delete_item(db, item)