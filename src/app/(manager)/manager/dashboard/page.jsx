'use client'
import { useAuth } from '@/context/AuthProvider'
import React, { useState, useEffect } from 'react'
import {
  FiPackage,
  FiUsers,
  FiShoppingCart,
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiCalendar,
  FiDownload,
  FiEye,
  FiPlus,
  FiSearch,
  FiFilter,
  FiX,
  FiCheckCircle,
  FiClock,
  FiAlertCircle
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

export default function Dashboard() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('weekly')
  const [showPackageModal, setShowPackageModal] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data for charts
  const salesData = {
    weekly: [
      { name: 'Mon', sales: 4200, revenue: 12500, orders: 45 },
      { name: 'Tue', sales: 3800, revenue: 11200, orders: 38 },
      { name: 'Wed', sales: 5100, revenue: 15300, orders: 52 },
      { name: 'Thu', sales: 4700, revenue: 14100, orders: 48 },
      { name: 'Fri', sales: 5900, revenue: 17700, orders: 61 },
      { name: 'Sat', sales: 6800, revenue: 20400, orders: 72 },
      { name: 'Sun', sales: 7200, revenue: 21600, orders: 78 }
    ],
    monthly: [
      { name: 'Week 1', sales: 28900, revenue: 86700, orders: 312 },
      { name: 'Week 2', sales: 32400, revenue: 97200, orders: 356 },
      { name: 'Week 3', sales: 29800, revenue: 89400, orders: 334 },
      { name: 'Week 4', sales: 35600, revenue: 106800, orders: 389 }
    ],
    yearly: [
      { name: 'Jan', sales: 125000, revenue: 375000, orders: 1245 },
      { name: 'Feb', sales: 118000, revenue: 354000, orders: 1189 },
      { name: 'Mar', sales: 142000, revenue: 426000, orders: 1423 },
      { name: 'Apr', sales: 138000, revenue: 414000, orders: 1367 },
      { name: 'May', sales: 156000, revenue: 468000, orders: 1545 },
      { name: 'Jun', sales: 149000, revenue: 447000, orders: 1489 }
    ]
  }

  // Package data for POS system
  const packages = [
    {
      id: 1,
      name: 'Basic Package',
      price: 499,
      originalPrice: 999,
      duration: '1 Month',
      features: [
        'Up to 100 products',
        'Basic analytics',
        'Email support',
        '1 user account'
      ],
      popular: false,
      discount: 50,
      icon: '📦'
    },
    {
      id: 2,
      name: 'Pro Package',
      price: 999,
      originalPrice: 1999,
      duration: '3 Months',
      features: [
        'Up to 1000 products',
        'Advanced analytics',
        'Priority support',
        '5 user accounts',
        'API access'
      ],
      popular: true,
      discount: 50,
      icon: '🚀'
    },
    {
      id: 3,
      name: 'Enterprise Package',
      price: 2999,
      originalPrice: 5999,
      duration: '12 Months',
      features: [
        'Unlimited products',
        'Custom analytics',
        '24/7 dedicated support',
        'Unlimited users',
        'API access',
        'Custom integrations'
      ],
      popular: false,
      discount: 50,
      icon: '🏢'
    }
  ]

  // Recent purchases data
  const recentPurchases = [
    {
      id: 1,
      customer: 'John Doe',
      package: 'Pro Package',
      amount: 999,
      status: 'completed',
      date: '2024-03-21',
      paymentMethod: 'Credit Card'
    },
    {
      id: 2,
      customer: 'Jane Smith',
      package: 'Basic Package',
      amount: 499,
      status: 'pending',
      date: '2024-03-21',
      paymentMethod: 'PayPal'
    },
    {
      id: 3,
      customer: 'Mike Johnson',
      package: 'Enterprise Package',
      amount: 2999,
      status: 'completed',
      date: '2024-03-20',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 4,
      customer: 'Sarah Williams',
      package: 'Pro Package',
      amount: 999,
      status: 'completed',
      date: '2024-03-20',
      paymentMethod: 'Credit Card'
    },
    {
      id: 5,
      customer: 'Robert Brown',
      package: 'Basic Package',
      amount: 499,
      status: 'failed',
      date: '2024-03-19',
      paymentMethod: 'Credit Card'
    }
  ]

  // Statistics data
  const statistics = {
    totalRevenue: 125890,
    totalSales: 342,
    activeUsers: 1245,
    conversionRate: 3.4,
    revenueChange: 12.5,
    salesChange: 8.3,
    usersChange: 15.2,
    conversionChange: -2.1
  }

  // Chart colors
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

  // Filter purchases based on search and status
  const filteredPurchases = recentPurchases.filter(purchase => {
    const matchesSearch = purchase.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.package.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || purchase.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handlePurchase = (pkg) => {
    setSelectedPackage(pkg)
    setShowPurchaseModal(true)
  }

  const confirmPurchase = () => {
    // Here you would integrate with your payment gateway
    console.log('Purchasing package:', selectedPackage)
    setShowPurchaseModal(false)
    // Show success message
    alert(`Successfully purchased ${selectedPackage.name}!`)
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'failed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FiCheckCircle className="text-green-600" />
      case 'pending': return <FiClock className="text-yellow-600" />
      case 'failed': return <FiAlertCircle className="text-red-600" />
      default: return null
    }
  }

  return (
    <div className="space-y-6 mt-12">
      {/* Welcome Section */}
      <div className="bg-linear-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.name || 'User'}! 👋
        </h1>
        <p className="text-blue-100">
          Here's what's happening with your business today.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <FiDollarSign className="text-blue-600 dark:text-blue-400 text-xl" />
            </div>
            <span className={`text-sm ${statistics.revenueChange >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
              {statistics.revenueChange >= 0 ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
              {Math.abs(statistics.revenueChange)}%
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            ${statistics.totalRevenue.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Total Revenue</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <FiShoppingCart className="text-green-600 dark:text-green-400 text-xl" />
            </div>
            <span className={`text-sm ${statistics.salesChange >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
              {statistics.salesChange >= 0 ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
              {Math.abs(statistics.salesChange)}%
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {statistics.totalSales}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Total Sales</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <FiUsers className="text-purple-600 dark:text-purple-400 text-xl" />
            </div>
            <span className={`text-sm ${statistics.usersChange >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
              {statistics.usersChange >= 0 ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
              {Math.abs(statistics.usersChange)}%
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {statistics.activeUsers.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Active Users</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <FiTrendingUp className="text-orange-600 dark:text-orange-400 text-xl" />
            </div>
            <span className={`text-sm ${statistics.conversionChange >= 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
              {statistics.conversionChange >= 0 ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
              {Math.abs(statistics.conversionChange)}%
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {statistics.conversionRate}%
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Conversion Rate</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Revenue Overview
            </h2>
            <div className="flex space-x-2">
              {['weekly', 'monthly', 'yearly'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    selectedPeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData[selectedPeriod]}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                name="Revenue ($)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Sales Performance
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData[selectedPeriod]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="sales" fill="#10B981" name="Sales ($)" />
              <Bar dataKey="orders" fill="#F59E0B" name="Orders" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Packages Section - POS System */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Purchase Packages
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Choose the perfect package for your business needs
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <FiPlus />
            <span>Custom Package</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-xl border-2 transition-all duration-300 ${
                pkg.popular
                  ? 'border-blue-500 shadow-lg scale-105'
                  : 'border-gray-200 dark:border-gray-700 hover:shadow-lg'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="p-6">
                <div className="text-4xl mb-4">{pkg.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {pkg.duration}
                </p>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    ${pkg.price}
                  </span>
                  <span className="text-gray-500 line-through ml-2">
                    ${pkg.originalPrice}
                  </span>
                  <span className="ml-2 text-green-600 text-sm">
                    Save {pkg.discount}%
                  </span>
                </div>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                      <FiCheckCircle className="text-green-500 mr-2 text-xs" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handlePurchase(pkg)}
                  className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Purchase Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Purchases Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Purchases
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search purchases..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center space-x-2">
                <FiDownload />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Package
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Payment Method
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredPurchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {purchase.customer}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {purchase.package}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      ${purchase.amount}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(purchase.status)}`}>
                      {getStatusIcon(purchase.status)}
                      <span className="ml-1 capitalize">{purchase.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(purchase.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {purchase.paymentMethod}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Confirm Purchase
              </h3>
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FiX />
              </button>
            </div>
            <div className="space-y-4">
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <p className="text-gray-600 dark:text-gray-400">Package:</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selectedPackage.name}
                </p>
              </div>
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <p className="text-gray-600 dark:text-gray-400">Price:</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${selectedPackage.price}
                </p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">Payment Method:</p>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                  <option>Credit Card</option>
                  <option>PayPal</option>
                  <option>Bank Transfer</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={confirmPurchase}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm Purchase
                </button>
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}