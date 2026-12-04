
import axios from 'axios';

const bffClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

export async function getIndicators() {
  const response = await bffClient.get('/indicators');

  const data = response.data;

  if (
    !data ||
    !Array.isArray(data.items) ||
    typeof data.isFallback !== 'boolean'
  ) {
    throw new Error('Respuesta inválida del BFF');
  }

  return data;
}

export default bffClient;
