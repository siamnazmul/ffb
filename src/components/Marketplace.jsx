import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';
import { FAKE_MARKETPLACE_ITEMS } from '../mock';
import { Badge } from './ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

const Marketplace = ({ onLogout }) => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setItems(FAKE_MARKETPLACE_ITEMS);
  }, []);

  const filteredItems = activeTab === 'all' 
    ? items 
    : items.filter(item => item.category === activeTab);

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto py-6 px-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Fakebook Marketplace</h1>
          <p className="text-gray-600">Where dreams go to die and wallets cry! 😂</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3">
            <Card className="p-4">
              <h2 className="font-bold text-lg mb-4">Browse by Scam Type</h2>
              <div className="space-y-2">
                <Button
                  variant={activeTab === 'all' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('all')}
                  style={activeTab === 'all' ? { backgroundColor: '#1877f2', color: 'white' } : {}}
                >
                  <DollarSign size={20} className="mr-2" />
                  All Scams
                </Button>
                <Button
                  variant={activeTab === 'scam-others' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('scam-others')}
                  style={activeTab === 'scam-others' ? { backgroundColor: '#1877f2', color: 'white' } : {}}
                >
                  <TrendingUp size={20} className="mr-2" />
                  Scam Others
                </Button>
                <Button
                  variant={activeTab === 'get-scammed' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('get-scammed')}
                  style={activeTab === 'get-scammed' ? { backgroundColor: '#1877f2', color: 'white' } : {}}
                >
                  <AlertTriangle size={20} className="mr-2" />
                  Get Scammed
                </Button>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <h3 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
                  <AlertTriangle size={18} />
                  Warning!
                </h3>
                <p className="text-sm text-yellow-700">
                  Everything on this marketplace is 100% fake and satirical. Please don't actually try to buy or sell these items! 😂
                </p>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* Search Bar */}
            <Card className="p-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search for fake products, scams, and disappointments..."
                  className="pl-10 h-12"
                />
              </div>
            </Card>

            {/* Category Badge */}
            <div className="mb-4">
              <h2 className="text-2xl font-bold">
                {activeTab === 'all' && 'All Available Scams'}
                {activeTab === 'scam-others' && 'Products to Scam Others 😈'}
                {activeTab === 'get-scammed' && 'Products to Get Scammed By 🤡'}
              </h2>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge
                      className="absolute top-2 right-2"
                      style={{
                        backgroundColor: item.category === 'scam-others' ? '#10b981' : '#ef4444',
                        color: 'white'
                      }}
                    >
                      {item.category === 'scam-others' ? 'Scam Others' : 'Get Scammed'}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-2xl font-bold" style={{ color: '#1877f2' }}>
                      {item.price}
                    </p>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Item Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-2xl">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedItem.title}</DialogTitle>
                <DialogDescription>
                  <Badge
                    className="mt-2"
                    style={{
                      backgroundColor: selectedItem.category === 'scam-others' ? '#10b981' : '#ef4444',
                      color: 'white'
                    }}
                  >
                    {selectedItem.category === 'scam-others' ? 'Perfect for Scamming Others' : 'Perfect for Getting Scammed'}
                  </Badge>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div>
                  <p className="text-3xl font-bold mb-4" style={{ color: '#1877f2' }}>
                    {selectedItem.price}
                  </p>
                  <p className="text-gray-700">{selectedItem.description}</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    <span className="font-bold">⚠️ Disclaimer:</span> This is a satirical product. 
                    You can't actually buy this. It's all fake. Just like everything else on Fakebook!
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    style={{ backgroundColor: '#1877f2', color: 'white' }}
                    onClick={() => alert('LOL! Did you think this was real? 😂')}
                  >
                    Buy Now (Just Kidding)
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => alert('Sending fake message to fake seller! 📧')}
                  >
                    Message Fake Seller
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Marketplace;