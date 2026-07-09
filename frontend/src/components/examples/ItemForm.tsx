/**
 * EXAMPLE COMPONENT - Demonstrates form with validation patterns.
 * DELETE this file and create your own domain components.
 */
import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { Item, ItemCreateRequest, ItemUpdateRequest } from '../../types/examples';
import { validateRequired } from '../../utils/validators';

interface ItemFormProps {
  item?: Item;
  onSubmit: (data: ItemCreateRequest | ItemUpdateRequest) => Promise<void>;
  onCancel?: () => void;
}

export const ItemForm: React.FC<ItemFormProps> = ({ item, onSubmit, onCancel }) => {
  const [title, setTitle] = useState(item?.title || '');
  const [description, setDescription] = useState(item?.description || '');
  const [tagInput, setTagInput] = useState(item?.tags.map((t) => t.name).join(', ') || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    const titleError = validateRequired(title, 'Title');
    if (titleError) {
      newErrors.title = titleError;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const tagNames = tagInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      await onSubmit({
        title,
        description,
        tag_names: tagNames,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        placeholder="Enter item title"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field min-h-[100px] resize-y"
          placeholder="Enter item description (optional)"
        />
      </div>

      <Input
        label="Tags"
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        placeholder="Comma-separated tags (e.g., demo, example)"
      />

      <div className="flex space-x-3">
        <Button type="submit" isLoading={isSubmitting}>
          {item ? 'Update' : 'Create'} Item
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};