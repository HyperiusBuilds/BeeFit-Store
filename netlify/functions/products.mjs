// @ts-check
import { products } from '../../src/data/products.js';

export const handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod === 'GET') {
    const { id, category } = event.queryStringParameters || {};
    
    if (id) {
      const product = products.find(p => p.id === id);
      if (!product) {
        return { 
          statusCode: 404, 
          headers, 
          body: JSON.stringify({ error: 'Product not found' }) 
        };
      }
      return { statusCode: 200, headers, body: JSON.stringify(product) };
    }
    
    if (category) {
      const filtered = products.filter(p => p.category === category);
      return { statusCode: 200, headers, body: JSON.stringify(filtered) };
    }
    
    return { statusCode: 200, headers, body: JSON.stringify(products) };
  }

  return { 
    statusCode: 405, 
    headers, 
    body: JSON.stringify({ error: 'Method not allowed' }) 
  };
};
