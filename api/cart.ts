import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simple in-memory cart storage (use Redis in production)
const cartStore: Record<string, any[]> = {};

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const sessionId = req.headers['x-session-id'] as string || 'anonymous';

  switch (req.method) {
    case 'GET':
      return res.status(200).json({ 
        items: cartStore[sessionId] || [],
        sessionId 
      });

    case 'POST':
      const { items } = req.body;
      cartStore[sessionId] = items || [];
      return res.status(200).json({ 
        success: true, 
        items: cartStore[sessionId] 
      });

    case 'PUT':
      const { productId, quantity } = req.body;
      const cart = cartStore[sessionId] || [];
      const itemIndex = cart.findIndex((item: any) => item.id === productId);
      
      if (itemIndex > -1) {
        if (quantity <= 0) {
          cart.splice(itemIndex, 1);
        } else {
          cart[itemIndex].quantity = quantity;
        }
      }
      
      cartStore[sessionId] = cart;
      return res.status(200).json({ success: true, items: cart });

    case 'DELETE':
      delete cartStore[sessionId];
      return res.status(200).json({ success: true });

    default:
      return res.status(405).json({ error: 'Method not allowed' });
  }
}
