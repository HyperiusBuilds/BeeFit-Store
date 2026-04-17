// @ts-check
// Simple in-memory cart storage (use Redis or database in production)
const cartStore = {};

export const handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, x-session-id',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const sessionId = event.headers['x-session-id'] || 'anonymous';

  try {
    switch (event.httpMethod) {
      case 'GET':
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            items: cartStore[sessionId] || [],
            sessionId
          })
        };

      case 'POST':
        const body = JSON.parse(event.body || '{}');
        cartStore[sessionId] = body.items || [];
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            items: cartStore[sessionId]
          })
        };

      case 'PUT':
        const putBody = JSON.parse(event.body || '{}');
        const { productId, quantity } = putBody;
        const cart = cartStore[sessionId] || [];
        const itemIndex = cart.findIndex(item => item.id === productId);
        
        if (itemIndex > -1) {
          if (quantity <= 0) {
            cart.splice(itemIndex, 1);
          } else {
            cart[itemIndex].quantity = quantity;
          }
        }
        
        cartStore[sessionId] = cart;
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true, items: cart })
        };

      case 'DELETE':
        delete cartStore[sessionId];
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true })
        };

      default:
        return {
          statusCode: 405,
          headers,
          body: JSON.stringify({ error: 'Method not allowed' })
        };
    }
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
