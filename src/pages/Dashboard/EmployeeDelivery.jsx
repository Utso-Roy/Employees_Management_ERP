import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, User, Package, Calendar, TrendingUp, Printer, Filter } from 'lucide-react';

const EmployeeDelivery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showDialog, setShowDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [filterBoy, setFilterBoy] = useState('all');

  // Delivery Boys List
  const [deliveryBoys] = useState([
    { id: 1, name: "রহিম উদ্দিন", phone: "01712345678" },
    
  ]);

  // Products List
  const [products] = useState([
    { id: 1, name: "Basmati Rice", piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 2, name: "Sunflower Oil", piecesPerCarton: 12, pricePerCarton: 240 },
    { id: 3, name: "Sugar", piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 4, name: "Salt", piecesPerCarton: 8, pricePerCarton: 160 },
    { id: 5, name: "Ata", piecesPerCarton: 6, pricePerCarton: 480 },
    { id: 6, name: "Choclet", piecesPerCarton: 20, pricePerCarton: 400 },
  ]);

  // Deliveries List
  const [deliveries, setDeliveries] = useState([
    { id: 1, date: "2025-11-09", boyId: 1, boyName: "রহিম উদ্দিন", productId: 1, productName: "বাসমতী চাল", cartons: 5, piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 2, date: "2025-11-09", boyId: 1, boyName: "রহিম উদ্দিন", productId: 2, productName: "সানফ্লাওয়ার তেল", cartons: 10, piecesPerCarton: 12, pricePerCarton: 240 },
    { id: 3, date: "2025-11-09", boyId: 1, boyName: "রহিম উদ্দিন", productId: 3, productName: "চিনি", cartons: 8, piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 4, date: "2025-11-09", boyId: 2, boyName: "করিম মিয়া", productId: 1, productName: "বাসমতী চাল", cartons: 3, piecesPerCarton: 10, pricePerCarton: 600 },
    { id: 5, date: "2025-11-09", boyId: 2, boyName: "করিম মিয়া", productId: 3, productName: "চিনি", cartons: 10, piecesPerCarton: 10, pricePerCarton: 600 },
  ]);

  // Current Delivery Form State
  const [currentDelivery, setCurrentDelivery] = useState({
    id: null,
    boyId: '',
    productId: '',
    cartons: '',
  });

  // Get selected product details
  const selectedProduct = products.find(p => p.id === parseInt(currentDelivery.productId));

  // Calculate totals for form
  const totalPieces = currentDelivery.cartons && selectedProduct 
    ? currentDelivery.cartons * selectedProduct.piecesPerCarton 
    : 0;
  const totalPrice = currentDelivery.cartons && selectedProduct 
    ? currentDelivery.cartons * selectedProduct.pricePerCarton 
    : 0;

  // Filter deliveries by date and boy
  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesDate = delivery.date === selectedDate;
    const matchesBoy = filterBoy === 'all' || delivery.boyId === parseInt(filterBoy);
    const matchesSearch = delivery.boyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.productName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesBoy && matchesSearch;
  });

  // Calculate statistics
  const totalDeliveries = filteredDeliveries.length;
  const totalValue = filteredDeliveries.reduce((sum, d) => sum + (d.cartons * d.pricePerCarton), 0);
  const uniqueBoys = [...new Set(filteredDeliveries.map(d => d.boyId))].length;

  // Group deliveries by boy for summary
  const deliveriesByBoy = deliveryBoys.map(boy => {
    const boyDeliveries = filteredDeliveries.filter(d => d.boyId === boy.id);
    const total = boyDeliveries.reduce((sum, d) => sum + (d.cartons * d.pricePerCarton), 0);
    const totalPieces = boyDeliveries.reduce((sum, d) => sum + (d.cartons * d.piecesPerCarton), 0);
    return {
      ...boy,
      deliveries: boyDeliveries.length,
      totalPieces,
      total
    };
  }).filter(boy => boy.deliveries > 0);

  // Add/Edit Delivery
  const handleSaveDelivery = () => {
    if (!currentDelivery.boyId || !currentDelivery.productId || !currentDelivery.cartons) {
      alert('সব তথ্য পূরণ করুন!');
      return;
    }

    const boy = deliveryBoys.find(b => b.id === parseInt(currentDelivery.boyId));
    const product = products.find(p => p.id === parseInt(currentDelivery.productId));

    if (isEditing) {
      setDeliveries(deliveries.map(d => 
        d.id === currentDelivery.id ? {
          ...currentDelivery,
          date: selectedDate,
          boyName: boy.name,
          productName: product.name,
          piecesPerCarton: product.piecesPerCarton,
          pricePerCarton: product.pricePerCarton,
          boyId: parseInt(currentDelivery.boyId),
          productId: parseInt(currentDelivery.productId),
          cartons: parseInt(currentDelivery.cartons)
        } : d
      ));
      alert('ডেলিভারি আপডেট হয়েছে!');
    } else {
      const newDelivery = {
        id: Math.max(...deliveries.map(d => d.id), 0) + 1,
        date: selectedDate,
        boyId: parseInt(currentDelivery.boyId),
        boyName: boy.name,
        productId: parseInt(currentDelivery.productId),
        productName: product.name,
        cartons: parseInt(currentDelivery.cartons),
        piecesPerCarton: product.piecesPerCarton,
        pricePerCarton: product.pricePerCarton
      };
      setDeliveries([...deliveries, newDelivery]);
      alert('নতুন ডেলিভারি যোগ হয়েছে!');
    }

    setShowDialog(false);
    resetForm();
  };

  // Delete Delivery
  const handleDeleteDelivery = (deliveryId) => {
    if (window.confirm('আপনি কি নিশ্চিত এই ডেলিভারিটি মুছে ফেলতে চান?')) {
      setDeliveries(deliveries.filter(d => d.id !== deliveryId));
      alert('ডেলিভারি মুছে ফেলা হয়েছে!');
    }
  };

  // Edit Delivery
  const handleEditDelivery = (delivery) => {
    setCurrentDelivery({
      id: delivery.id,
      boyId: delivery.boyId.toString(),
      productId: delivery.productId.toString(),
      cartons: delivery.cartons.toString()
    });
    setIsEditing(true);
    setShowDialog(true);
  };

  // Reset Form
  const resetForm = () => {
    setCurrentDelivery({
      id: null,
      boyId: '',
      productId: '',
      cartons: ''
    });
    setIsEditing(false);
  };

  // Print Function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">দৈনিক ডেলিভারি রেকর্ড</h1>
          <p className="text-gray-600 mt-1">সকল ডেলিভারি বয়ের পণ্য হিসাব</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold shadow-lg transition-colors"
          >
            <Printer size={18} />
            প্রিন্ট
          </button>
          <button
            onClick={() => { resetForm(); setShowDialog(true); }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-colors"
          >
            <Plus size={20} />
            নতুন ডেলিভারি যোগ করুন
          </button>
        </div>
      </div>

      {/* Date Picker & Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Date Picker Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-500">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-blue-600" size={24} />
            <span className="text-sm text-gray-600">তারিখ নির্বাচন</span>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
          />
        </div>

        {/* Statistics Cards */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">ডেলিভারি বয়</p>
              <p className="text-3xl font-bold mt-2">{uniqueBoys} জন</p>
            </div>
            <User size={40} className="text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">মোট ডেলিভারি</p>
              <p className="text-3xl font-bold mt-2">{totalDeliveries}টি</p>
            </div>
            <Package size={40} className="text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">মোট মূল্য</p>
              <p className="text-3xl font-bold mt-2">৳{totalValue.toLocaleString()}</p>
            </div>
            <TrendingUp size={40} className="text-green-200" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="ডেলিভারি বয় বা পণ্য খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-600" />
          <select
            value={filterBoy}
            onChange={(e) => setFilterBoy(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">সব ডেলিভারি বয়</option>
            {deliveryBoys.map(boy => (
              <option key={boy.id} value={boy.id}>{boy.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Deliveries Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">ক্রমিক</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">ডেলিভারি বয়</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">পণ্যের নাম</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">কার্টন</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">পিস/কার্টন</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">মোট পিস</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">দাম/কার্টন</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">মোট দাম</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDeliveries.map((delivery, index) => (
                <tr key={delivery.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-blue-600" />
                      {delivery.boyName}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{delivery.productName}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{delivery.cartons}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{delivery.piecesPerCarton}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold text-blue-600">
                    {delivery.cartons * delivery.piecesPerCarton}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">৳{delivery.pricePerCarton.toLocaleString()}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                    ৳{(delivery.cartons * delivery.pricePerCarton).toLocaleString()}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditDelivery(delivery)}
                        className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteDelivery(delivery.id)}
                        className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100 border-t-2 border-gray-300">
              <tr>
                <td colSpan="7" className="px-4 py-4 text-right text-sm font-bold text-gray-900">সর্বমোট:</td>
                <td className="px-4 py-4 whitespace-nowrap text-lg font-bold text-green-600">
                  ৳{totalValue.toLocaleString()}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Summary by Delivery Boy */}
      {deliveriesByBoy.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <User size={24} className="text-blue-600" />
            ডেলিভারি বয় অনুযায়ী সামারি
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deliveriesByBoy.map(boy => (
              <div key={boy.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{boy.name}</h3>
                    <p className="text-xs text-gray-500">{boy.phone}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">পণ্যের সংখ্যা:</span>
                    <span className="font-semibold">{boy.deliveries}টি</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">মোট পিস:</span>
                    <span className="font-semibold">{boy.totalPieces}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-600">মোট মূল্য:</span>
                    <span className="font-bold text-green-600">৳{boy.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredDeliveries.length === 0 && (
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">কোন ডেলিভারি রেকর্ড পাওয়া যায়নি</h3>
          <p className="text-gray-500 mb-4">এই তারিখে কোন ডেলিভারি নেই অথবা ফিল্টার পরিবর্তন করুন</p>
          <button
            onClick={() => { resetForm(); setShowDialog(true); }}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            <Plus size={20} />
            নতুন ডেলিভারি যোগ করুন
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showDialog && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-3xl bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {isEditing ? 'ডেলিভারি সম্পাদনা করুন' : 'নতুন ডেলিভারি যোগ করুন'}
              </h2>
              <button
                onClick={() => { setShowDialog(false); resetForm(); }}
                className="text-gray-400 cursor-pointer hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ডেলিভারি বয় *</label>
                  <select
                    value={currentDelivery.boyId}
                    onChange={(e) => setCurrentDelivery({...currentDelivery, boyId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">নির্বাচন করুন</option>
                    {deliveryBoys.map(boy => (
                      <option key={boy.id} value={boy.id}>{boy.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">পণ্য *</label>
                  <select
                    value={currentDelivery.productId}
                    onChange={(e) => setCurrentDelivery({...currentDelivery, productId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">নির্বাচন করুন</option>
                    {products.map(product => (
                      <option key={product.id} value={product.id}>{product.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">কার্টন সংখ্যা *</label>
                <input
                  type="number"
                  value={currentDelivery.cartons}
                  onChange={(e) => setCurrentDelivery({...currentDelivery, cartons: e.target.value})}
                  placeholder="যেমন: 5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Auto Calculation Preview */}
              {currentDelivery.productId && currentDelivery.cartons && (
                <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-4 text-lg">অটোমেটিক হিসাব:</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">প্রতি কার্টনে পিস</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedProduct?.piecesPerCarton}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">মোট পিস</p>
                      <p className="text-2xl font-bold text-blue-600">{totalPieces}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">প্রতি কার্টনের দাম</p>
                      <p className="text-2xl font-bold text-gray-900">৳{selectedProduct?.pricePerCarton}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">মোট মূল্য</p>
                      <p className="text-2xl font-bold text-green-600">৳{totalPrice.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => { setShowDialog(false); resetForm(); }}
                className="px-6 py-2 border cursor-pointer border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                বাতিল
              </button>
              <button
                onClick={handleSaveDelivery}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white rounded-lg font-semibold transition-colors"
              >
                {isEditing ? 'আপডেট করুন' : 'সংরক্ষণ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDelivery;