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

export async function listarCartasAdmin() {
  const { data, error } = await supabase
    .from('cartas')
    .select('id, titulo, estado, updated_at, destinatario_id, destinatarios(id, username, nombre_real)')
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('Error al listar cartas:', error);
    return [];
  }
  return data ?? [];
}

export async function obtenerCartaAdmin(id) {
  const { data, error } = await supabase
    .from('cartas')
    .select('id, titulo, cuerpo, cierre, firma, estado, seed, destinatario_id, destinatarios(id, username, nombre_real)')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error al obtener carta:', error);
    return null;
  }
  return data ?? null;
}

export async function crearCarta({ titulo, cuerpo, cierre, firma, destinatario_id = null, estado = 'borrador' }) {
  const { data, error } = await supabase
    .from('cartas')
    .insert({ titulo, cuerpo, cierre, firma, destinatario_id: destinatario_id || null, estado })
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

export async function actualizarCarta(id, cambios) {
  const payload = { ...cambios, updated_at: new Date().toISOString() };
  if ('destinatario_id' in payload && !payload.destinatario_id) {
    payload.destinatario_id = null;
  }

  const { data, error } = await supabase
    .from('cartas')
    .update(payload)
    .eq('id', id)
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

export async function eliminarCarta(id) {
  const { error } = await supabase.from('cartas').delete().eq('id', id);
  if (error) throw error;
}