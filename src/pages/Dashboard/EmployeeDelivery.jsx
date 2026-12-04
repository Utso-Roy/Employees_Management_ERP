import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { toast } from 'react-toastify';
import { FormField, MetricCard, PageHeader, TableRegion } from '../../Components/Presentation';
import { Search, Plus, Edit2, Trash2, User, Package, TrendingUp, Printer, Filter } from 'lucide-react';

const EmployeeDelivery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [formError, setFormError] = useState("");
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
      setFormError('সব তথ্য পূরণ করুন!');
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
      toast.success('ডেলিভারি আপডেট হয়েছে!');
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
      toast.success('নতুন ডেলিভারি যোগ হয়েছে!');
    }

    setShowDialog(false);
    resetForm();
  };

  // Delete Delivery
  const handleDeleteDelivery = (deliveryId) => {
    if (window.confirm('আপনি কি নিশ্চিত এই ডেলিভারিটি মুছে ফেলতে চান?')) {
      setDeliveries(deliveries.filter(d => d.id !== deliveryId));
      toast.success('ডেলিভারি মুছে ফেলা হয়েছে!');
    }
  };

  // Edit Delivery
  const handleEditDelivery = (delivery) => {
    setFormError("");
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
    setFormError("");
    setCurrentDelivery({
      id: null,
      boyId: '',
      productId: '',
      cartons: ''
    });
    setIsEditing(false);
  };

  const closeDialog = () => {
    setShowDialog(false);
    resetForm();
  };

  // Print Function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div lang="bn">
      <PageHeader title="দৈনিক ডেলিভারি রেকর্ড" description="সকল ডেলিভারি কর্মীর পণ্য হিসাব" actions={
        <div className="page-actions no-print">
          <button type="button" className="button secondary" onClick={handlePrint}><Printer size={16} aria-hidden="true" /> প্রিন্ট</button>
          <button type="button" className="button" onClick={() => { resetForm(); setShowDialog(true); }}><Plus size={16} aria-hidden="true" /> নতুন ডেলিভারি যোগ করুন</button>
        </div>
      } />
      <div className="metrics-grid">
        <div className="panel p-4">
          <FormField id="delivery-date" label="ডেলিভারির তারিখ">
            <input id="delivery-date" type="date" className="field" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} />
          </FormField>
        </div>
        <MetricCard label="ডেলিভারি কর্মী" value={uniqueBoys} icon={<User />} />
        <MetricCard label="মোট ডেলিভারি" value={totalDeliveries} icon={<Package />} />
        <MetricCard label="মোট মূল্য" value={"৳" + totalValue.toLocaleString()} icon={<TrendingUp />} tone="success" />
      </div>
      {/* Filters */}
      <div className="table-toolbar no-print">
        <div className="relative w-full sm:max-w-80">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            aria-label="ডেলিভারি কর্মী বা পণ্য খুঁজুন" placeholder="ডেলিভারি কর্মী বা পণ্য খুঁজুন…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="field w-full !pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-600" />
          <select
            aria-label="ডেলিভারি কর্মী অনুযায়ী ফিল্টার" value={filterBoy}
            onChange={(e) => setFilterBoy(e.target.value)}
            className="field"
          >
            <option value="all">সব ডেলিভারি বয়</option>
            {deliveryBoys.map(boy => (
              <option key={boy.id} value={boy.id}>{boy.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Deliveries Table */}
      {filteredDeliveries.length > 0 && (
      <section className="panel mb-5">
        <h2 className="section-heading panel-padding">ডেলিভারির তালিকা</h2>
        <TableRegion label="ডেলিভারির তালিকা">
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
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase table-actions">অ্যাকশন</th>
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
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 text-right">৳{delivery.pricePerCarton.toLocaleString()}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-green-700 text-right">
                    ৳{(delivery.cartons * delivery.pricePerCarton).toLocaleString()}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm table-actions">
                    <div className="flex gap-1">
                      <button
                        aria-label="ডেলিভারি সম্পাদনা করুন"
                        onClick={() => handleEditDelivery(delivery)}
                        className="icon-button"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        aria-label="ডেলিভারি মুছে ফেলুন"
                        onClick={() => handleDeleteDelivery(delivery.id)}
                        className="icon-button !text-red-700"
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
                <td className="px-4 py-4 whitespace-nowrap text-lg font-bold text-green-700 text-right">
                  ৳{totalValue.toLocaleString()}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </TableRegion>
      </section>
      )}

      {/* Summary by Delivery Boy */}
      {deliveriesByBoy.length > 0 && (
        <div className="panel panel-padding">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <User size={24} className="text-blue-600" />
            ডেলিভারি বয় অনুযায়ী সামারি
          </h2>
          <div className="metrics-grid !mb-0">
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
        <div className="panel panel-padding text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">কোন ডেলিভারি রেকর্ড পাওয়া যায়নি</h3>
          <p className="text-gray-500 mb-4">এই তারিখে কোন ডেলিভারি নেই অথবা ফিল্টার পরিবর্তন করুন</p>
          <button
            onClick={() => { resetForm(); setShowDialog(true); }}
            className="button no-print"
          >
            <Plus size={20} />
            নতুন ডেলিভারি যোগ করুন
          </button>
        </div>
      )}

      <Dialog
        header={isEditing ? "ডেলিভারি সম্পাদনা করুন" : "নতুন ডেলিভারি যোগ করুন"}
        className="workflow-dialog"
        lang="bn"
        style={{ width: "36rem" }}
        modal
        blockScroll
        visible={showDialog}
        onHide={closeDialog}
        footer={
          <div className="dialog-actions">
            <button type="button" className="button secondary" onClick={closeDialog}>বাতিল</button>
            <button type="submit" className="button" form="delivery-form">{isEditing ? "আপডেট করুন" : "সংরক্ষণ করুন"}</button>
          </div>
        }
      >
        <form id="delivery-form" className="space-y-4" noValidate onSubmit={(event) => { event.preventDefault(); handleSaveDelivery(); }}>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="field-grid">
            <div className="form-field">
              <label htmlFor="delivery-worker">ডেলিভারি বয় *</label>
              <select id="delivery-worker"
                value={currentDelivery.boyId}
                onChange={(e) => setCurrentDelivery({...currentDelivery, boyId: e.target.value})}
                className="field w-full"
              >
                <option value="">নির্বাচন করুন</option>
                {deliveryBoys.map(boy => (
                  <option key={boy.id} value={boy.id}>{boy.name}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="delivery-product">পণ্য *</label>
              <select id="delivery-product"
                value={currentDelivery.productId}
                onChange={(e) => setCurrentDelivery({...currentDelivery, productId: e.target.value})}
                className="field w-full"
              >
                <option value="">নির্বাচন করুন</option>
                {products.map(product => (
                  <option key={product.id} value={product.id}>{product.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="delivery-cartons">কার্টন সংখ্যা *</label>
            <input id="delivery-cartons"
              type="number"
              value={currentDelivery.cartons}
              onChange={(e) => setCurrentDelivery({...currentDelivery, cartons: e.target.value})}
              placeholder="যেমন: 5"
              className="field w-full"
            />
          </div>

          {/* Auto Calculation Preview */}
          {currentDelivery.productId && currentDelivery.cartons && (
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <h4 className="section-heading mb-3">অটোমেটিক হিসাব:</h4>
              <div className="field-grid">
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
        </form>
      </Dialog>
    </div>
  );
};

export default EmployeeDelivery;
