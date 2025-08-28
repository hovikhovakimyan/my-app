import { Product, Order, Customer } from './types';

export const categories = [
  'Protein',
  'Vitamins',
  'Minerals',
  'Pre-Workout',
  'Post-Workout',
  'Omega-3',
  'Probiotics',
  'Herbs'
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Whey Protein Isolate',
    description: 'High-quality whey protein isolate with 25g protein per serving. Perfect for muscle building and recovery.',
    price: 49.99,
    category: 'Protein',
    image: '/productpictures/whey.jpeg',
    isBestSeller: true,
    inStock: true
  },
  {
    id: '2',
    name: 'Vitamin D3 + K2',
    description: 'Essential vitamins for bone health and immune system support. 5000 IU Vitamin D3 with 100mcg K2.',
    price: 24.99,
    category: 'Vitamins',
    image: '/productpictures/vitamind3.jpeg',
    isBestSeller: true,
    inStock: true
  },
  {
    id: '3',
    name: 'Creatine Monohydrate',
    description: 'Pure creatine monohydrate powder for increased strength and power output during workouts.',
    price: 19.99,
    category: 'Pre-Workout',
    image: '/productpictures/creatine.jpeg',
    isBestSeller: true,
    inStock: true
  },
  {
    id: '4',
    name: 'Omega-3 Fish Oil',
    description: 'High-potency fish oil with 1000mg EPA and 500mg DHA for heart and brain health.',
    price: 34.99,
    category: 'Omega-3',
    image: '/productpictures/fishoil.jpeg',
    isBestSeller: false,
    inStock: true
  },
  {
    id: '5',
    name: 'BCAA Complex',
    description: 'Branched-chain amino acids for muscle recovery and reduced muscle soreness.',
    price: 29.99,
    category: 'Post-Workout',
    image: '/productpictures/bcaa.jpeg',
    isBestSeller: false,
    inStock: true
  },
  {
    id: '6',
    name: 'Magnesium Citrate',
    description: 'Highly absorbable magnesium for muscle relaxation and better sleep quality.',
    price: 18.99,
    category: 'Minerals',
    image: '/productpictures/magnesium.jpeg',
    isBestSeller: false,
    inStock: true
  },
  {
    id: '7',
    name: 'Probiotic Blend',
    description: 'Multi-strain probiotic with 50 billion CFU for gut health and immune support.',
    price: 39.99,
    category: 'Probiotics',
    image: '/productpictures/probiotics.jpeg',
    isBestSeller: true,
    inStock: true
  },
  {
    id: '8',
    name: 'Ashwagandha Root',
    description: 'Traditional herb for stress reduction, energy, and overall wellness.',
    price: 22.99,
    category: 'Herbs',
    image: '/productpictures/ashwa.jpeg',
    isBestSeller: false,
    inStock: true
  }
];

export const sampleCustomers: Customer[] = [
  {
    id: 'cust1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-0123',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  },
  {
    id: 'cust2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1-555-0456',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    }
  }
];

export const sampleOrders: Order[] = [
  {
    id: 'ORD-001',
    customer: sampleCustomers[0],
    products: [
      { product: products[0], quantity: 1 },
      { product: products[2], quantity: 1 }
    ],
    total: 69.98,
    status: 'pending',
    orderDate: '2024-01-15',
    shippingAddress: sampleCustomers[0].address
  },
  {
    id: 'ORD-002',
    customer: sampleCustomers[1],
    products: [
      { product: products[1], quantity: 1 },
      { product: products[3], quantity: 1 },
      { product: products[6], quantity: 1 }
    ],
    total: 99.97,
    status: 'shipped',
    orderDate: '2024-01-14',
    shippingAddress: sampleCustomers[1].address
  },
  {
    id: 'ORD-003',
    customer: sampleCustomers[0],
    products: [
      { product: products[4], quantity: 1 }
    ],
    total: 29.99,
    status: 'delivered',
    orderDate: '2024-01-10',
    shippingAddress: sampleCustomers[0].address
  }
];

export const faqs = [
  {
    question: 'What are the shipping options?',
    answer: 'We offer standard shipping (3-5 business days) and express shipping (1-2 business days). Free shipping on orders over $50.'
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also track your order in your account dashboard.'
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day money-back guarantee on all unopened products. Contact our customer service team to initiate a return.'
  },
  {
    question: 'Are your supplements third-party tested?',
    answer: 'Yes, all our supplements undergo rigorous third-party testing for purity, potency, and safety to ensure the highest quality.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently, we only ship within the United States. We\'re working on expanding our international shipping options.'
  }
];
