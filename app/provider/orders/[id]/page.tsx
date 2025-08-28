'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { sampleOrders } from '@/lib/data';

import { Order } from '@/lib/types';
import { ArrowLeft, Package, User, MapPin, Calendar, DollarSign, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';

interface OrderDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [statusUpdateMessage, setStatusUpdateMessage] = useState<string>('');

  useEffect(() => {
    // Clean up any duplicate orders that might exist
    const cleanupDuplicates = () => {
      const sampleOrdersStorage = JSON.parse(localStorage.getItem('sampleOrders') || '[]') as Order[];
      if (sampleOrdersStorage.length > 0) {
        // Remove duplicates by keeping only the latest version of each order
        const uniqueOrders = sampleOrdersStorage.reduce((acc: Order[], current: Order) => {
          const existingIndex = acc.findIndex(o => o.id === current.id);
          if (existingIndex === -1) {
            acc.push(current);
          } else {
            // Keep the one with the most recent status update (assuming newer ones have different statuses)
            acc[existingIndex] = current;
          }
          return acc;
        }, []);
        
        if (uniqueOrders.length !== sampleOrdersStorage.length) {
          localStorage.setItem('sampleOrders', JSON.stringify(uniqueOrders));
        }
      }
    };

    // Clean up duplicates first
    cleanupDuplicates();

    // First check localStorage for updated sample orders
    const sampleOrdersStorage = JSON.parse(localStorage.getItem('sampleOrders') || '[]') as Order[];
    const updatedSampleOrder = sampleOrdersStorage.find((o: Order) => o.id === id);
    
    if (updatedSampleOrder) {
      setOrder(updatedSampleOrder);
      return;
    }

    // Check localStorage for user-created orders
    const localStorageOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const userOrder = localStorageOrders.find((o: Order) => o.id === id);
    
    if (userOrder) {
      setOrder(userOrder);
      return;
    }

    // Fallback to original sample orders if not found in localStorage
    const originalSampleOrder = sampleOrders.find(o => o.id === id);
    
    if (originalSampleOrder) {
      setOrder(originalSampleOrder);
      return;
    }

    // If no order found, set to null (will show loading state)
    setOrder(null);
  }, [id]);

  // Show loading state while searching for order
  if (order === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  const handleStatusUpdate = async (newStatus: string) => {
    setIsUpdating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update order status
    const updatedOrder = { ...order, status: newStatus as Order['status'] };
    setOrder(updatedOrder);
    
    // Update in localStorage for user-created orders
    const localStorageOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderIndex = localStorageOrders.findIndex((o: Order) => o.id === order.id);
    if (orderIndex !== -1) {
      localStorageOrders[orderIndex] = updatedOrder;
      localStorage.setItem('orders', JSON.stringify(localStorageOrders));
    }
    
         // Update sample orders in localStorage
     // First, get the current sample orders from localStorage
     const sampleOrdersStorage = JSON.parse(localStorage.getItem('sampleOrders') || '[]');
     
     // Find if this order already exists in storage
     const sampleOrderIndex = sampleOrdersStorage.findIndex((o: Order) => o.id === order.id);
     
     if (sampleOrderIndex !== -1) {
       // Update existing sample order
       sampleOrdersStorage[sampleOrderIndex] = updatedOrder;
     } else {
       // This is the first time updating this sample order
       // Check if it's a sample order by looking in the original sampleOrders
       const isSampleOrder = sampleOrders.find(o => o.id === order.id);
       
       if (isSampleOrder) {
         // Add this sample order to storage (first time)
         sampleOrdersStorage.push(updatedOrder);
       }
     }
     
     localStorage.setItem('sampleOrders', JSON.stringify(sampleOrdersStorage));
    
    // Trigger a custom event to notify other components
    window.dispatchEvent(new CustomEvent('orderStatusUpdated', {
      detail: { orderId: order.id, newStatus }
    }));
    
    // Show success message
    setStatusUpdateMessage(`Status updated to ${newStatus}`);
    setTimeout(() => setStatusUpdateMessage(''), 3000);
    
    setIsUpdating(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/provider">
            <Button variant="ghost" className="flex items-center gap-2 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Orders
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
              <p className="text-gray-600">Order ID: {order.id}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className={`text-lg px-4 py-2 ${getStatusColor(order.status)}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
              <Select
                value={order.status}
                onValueChange={handleStatusUpdate}
                disabled={isUpdating}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Status Update Message */}
          {statusUpdateMessage && (
            <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              {statusUpdateMessage}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.products.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        {item.product.image ? <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover rounded-lg" /> : <p>{item.product.name}</p>}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                        <p className="text-sm text-gray-500">{item.product.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge variant="secondary">{item.product.category}</Badge>
                          <span className="text-sm text-gray-600">
                            Quantity: {item.quantity}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-600">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          ${item.product.price} each
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Contact Details</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Name:</span> {order.customer.name}</p>
                      <p><span className="font-medium">Email:</span> {order.customer.email}</p>
                      <p><span className="font-medium">Phone:</span> {order.customer.phone}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Shipping Address</h4>
                    <div className="space-y-2">
                      <p>{order.shippingAddress.street}</p>
                      <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                      <p>{order.shippingAddress.country}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Details Sidebar */}
          <div className="space-y-6">
            {/* Order Status */}
            <Card>
              <CardHeader>
                <CardTitle>Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Order Placed</span>
                  </div>
                  <div className={`flex items-center gap-3 ${order.status !== 'pending' ? 'text-green-500' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-5 h-5 ${order.status !== 'pending' ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="text-sm">Processing</span>
                  </div>
                  <div className={`flex items-center gap-3 ${['shipped', 'delivered'].includes(order.status) ? 'text-green-500' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-5 h-5 ${['shipped', 'delivered'].includes(order.status) ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="text-sm">Shipped</span>
                  </div>
                  <div className={`flex items-center gap-3 ${order.status === 'delivered' ? 'text-green-500' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-5 h-5 ${order.status === 'delivered' ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="text-sm">Delivered</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Details */}
            <Card>
              <CardHeader>
                <CardTitle>Order Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Order Date</p>
                    <p className="font-medium">{order.orderDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="text-2xl font-bold text-blue-600">${order.total.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.print()}
                >
                  Print Order
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    const emailBody = `Order ID: ${order.id}\nCustomer: ${order.customer.name}\nStatus: ${order.status}`;
                    window.open(`mailto:?subject=Order Update - ${order.id}&body=${encodeURIComponent(emailBody)}`);
                  }}
                >
                  Email Customer
                </Button>
                <Link href="/provider" className="w-full">
                  <Button variant="outline" className="w-full">
                    Back to Orders
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
