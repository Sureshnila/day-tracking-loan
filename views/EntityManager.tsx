import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, DollarSign, User, MapPin, Hash, AlertTriangle } from 'lucide-react';
import { Entity, EntityType } from '../types';
import { getEntities, saveEntity, deleteEntity } from '../services/storageService';
import { formatCurrency, formatDate, calculateDueDate, generateId } from '../utils';
import Modal from '../components/Modal';

interface EntityManagerProps {
  type: EntityType;
}

const EntityManager: React.FC<EntityManagerProps> = ({ type }) => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingEntity, setEditingEntity] = useState<Entity | null>(null);
  
  // Delete Confirmation
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    idNumber: '',
    durationDays: 0,
    dueDate: '',
    loanAmount: 0,
  });

  const title = type === 'customer' ? 'Customer' : 'Supplier';
  const themeColor = type === 'customer' ? 'blue' : 'emerald';

  useEffect(() => {
    loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const loadData = () => {
    setEntities(getEntities(type));
  };

  const handleOpenModal = (entity?: Entity) => {
    if (entity) {
      setEditingEntity(entity);
      setFormData({
        name: entity.name,
        address: entity.address,
        idNumber: entity.idNumber,
        durationDays: entity.durationDays,
        dueDate: entity.dueDate,
        loanAmount: entity.loanAmount,
      });
    } else {
      setEditingEntity(null);
      // Reset form with default calculation
      const defaultDuration = 30;
      setFormData({
        name: '',
        address: '',
        idNumber: '',
        durationDays: defaultDuration,
        dueDate: calculateDueDate(defaultDuration),
        loanAmount: 0,
      });
    }
    setIsModalOpen(true);
  };

  const handleFormChange = (key: string, value: string | number) => {
    setFormData((prev) => {
      const newData = { ...prev, [key]: value };
      
      // Auto-calculate Due Date if duration changes
      if (key === 'durationDays') {
        newData.dueDate = calculateDueDate(Number(value));
      }

      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const entityToSave: Entity = {
      id: editingEntity ? editingEntity.id : generateId(),
      name: formData.name,
      address: formData.address,
      idNumber: formData.idNumber,
      durationDays: Number(formData.durationDays),
      dueDate: formData.dueDate, // Already calculated in handleFormChange or init
      loanAmount: Number(formData.loanAmount),
      createdAt: editingEntity ? editingEntity.createdAt : new Date().toISOString(),
    };

    saveEntity(type, entityToSave);
    loadData();
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteEntity(type, deleteId);
      loadData();
      setDeleteId(null);
    }
  };

  const filteredEntities = entities.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.idNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h2 className={`text-2xl font-bold text-slate-900 flex items-center gap-2`}>
                <span className={`w-3 h-8 rounded-full ${type === 'customer' ? 'bg-blue-600' : 'bg-emerald-600'}`}></span>
                {title} Management
            </h2>
            <p className="text-slate-500 text-sm mt-1">Manage {type} records, loans and due dates</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className={`flex items-center gap-2 px-4 py-2 bg-${themeColor}-600 hover:bg-${themeColor}-700 text-white rounded-lg shadow-md transition-colors font-medium`}
        >
          <Plus size={20} />
          Add {title}
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
          </div>
          <input
            type="text"
            placeholder={`Search by Name or ID...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">ID Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Loan Info</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredEntities.length === 0 ? (
                <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                        No {type}s found. Add one to get started.
                    </td>
                </tr>
              ) : (
                filteredEntities.map((entity) => (
                    <tr key={entity.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                            <div className={`flex-shrink-0 h-10 w-10 rounded-full bg-${themeColor}-100 flex items-center justify-center text-${themeColor}-600 font-bold`}>
                                {entity.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-slate-900">{entity.name}</div>
                                <div className="text-sm text-slate-500 sm:hidden">ID: {entity.idNumber}</div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 hidden md:table-cell max-w-xs truncate">
                        {entity.address}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 hidden sm:table-cell">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                        {entity.idNumber}
                        </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-slate-900">{formatCurrency(entity.loanAmount)}</div>
                        <div className="text-xs text-slate-500 flex flex-col gap-0.5 mt-1">
                             <span className="flex items-center gap-1">
                                <span className="font-medium">Due:</span> {formatDate(entity.dueDate)}
                             </span>
                             <span className="flex items-center gap-1">
                                <span className="font-medium">Term:</span> {entity.durationDays} Days
                             </span>
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                            <button 
                                onClick={() => handleOpenModal(entity)}
                                className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-lg transition-colors"
                                title="Edit"
                            >
                                <Edit size={18} />
                            </button>
                            <button 
                                onClick={() => setDeleteId(entity.id)}
                                className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </td>
                    </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`${editingEntity ? 'Edit' : 'Add New'} ${title}`}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400" />
                </div>
                <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    placeholder={`Enter ${title.toLowerCase()} name`}
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
            <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                    <MapPin size={18} className="text-slate-400" />
                </div>
                <textarea
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) => handleFormChange('address', e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                    placeholder="Full address"
                />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">ID Number</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Hash size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="text"
                        required
                        value={formData.idNumber}
                        onChange={(e) => handleFormChange('idNumber', e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="ID / Reg No"
                    />
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Loan Amount</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <DollarSign size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={formData.loanAmount}
                        onChange={(e) => handleFormChange('loanAmount', e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        placeholder="0.00"
                    />
                </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Duration (Days)</label>
                <input
                    type="number"
                    min="1"
                    required
                    value={formData.durationDays}
                    onChange={(e) => handleFormChange('durationDays', e.target.value)}
                    className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
            </div>
             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Calculated Due Date</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar size={18} className="text-slate-400" />
                    </div>
                    <input
                        type="date"
                        readOnly
                        value={formData.dueDate}
                        className="block w-full pl-10 pr-3 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-600 cursor-not-allowed"
                    />
                </div>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
             <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`flex-1 px-4 py-2 bg-${themeColor}-600 text-white rounded-lg hover:bg-${themeColor}-700 font-medium shadow-md transition-colors`}
              >
                {editingEntity ? 'Save Changes' : 'Create Record'}
              </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="text-red-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-center text-slate-900 mb-2">Confirm Deletion</h3>
                <p className="text-slate-500 text-center text-sm mb-6">
                    Are you sure you want to delete this {title.toLowerCase()}? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setDeleteId(null)}
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleDelete}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 shadow-sm"
                    >
                        Delete
                    </button>
                </div>
             </div>
        </div>
      )}
    </div>
  );
};

export default EntityManager;
