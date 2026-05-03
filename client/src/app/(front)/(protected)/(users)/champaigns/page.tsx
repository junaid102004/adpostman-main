"use client"

import React from 'react'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { MdBorderHorizontal } from 'react-icons/md'
import { FaArrowDown, FaArrowUp, FaDollarSign } from 'react-icons/fa'
import CustomSelect from '@/components/inputFields/CustomSelect'
// import { div, div, divHeader, divTitle } from "@/components/"
// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, div, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { MdBorderHorizontal, ArrowUp, ArrowDown, FaDollarSign, Users, Clock } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

const websiteAnalyticsData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
  datasets: [{
    label: 'Monthly Users',
    data: [5, 15, 10, 30, 20, 40, 50, 55, 35],
    backgroundColor: 'rgba(99, 102, 241, 0.5)',
    borderColor: 'rgb(99, 102, 241)',
    borderWidth: 1,
    barThickness: 10,
  }]
}

const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Revenue',
    data: [25000, 35000, 28000, 40000, 32000, 32690],
    borderColor: 'rgb(34, 197, 94)',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    tension: 0.4,
    fill: true
  }]
}

const conversionData = {
  labels: Array.from({ length: 20 }, (_, i) => `Day ${i + 1}`),
  datasets: [{
    label: 'Conversions',
    data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 40) + 50),
    backgroundColor: 'rgb(99, 102, 241)',
    barThickness: 4,
  }]
}

const salesData = {
  labels: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  datasets: [{
    data: [28, 35, 36, 32, 38, 30, 35],
    backgroundColor: 'rgb(99, 102, 241)',
    barThickness: 6,
  }]
}

const registrationData = {
  labels: ['M', 'T', 'W', 'T', 'F'],
  datasets: [{
    data: [30, 40, 35, 50, 45],
    backgroundColor: 'rgb(99, 102, 241)',
    barThickness: 10,
  }]
}

