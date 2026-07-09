import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { itemsApi } from '../api/items';
import { useAuth } from '../hooks/useAuth';
import { formatDateTime } from '../utils/formatDate';

const ItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: item, isLoading, error } = useQuery({
    queryKey: ['item', id],
    queryFn: () => itemsApi.getItem(id!),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: () => itemsApi.deleteItem(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      navigate('/items');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteMutation.mutate();
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Item Not Found</h2>
        <p className="text-gray-600 mb-4">The item you're looking for doesn't exist.</p>
        <Link to="/items" className="text-primary-600 hover:text-primary-700 font-medium">
          Back to Items
        </Link>
      </div>
    );
  }

  const isOwner = user?.id === item.owner_id;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/items" className="text-primary-600 hover:text-primary-700 font-medium mb-4 inline-block">
        ← Back to Items
      </Link>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{item.title}</h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
            {item.category}
          </span>
        </div>

        <div className="mb-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            item.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {item.status}
          </span>
        </div>

        <p className="text-gray-700 text-lg mb-6 whitespace-pre-wrap">{item.description}</p>

        <div className="border-t border-gray-200 pt-4 text-sm text-gray-500">
          <p>Created: {formatDateTime(item.created_at)}</p>
          <p>Updated: {formatDateTime(item.updated_at)}</p>
        </div>

        {isOwner && (
          <div className="mt-6 flex gap-3 border-t border-gray-200 pt-4">
            <button
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete Item'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetailPage;