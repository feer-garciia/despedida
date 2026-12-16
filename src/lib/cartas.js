import { supabase } from './supabase.js';

export async function obtenerCartaActual() {
  const { data, error } = await supabase
    .from('cartas')
    .select('id, titulo, cuerpo, cierre, firma, estado, seed')
    .maybeSingle();

  if (error) {
    console.error('Error al obtener carta:', error);
    return null;
  }

  return data ?? null;
}