export default function Dashboard() {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        display: false
      },
      x: {
        display: false
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] p-4 md:p-6">
      <div className="grid grid-cols-12 gap-6 ">
        {/* Website Analytics - Large div */}
        <div className="col-span-12 py-5 px-4 shadow-allside rounded-md lg:col-span-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="text-base font-normal">Website Analytics</div>
            <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-sm text-muted-foreground">Users</span>
                </div>
                <p className="text-2xl font-semibold mt-1">61K</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <span className="text-sm text-muted-foreground">Sessions</span>
                </div>
                <p className="text-2xl font-semibold mt-1">92K</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="text-sm text-muted-foreground">Bounce Rate</span>
                </div>
                <p className="text-2xl font-semibold mt-1">72.6%</p>
              </div>
            </div>
            <div className="h-[300px]">
              <Bar data={websiteAnalyticsData} options={{
                ...chartOptions,
                scales: {
                  y: {
                    beginAtZero: true,
                    display: true,
                    grid: {
                      color: 'rgba(0, 0, 0, 0.04)'
                    },
                    ticks: {
                      maxTicksLimit: 5
                    }
                  },
                  x: {
                    grid: {
                      display: false
                    },
                    display: true
                  }
                }
              }} />
            </div>
          </div>
        </div>

        {/* Right Side Grid */}
        <div className="col-span-12  lg:col-span-6 grid grid-cols-2 gap-6">
          {/* Revenue div */}
          <div>
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold">$32,690</h3>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </div>
                <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="h-[100px]">
                <Line data={revenueData} options={{
                  ...chartOptions,
                  elements: {
                    point: {
                      radius: 0
                    },
                    line: {
                      tension: 0.4
                    }
                  }
                }} />
              </div>
            </div>
          </div>

          {/* Conversion div */}
          <div>
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold">Conversion</h3>
                    <span className="text-xs text-green-500 flex items-center">
                      <FaArrowUp className="w-3 h-3" />
                      60%
                    </span>
                  </div>
                  <p className="text-2xl font-bold mt-1">89k</p>
                </div>
                <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="h-[100px]">
                <Bar data={conversionData} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* Impression Circle */}
          <div>
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold">170</h3>
                <p className="text-sm text-muted-foreground">Impression</p>
              </div>
              <div className="h-[100px] flex items-center justify-center">
                <Doughnut
                  data={{
                    datasets: [{
                      data: [70, 30],
                      backgroundColor: [
                        'rgb(34, 197, 94)',
                        'rgba(229, 231, 235, 0.5)'
                      ],
                      borderWidth: 0
                    }]
                  }}
                  options={{
                    ...chartOptions,
                    cutout: '80%'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Activity div */}
          <div>
            <div className="py-5 px-4 shadow-allside rounded-md h-full">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-semibold">Activity</h3>
                <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <FaDollarSign className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Total Sales</p>
                      <p className="text-xs text-muted-foreground">Last 7 days</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">$2,459</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <FaDollarSign className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Income</p>
                      <p className="text-xs text-muted-foreground">Last 7 days</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">$8,478</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sales div */}
        </div>

        {/* Bottom Row */}
        <div className="col-span-12 grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Registration div */}
          <div className="col-span-2 grid grid-cols-2 gap-6">
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside rounded-md h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-base font-semibold">Registration</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-bold">58.4k</span>
                    <span className="text-xs text-green-500">12.8%</span>
                  </div>
                </div>
                <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="h-[100px]">
                <Bar data={registrationData} options={{
                  ...chartOptions,
                  scales: {
                    x: {
                      grid: {
                        display: false
                      },
                      display: true
                    }
                  }
                }} />
              </div>
            </div>
          </div>

          {/* Profit Report */}
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-base font-semibold">Profit Report</h3>
                <MdBorderHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-2xl font-bold text-red-500">$12k</p>
                  <p className="text-xs text-muted-foreground">2021</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-500">$64k</p>
                  <p className="text-xs text-muted-foreground">2022</p>
                </div>
              </div>
              <div className="h-[80px]">
                <Line
                  data={{
                    labels: Array(6).fill(''),
                    datasets: [{
                      data: [20, 40, 30, 50, 40, 60],
                      borderColor: 'rgb(34, 197, 94)',
                      tension: 0.4,
                      fill: false
                    }]
                  }}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>
          {/* Revenue Stats */}
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div>
                <h3 className="text-base font-semibold">Revenue Stats</h3>
                <p className="text-2xl font-bold mt-2">$38,566</p>
              </div>
              <div className="h-[100px] mt-4">
                <Line
                  data={{
                    labels: Array(5).fill(''),
                    datasets: [{
                      data: [20, 40, 30, 50, 40],
                      borderColor: 'rgb(99, 102, 241)',
                      tension: 0.4,
                      fill: false
                    }]
                  }}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>
          {/* Historic Revenue */}
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside rounded-md">
              <div>
                <h3 className="text-base font-semibold">Historic</h3>
                <p className="text-2xl font-bold mt-2">$53,659</p>
              </div>
              <div className="h-[100px] mt-4">
                <Line
                  data={{
                    labels: Array(5).fill(''),
                    datasets: [{
                      data: [30, 50, 35, 60, 45],
                      borderColor: 'rgb(234, 179, 8)',
                      tension: 0.4,
                      fill: false
                    }]
                  }}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>
          </div>



          <div className="col-span-2 grid grid-cols-2 gap-6">
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside rounded-md flex flex-col justify-between h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-base font-semibold">Sales</h3>
                  <div className="mt-4 space-y-6">
                    <div className="flex items-center gap-2">
                      <FaArrowUp className="w-3 h-3 text-green-500" />
                      <span className="text-sm">Best Selling</span>
                      <span className="text-sm text-muted-foreground">28.6k</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaArrowDown className="w-3 h-3 text-red-500" />
                      <span className="text-sm">Lowest Selling</span>
                      <span className="text-sm text-muted-foreground">7.9k</span>
                    </div>
                  </div>
                  <div className="mt-10 w-[200px]">
                  <CustomSelect
                  options={[
                    { value: '2020', label: '2020' },
                    { value: '2021', label: '2021' },
                    { value: '2022', label: '2022' }
                  ]}
                  parentClass="bg-transparent rounded px-2 py-1"
                  defaultValue="Select year"
                />
                </div>
                </div>
              </div>
              <div className="h-[150px]">
                <Bar data={salesData} options={{
                  ...chartOptions,
                  scales: {
                    y: {
                      display: false
                    },
                    x: {
                      grid: {
                        display: false
                      },
                      display: true
                    }
                  }
                }} />
              </div>
            </div>
          </div>

          {/* Growth div */}
          <div className="col-span-1">
            <div className="py-5 px-4 shadow-allside flex flex-col justify-between pb-10 rounded-md h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-base font-semibold">Growth</h3>
                  <p className="text-xs text-muted-foreground">Current Year</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">78%</p>
                  <p className="text-xs text-muted-foreground">62% Growth in 2022</p>
                </div>
              </div>
              <div className="h-[150px] flex items-center justify-center">
                <Doughnut
                  data={{
                    datasets: [{
                      data: [78, 22],
                      backgroundColor: [
                        'rgb(99, 102, 241)',
                        'rgba(229, 231, 235, 0.5)'
                      ],
                      borderWidth: 0
                    }]
                  }}
                  options={{
                    ...chartOptions,
                    cutout: '80%',
                    rotation: -90,
                    circumference: 180
                  }}
                />
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

