import type { VercelRequest, VercelResponse } from '@vercel/node';
import { products } from '../src/data/products';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    const { id, category } = req.query;
    
    if (id) {
      const product = products.find(p => p.id === id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      return res.status(200).json(product);
    }
    
    if (category) {
      const filtered = products.filter(p => p.category === category);
      return res.status(200).json(filtered);
    }
    
    return res.status(200).json(products);
  }

  res.status(405).json({ error: 'Method not allowed' });
}
