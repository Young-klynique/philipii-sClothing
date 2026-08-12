import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Image, Layers, Check, X, AlertCircle, Upload } from 'lucide-react';

export default function ProductManager({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    category: 'Dresses',
    price: '',
    originalPrice: '',
    stockQuantity: '10',
    material: '',
    careInstructions: '',
    description: '',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableColors: ['Champagne Gold', 'Emerald Green', 'Obsidian Black'],
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
    ]
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  const categories = [
    'Evening Gowns',
    'Dresses',
    'Two-Piece Sets',
    'Summer Collection',
    'Casual Wear'
  ];

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      category: 'Dresses',
      price: '',
      originalPrice: '',
      stockQuantity: '10',
      material: '100% Silk & Satin',
      careInstructions: 'Dry clean only',
      description: '',
      availableSizes: ['S', 'M', 'L', 'XL'],
      availableColors: ['Gold', 'Black', 'Emerald'],
      images: [
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
      ]
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title,
      category: product.category,
      price: product.price.toString(),
      originalPrice: product.originalPrice ? product.originalPrice.toString() : '',
      stockQuantity: product.stockQuantity.toString(),
      material: product.material || '',
      careInstructions: product.careInstructions || '',
      description: product.description || '',
      availableSizes: product.availableSizes || ['S', 'M', 'L'],
      availableColors: product.availableColors || ['Default'],
      images: product.images && product.images.length > 0 ? product.images : [
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80'
      ]
    });
    setIsEditing(true);
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, newImageUrl.trim()]
    }));
    setNewImageUrl('');
  };

  // Direct Device File Upload Handler
  const handleDeviceFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const base64DataUrl = uploadEvent.target.result;
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, base64DataUrl]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.stockQuantity) return;

    const payload = {
      title: formData.title,
      category: formData.category,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
      stockQuantity: parseInt(formData.stockQuantity, 10),
      material: formData.material,
      careInstructions: formData.careInstructions,
      description: formData.description,
      availableSizes: formData.availableSizes,
      availableColors: formData.availableColors,
      images: formData.images.length > 0 ? formData.images : [
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80'
      ]
    };

    if (editingId) {
      onUpdateProduct(editingId, payload);
    } else {
      onAddProduct(payload);
    }

    setIsEditing(false);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white">Dress Catalog & Stock Manager</h2>
          <p className="text-xs text-zinc-400">
            Upload dress photos directly from your phone/device or via URL, set prices in GHS, and update stock quantities.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-gold text-xs px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/20"
        >
          <Plus size={16} />
          <span>Upload New Dress</span>
        </button>
      </div>

      {/* Add / Edit Form Modal */}
      {isEditing && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-amber-500/40 shadow-2xl space-y-5 animate-fade-in">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <Layers className="text-amber-400" size={20} />
              <span>{editingId ? 'Edit Dress Listing' : 'Upload New Dress for Boutique'}</span>
            </h3>

            <button
              onClick={() => setIsEditing(false)}
              className="text-zinc-400 hover:text-white p-1 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="form-group">
                <label className="text-amber-300 font-bold">Dress Title / Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Seraphina Silk Gown"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                />
              </div>

              <div className="form-group">
                <label className="text-amber-300 font-bold">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="text-amber-300 font-bold">Price (GHS) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="1890.00"
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                />
              </div>

              <div className="form-group">
                <label className="text-amber-300 font-bold">Available Stock Quantity *</label>
                <input
                  type="number"
                  required
                  placeholder="10"
                  value={formData.stockQuantity}
                  onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                />
              </div>

              <div className="form-group">
                <label className="text-amber-300 font-bold">Fabric / Material Specs</label>
                <input
                  type="text"
                  placeholder="e.g. 100% Italian Silk & Velvet"
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                />
              </div>

              <div className="form-group">
                <label className="text-amber-300 font-bold">Care Instructions</label>
                <input
                  type="text"
                  placeholder="e.g. Dry clean only"
                  value={formData.careInstructions}
                  onChange={(e) => setFormData({ ...formData, careInstructions: e.target.value })}
                  className="form-input w-full bg-zinc-950 text-white border-zinc-800"
                />
              </div>

            </div>

            {/* Description */}
            <div className="form-group">
              <label className="text-amber-300 font-bold">Detailed Description</label>
              <textarea
                rows={3}
                placeholder="Describe the dress design, cut, neckline, fit, and occasions..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-input w-full resize-none bg-zinc-950 text-white border-zinc-800"
              />
            </div>

            {/* MULTI-PHOTO UPLOADER SECTION (DEVICE FILE UPLOAD + URL) */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Image size={16} /> Multi-Photo Gallery ({formData.images.length} Photos Attached)
                  </label>
                  <p className="text-[11px] text-zinc-400">
                    Upload photos directly from your phone/device or paste image links.
                  </p>
                </div>

                {/* Direct Local Device Image File Selector Button */}
                <div>
                  <input
                    type="file"
                    id="device-photo-upload"
                    accept="image/*"
                    multiple
                    onChange={handleDeviceFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="device-photo-upload"
                    className="btn-gold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Upload size={14} />
                    <span>Upload From Device</span>
                  </label>
                </div>
              </div>

              {/* Paste image URL input fallback */}
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="Or paste photo URL (e.g. https://images.unsplash.com/...)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="form-input flex-1 text-xs bg-zinc-900 text-white border-zinc-800"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="btn-outline-gold text-xs px-3 py-2 shrink-0 cursor-pointer"
                >
                  + Add URL
                </button>
              </div>

              {/* Uploaded Thumbnail Grid Preview */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2">
                {formData.images.map((imgUrl, idx) => (
                  <div key={idx} className="relative group aspect-[3/4] rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shadow-md">
                    <img src={imgUrl} alt={`Uploaded ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity cursor-pointer shadow"
                      title="Remove photo"
                    >
                      <X size={12} />
                    </button>
                    <span className="absolute bottom-1 left-1 bg-black/80 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded border border-amber-500/40">
                      Photo #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn-secondary text-xs py-2.5 px-4 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-gold text-xs py-2.5 px-6 font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Check size={16} />
                <span>{editingId ? 'Save Changes' : 'Publish Dress to Store'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Catalog Table */}
      <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/60 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-amber-400 uppercase tracking-wider font-bold border-b border-zinc-800">
              <tr>
                <th className="p-4">Dress & Cover</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock Quantity</th>
                <th className="p-4">Photos Count</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {products.map((product) => {
                const photosCount = product.images?.length || 1;
                const isLow = product.stockQuantity <= 5;
                const isOut = product.stockQuantity === 0;

                return (
                  <tr key={product.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={product.images?.[0] || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80'}
                        alt={product.title}
                        className="w-12 h-14 object-cover rounded-lg bg-zinc-950 border border-zinc-800 shrink-0"
                      />
                      <div>
                        <h4 className="font-serif text-sm font-bold text-white">{product.title}</h4>
                        <p className="text-[11px] text-zinc-400">{product.material || 'Silk Couture'}</p>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="bg-amber-500/10 text-amber-300 px-2.5 py-1 rounded border border-amber-500/20 text-[11px] font-semibold">
                        {product.category}
                      </span>
                    </td>

                    <td className="p-4 font-bold text-white text-sm">
                      GHS {product.price?.toFixed(2)}
                    </td>

                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                        isOut ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                        isLow ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        'bg-emerald-500/15 text-emerald-300'
                      }`}>
                        {product.stockQuantity} items
                      </span>
                    </td>

                    <td className="p-4 text-zinc-300">
                      <span className="flex items-center gap-1 font-semibold">
                        <Layers size={13} className="text-amber-400" /> {photosCount} photo angle(s)
                      </span>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(product)}
                        className="p-2 rounded-lg bg-zinc-800 text-amber-300 hover:bg-amber-400 hover:text-black transition-colors cursor-pointer"
                        title="Edit Dress Details"
                      >
                        <Edit2 size={14} />
                      </button>

                      <button
                        onClick={() => onDeleteProduct(product.id)}
                        className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                        title="Delete Dress Listing"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
