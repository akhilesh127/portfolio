import React from 'react'

const CustomerReview = () => {
  return (
    <div class="bg-gray-900 py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <dl class="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
      <div class="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt class="text-base/7 text-gray-400">Projects Deliver</dt>
        <dd class="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">10+</dd>
      </div>
      <div class="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt class="text-base/7 text-gray-400">Min Charges</dt>
        <dd class="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">$50</dd>
      </div>
      <div class="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt class="text-base/7 text-gray-400">Customer</dt>
        <dd class="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">1000</dd>
      </div>
    </dl>
  </div>
</div>
  )
}

export default CustomerReview